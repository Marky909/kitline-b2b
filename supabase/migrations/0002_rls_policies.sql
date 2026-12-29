-- =============================================================================
-- Migration 0002: Row-Level Security (RLS) & Multi-Tenant Isolation
-- Hardened per Supabase Security Checklist:
--   - SECURITY DEFINER helpers live in non-exposed `private` schema
--   - Explicit TO anon / TO authenticated clauses on every policy
--   - (select auth.uid()) initPlan caching for fast RLS evaluation
--   - Explicit UPDATE policies with both USING and WITH CHECK
-- =============================================================================

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

create or replace function private.current_company_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select company_id from public.profiles
  where id = (select auth.uid());
$$;

create or replace function private.is_approved_buyer()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    join public.companies c on c.id = p.company_id
    where p.id = (select auth.uid())
      and p.role = 'buyer'
      and c.status = 'approved'
  );
$$;

revoke all on function private.is_admin() from public, anon;
revoke all on function private.current_company_id() from public, anon;
revoke all on function private.is_approved_buyer() from public, anon;
grant execute on function private.is_admin() to authenticated;
grant execute on function private.current_company_id() to authenticated;
grant execute on function private.is_approved_buyer() to authenticated;

-- Enable RLS across all exposed public tables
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

-- Public catalog reads (split cleanly between anon and authenticated)
create policy "products_read_active_anon" on public.products
  for select to anon
  using (is_active = true);

create policy "products_read_active_auth" on public.products
  for select to authenticated
  using (is_active = true or (select private.is_admin()));

create policy "products_admin_insert" on public.products
  for insert to authenticated
  with check ((select private.is_admin()));

create policy "products_admin_update" on public.products
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "products_admin_delete" on public.products
  for delete to authenticated
  using ((select private.is_admin()));

create policy "variants_read_active_anon" on public.product_variants
  for select to anon
  using (
    exists (
      select 1 from public.products p
      where p.id = product_variants.product_id and p.is_active = true
    )
  );

create policy "variants_read_active_auth" on public.product_variants
  for select to authenticated
  using (
    (select private.is_admin()) or exists (
      select 1 from public.products p
      where p.id = product_variants.product_id and p.is_active = true
    )
  );

create policy "variants_admin_insert" on public.product_variants
  for insert to authenticated
  with check ((select private.is_admin()));

create policy "variants_admin_update" on public.product_variants
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "variants_admin_delete" on public.product_variants
  for delete to authenticated
  using ((select private.is_admin()));

-- Wholesale price tiers: visible only to approved buyers or admins
create policy "price_tiers_read_approved" on public.price_tiers
  for select to authenticated
  using ((select private.is_admin()) or (select private.is_approved_buyer()));

create policy "price_tiers_admin_insert" on public.price_tiers
  for insert to authenticated
  with check ((select private.is_admin()));

create policy "price_tiers_admin_update" on public.price_tiers
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "price_tiers_admin_delete" on public.price_tiers
  for delete to authenticated
  using ((select private.is_admin()));

-- Companies: isolated to owning members or admins
create policy "companies_read_own_or_admin" on public.companies
  for select to authenticated
  using ((select private.is_admin()) or id = (select private.current_company_id()));

create policy "companies_admin_insert" on public.companies
  for insert to authenticated
  with check ((select private.is_admin()));

create policy "companies_admin_update" on public.companies
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "companies_admin_delete" on public.companies
  for delete to authenticated
  using ((select private.is_admin()));

-- Profiles: users read/update own non-role fields; admins manage all
create policy "profiles_read_own_or_admin" on public.profiles
  for select to authenticated
  using ((select private.is_admin()) or id = (select auth.uid()));

create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (
    id = (select auth.uid())
    and role = (select role from public.profiles where id = (select auth.uid()))
  );

create policy "profiles_admin_insert" on public.profiles
  for insert to authenticated
  with check ((select private.is_admin()));

create policy "profiles_admin_update" on public.profiles
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "profiles_admin_delete" on public.profiles
  for delete to authenticated
  using ((select private.is_admin()));

-- Quotes: tenant-isolated to company_id
create policy "quotes_read_own_or_admin" on public.quotes
  for select to authenticated
  using ((select private.is_admin()) or company_id = (select private.current_company_id()));

create policy "quotes_insert_approved" on public.quotes
  for insert to authenticated
  with check (
    (select private.is_approved_buyer())
    and company_id = (select private.current_company_id())
    and requested_by = (select auth.uid())
  );

create policy "quotes_admin_update" on public.quotes
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "quote_items_read_own_or_admin" on public.quote_items
  for select to authenticated
  using (
    (select private.is_admin()) or exists (
      select 1 from public.quotes q
      where q.id = quote_items.quote_id and q.company_id = (select private.current_company_id())
    )
  );

create policy "quote_items_insert_own" on public.quote_items
  for insert to authenticated
  with check (
    (select private.is_approved_buyer()) and exists (
      select 1 from public.quotes q
      where q.id = quote_items.quote_id and q.company_id = (select private.current_company_id())
    )
  );

-- Orders: tenant-isolated; writes flow through atomic RPC submit_order_from_cart
create policy "orders_read_own_or_admin" on public.orders
  for select to authenticated
  using ((select private.is_admin()) or company_id = (select private.current_company_id()));

create policy "orders_admin_update" on public.orders
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "order_items_read_own_or_admin" on public.order_items
  for select to authenticated
  using (
    (select private.is_admin()) or exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.company_id = (select private.current_company_id())
    )
  );

-- Audit logs: append via RPC/secret key, readable only by admins
create policy "audit_logs_admin_read" on public.audit_logs
  for select to authenticated
  using ((select private.is_admin()));
