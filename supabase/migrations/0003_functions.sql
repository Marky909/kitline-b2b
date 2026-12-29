-- =============================================================================
-- Migration 0003: Atomic Order Creation & Document Numbering RPCs
-- =============================================================================

create sequence if not exists public.order_number_seq start 1001;
create sequence if not exists public.quote_number_seq start 5001;

create or replace function public.next_document_number(p_prefix text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_seq bigint;
  v_year text := to_char(timezone('utc', now()), 'YYYY');
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if p_prefix = 'ORD' then
    v_seq := nextval('public.order_number_seq');
  elsif p_prefix = 'RFQ' then
    v_seq := nextval('public.quote_number_seq');
  else
    raise exception 'Unsupported document prefix: %', p_prefix;
  end if;

  return p_prefix || '-' || v_year || '-' || lpad(v_seq::text, 5, '0');
end;
$$;

revoke all on function public.next_document_number(text) from public, anon;
grant execute on function public.next_document_number(text) to authenticated;

-- Atomic order placement with row-level stock locking & server-side tier pricing
-- p_items format: [{"variant_id": "<uuid>", "quantity": 5}, ...]
create or replace function public.submit_order_from_cart(
  p_items jsonb,
  p_po_number text,
  p_payment_method public.payment_method,
  p_shipping_address text,
  p_shipping_city text,
  p_notes text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_company_id uuid;
  v_company_status public.company_status;
  v_order_id uuid;
  v_order_number text;
  v_subtotal numeric(12, 2) := 0;
  v_shipping numeric(12, 2) := 0;
  v_vat numeric(12, 2) := 0;
  v_total numeric(12, 2) := 0;
  v_product record;
  v_item record;
  v_tier_price numeric(12, 2);
  v_free_shipping_threshold constant numeric(12, 2) := 50000;
  v_standard_shipping constant numeric(12, 2) := 650;
  v_vat_rate constant numeric(6, 4) := 0.13;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  select p.company_id, c.status
    into v_company_id, v_company_status
  from public.profiles p
  join public.companies c on c.id = p.company_id
  where p.id = v_user_id;

  if v_company_id is null or v_company_status <> 'approved' then
    raise exception 'Approved wholesale company required to place orders';
  end if;

  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Order must contain at least one item';
  end if;

  -- Lock involved variants and validate MOQ per product
  for v_product in
    with parsed as (
      select
        (elem->>'variant_id')::uuid as variant_id,
        sum((elem->>'quantity')::int) as qty
      from jsonb_array_elements(p_items) as elem
      group by (elem->>'variant_id')::uuid
    )
    select
      pr.id as product_id,
      pr.title,
      pr.moq,
      pr.base_wholesale_npr,
      sum(pa.qty) as product_qty
    from parsed pa
    join public.product_variants pv on pv.id = pa.variant_id
    join public.products pr on pr.id = pv.product_id
    group by pr.id, pr.title, pr.moq, pr.base_wholesale_npr
  loop
    if v_product.product_qty < v_product.moq then
      raise exception 'MOQ not met for "%" (required: %, got: %)',
        v_product.title, v_product.moq, v_product.product_qty;
    end if;
  end loop;

  v_order_number := public.next_document_number('ORD');

  insert into public.orders (
    order_number,
    company_id,
    placed_by,
    po_number,
    status,
    payment_method,
    shipping_address,
    shipping_city,
    notes,
    subtotal_npr,
    shipping_npr,
    vat_npr,
    total_npr
  ) values (
    v_order_number,
    v_company_id,
    v_user_id,
    nullif(trim(coalesce(p_po_number, '')), ''),
    'pending_payment',
    p_payment_method,
    p_shipping_address,
    p_shipping_city,
    p_notes,
    0, 0, 0, 0
  )
  returning id into v_order_id;

  -- Decrement stock atomically & calculate authoritative tier prices
  for v_item in
    with parsed as (
      select
        (elem->>'variant_id')::uuid as variant_id,
        sum((elem->>'quantity')::int) as qty
      from jsonb_array_elements(p_items) as elem
      group by (elem->>'variant_id')::uuid
    ),
    product_totals as (
      select pv.product_id, sum(pa.qty) as total_product_qty
      from parsed pa
      join public.product_variants pv on pv.id = pa.variant_id
      group by pv.product_id
    )
    select
      pv.id as variant_id,
      pv.product_id,
      pv.sku,
      pv.size,
      pv.stock_qty,
      pr.title,
      pr.base_wholesale_npr,
      pa.qty,
      pt.total_product_qty
    from parsed pa
    join public.product_variants pv on pv.id = pa.variant_id
    join public.products pr on pr.id = pv.product_id
    join product_totals pt on pt.product_id = pv.product_id
    for update of pv
  loop
    if v_item.qty <= 0 then
      raise exception 'Invalid quantity for SKU %', v_item.sku;
    end if;

    if v_item.stock_qty < v_item.qty then
      raise exception 'Insufficient stock for SKU % (available: %, requested: %)',
        v_item.sku, v_item.stock_qty, v_item.qty;
    end if;

    select coalesce(
      (
        select pt.unit_price_npr
        from public.price_tiers pt
        where pt.product_id = v_item.product_id
          and pt.min_qty <= v_item.total_product_qty
          and (pt.max_qty is null or v_item.total_product_qty <= pt.max_qty)
        order by pt.min_qty desc
        limit 1
      ),
      v_item.base_wholesale_npr
    ) into v_tier_price;

    update public.product_variants
      set stock_qty = stock_qty - v_item.qty
    where id = v_item.variant_id;

    insert into public.order_items (
      order_id,
      product_id,
      variant_id,
      sku_snapshot,
      title_snapshot,
      size_snapshot,
      quantity,
      unit_price_npr,
      line_total_npr
    ) values (
      v_order_id,
      v_item.product_id,
      v_item.variant_id,
      v_item.sku,
      v_item.title,
      v_item.size,
      v_item.qty,
      v_tier_price,
      round(v_tier_price * v_item.qty, 2)
    );

    v_subtotal := v_subtotal + round(v_tier_price * v_item.qty, 2);
  end loop;

  v_shipping := case when v_subtotal >= v_free_shipping_threshold then 0 else v_standard_shipping end;
  v_vat := round(v_subtotal * v_vat_rate, 2);
  v_total := v_subtotal + v_shipping + v_vat;

  update public.orders
    set subtotal_npr = v_subtotal,
        shipping_npr = v_shipping,
        vat_npr = v_vat,
        total_npr = v_total
  where id = v_order_id;

  insert into public.audit_logs (actor_id, action, entity_type, entity_id, payload)
  values (
    v_user_id,
    'order.created',
    'order',
    v_order_id,
    jsonb_build_object('order_number', v_order_number, 'total_npr', v_total)
  );

  return v_order_id;
end;
$$;

revoke all on function public.submit_order_from_cart(jsonb, text, public.payment_method, text, text, text) from public, anon;
grant execute on function public.submit_order_from_cart(jsonb, text, public.payment_method, text, text, text) to authenticated;
