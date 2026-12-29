-- =============================================================================
-- Migration 0002: Row-Level Security (RLS) & Multi-Tenant Isolation
-- =============================================================================

-- Helper functions evaluated per query using caller JWT auth.uid()
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.current_company_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select company_id from public.profiles
  where id = auth.uid();
$$;

create or replace function public.is_approved_buyer()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    join public.companies c on c.id = p.company_id
    where p.id = auth.uid()
      and p.role = 'buyer'
      and c.status = 'approved'
  );
$$;

-- Enable RLS across all tables
alter table public.companies enable row level security;
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.price_tiers enable row level security;
alter table public.quotes enable row level security;
alter table public.quote_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.audit_logs enable row level security;

-- Public catalog reads (active products & variants)
create policy "products_read_active" on public.products
  for select using (is_active = true or public.is_admin());

create policy "products_admin_write" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

create policy "variants_read_active" on public.product_variants
  for select using (
    public.is_admin() or exists (
      select 1 from public.products p
      where p.id = product_variants.product_id and p.is_active = true
    )
  );

create policy "variants_admin_write" on public.product_variants
  for all using (public.is_admin()) with check (public.is_admin());

-- Wholesale price tiers: visible only to approved buyers or admins
create policy "price_tiers_read_approved" on public.price_tiers
  for select using (public.is_admin() or public.is_approved_buyer());

create policy "price_tiers_admin_write" on public.price_tiers
  for all using (public.is_admin()) with check (public.is_admin());

-- Companies: isolated to owning members or admins
create policy "companies_read_own_or_admin" on public.companies
  for select using (public.is_admin() or id = public.current_company_id());

create policy "companies_admin_manage" on public.companies
  for all using (public.is_admin()) with check (public.is_admin());

-- Profiles: users read their own profile; admins manage all
create policy "profiles_read_own_or_admin" on public.profiles
  for select using (public.is_admin() or id = auth.uid());

create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- Quotes: tenant-isolated to company_id
create policy "quotes_read_own_or_admin" on public.quotes
  for select using (public.is_admin() or company_id = public.current_company_id());

create policy "quotes_insert_approved" on public.quotes
  for insert with check (
    public.is_approved_buyer()
    and company_id = public.current_company_id()
    and requested_by = auth.uid()
  );

create policy "quotes_admin_update" on public.quotes
  for update using (public.is_admin()) with check (public.is_admin());

create policy "quote_items_read_own_or_admin" on public.quote_items
  for select using (
    public.is_admin() or exists (
      select 1 from public.quotes q
      where q.id = quote_items.quote_id and q.company_id = public.current_company_id()
    )
  );

create policy "quote_items_insert_own" on public.quote_items
  for insert with check (
    public.is_approved_buyer() and exists (
      select 1 from public.quotes q
      where q.id = quote_items.quote_id and q.company_id = public.current_company_id()
    )
  );

-- Orders: tenant-isolated; writes flow through atomic RPC submit_order_from_cart
create policy "orders_read_own_or_admin" on public.orders
  for select using (public.is_admin() or company_id = public.current_company_id());

create policy "orders_admin_update" on public.orders
  for update using (public.is_admin()) with check (public.is_admin());

create policy "order_items_read_own_or_admin" on public.order_items
  for select using (
    public.is_admin() or exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.company_id = public.current_company_id()
    )
  );

-- Audit logs: append via RPC/service role, readable only by admins
create policy "audit_logs_admin_read" on public.audit_logs
  for select using (public.is_admin());
