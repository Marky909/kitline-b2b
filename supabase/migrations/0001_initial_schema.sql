-- =============================================================================
-- Migration 0001: Initial B2B Wholesale Commerce Schema
-- PostgreSQL / Supabase
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- Enums
-- -----------------------------------------------------------------------------
do $$ begin
  create type public.user_role as enum ('buyer', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.company_status as enum ('pending', 'approved', 'suspended');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.quote_status as enum (
    'draft',
    'submitted',
    'under_review',
    'quoted',
    'accepted',
    'rejected',
    'expired',
    'converted'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.order_status as enum (
    'pending_payment',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.payment_method as enum (
    'BANK_TRANSFER',
    'COD',
    'ESEWA',
    'KHALTI',
    'NET_30'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.payment_status as enum (
    'unpaid',
    'pending',
    'paid',
    'failed'
  );
exception when duplicate_object then null; end $$;

-- -----------------------------------------------------------------------------
-- Utility trigger for updated_at
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Companies (Wholesale Tenants)
-- -----------------------------------------------------------------------------
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  legal_name text not null,
  trade_name text,
  tax_id text not null unique,
  email text not null,
  phone text not null,
  city text not null,
  address_line text not null,
  status public.company_status not null default 'pending',
  credit_limit_npr numeric(12, 2) not null default 0 check (credit_limit_npr >= 0),
  payment_terms_days int not null default 0 check (payment_terms_days >= 0),
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_companies_updated_at
  before update on public.companies
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Profiles (linked to auth.users)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  role public.user_role not null default 'buyer',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_profiles_company_id on public.profiles(company_id);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Catalog: Products, Variants (SKUs), and Volume Price Tiers
-- -----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  category text not null,
  collection text not null,
  era text not null,
  kit_type text not null,
  fabric_spec text not null default '',
  msrp_npr numeric(12, 2) not null check (msrp_npr >= 0),
  base_wholesale_npr numeric(12, 2) not null check (base_wholesale_npr >= 0),
  moq int not null default 10 check (moq >= 1),
  lead_time_days int not null default 3 check (lead_time_days >= 0),
  badges text[] not null default '{}',
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_products_active_category on public.products(is_active, category);
create index if not exists idx_products_era on public.products(era);

create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text not null unique,
  size text not null,
  colorway text not null default 'Standard',
  stock_qty int not null default 0 check (stock_qty >= 0),
  reorder_level int not null default 15 check (reorder_level >= 0),
  weight_grams int not null default 210 check (weight_grams > 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (product_id, size, colorway)
);

create index if not exists idx_variants_product_id on public.product_variants(product_id);

create trigger trg_variants_updated_at
  before update on public.product_variants
  for each row execute function public.set_updated_at();

create table if not exists public.price_tiers (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null,
  min_qty int not null check (min_qty >= 1),
  max_qty int check (max_qty is null or max_qty >= min_qty),
  unit_price_npr numeric(12, 2) not null check (unit_price_npr >= 0),
  unique (product_id, min_qty)
);

create index if not exists idx_price_tiers_product_id on public.price_tiers(product_id, min_qty);

-- -----------------------------------------------------------------------------
-- RFQ Quotes
-- -----------------------------------------------------------------------------
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  quote_number text not null unique,
  company_id uuid not null references public.companies(id) on delete restrict,
  requested_by uuid not null references public.profiles(id) on delete restrict,
  status public.quote_status not null default 'submitted',
  po_reference text,
  buyer_notes text,
  admin_notes text,
  valid_until date,
  subtotal_npr numeric(12, 2) not null default 0,
  vat_npr numeric(12, 2) not null default 0,
  shipping_npr numeric(12, 2) not null default 0,
  total_npr numeric(12, 2) not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_quotes_company_id on public.quotes(company_id);
create index if not exists idx_quotes_requested_by on public.quotes(requested_by);

create trigger trg_quotes_updated_at
  before update on public.quotes
  for each row execute function public.set_updated_at();

create table if not exists public.quote_items (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.quotes(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  variant_id uuid not null references public.product_variants(id) on delete restrict,
  sku_snapshot text not null,
  title_snapshot text not null,
  size_snapshot text not null,
  quantity int not null check (quantity >= 1),
  unit_price_npr numeric(12, 2) not null check (unit_price_npr >= 0),
  line_total_npr numeric(12, 2) not null check (line_total_npr >= 0)
);

create index if not exists idx_quote_items_quote_id on public.quote_items(quote_id);
create index if not exists idx_quote_items_product_id on public.quote_items(product_id);
create index if not exists idx_quote_items_variant_id on public.quote_items(variant_id);

-- -----------------------------------------------------------------------------
-- Orders
-- -----------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  company_id uuid not null references public.companies(id) on delete restrict,
  placed_by uuid not null references public.profiles(id) on delete restrict,
  quote_id uuid references public.quotes(id) on delete set null,
  po_number text,
  status public.order_status not null default 'pending_payment',
  payment_method public.payment_method not null,
  payment_status public.payment_status not null default 'unpaid',
  khalti_pidx text,
  paid_at timestamptz,
  shipping_address text not null,
  shipping_city text not null,
  notes text,
  subtotal_npr numeric(12, 2) not null check (subtotal_npr >= 0),
  shipping_npr numeric(12, 2) not null check (shipping_npr >= 0),
  vat_npr numeric(12, 2) not null check (vat_npr >= 0),
  total_npr numeric(12, 2) not null check (total_npr >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_orders_company_id on public.orders(company_id);
create index if not exists idx_orders_placed_by on public.orders(placed_by);
create index if not exists idx_orders_quote_id on public.orders(quote_id);
create index if not exists idx_orders_status on public.orders(status);

create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  variant_id uuid not null references public.product_variants(id) on delete restrict,
  sku_snapshot text not null,
  title_snapshot text not null,
  size_snapshot text not null,
  quantity int not null check (quantity >= 1),
  unit_price_npr numeric(12, 2) not null check (unit_price_npr >= 0),
  line_total_npr numeric(12, 2) not null check (line_total_npr >= 0)
);

create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_order_items_product_id on public.order_items(product_id);
create index if not exists idx_order_items_variant_id on public.order_items(variant_id);

-- -----------------------------------------------------------------------------
-- Append-Only Audit Logs
-- -----------------------------------------------------------------------------
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_audit_logs_entity on public.audit_logs(entity_type, entity_id);
create index if not exists idx_audit_logs_actor_id on public.audit_logs(actor_id);
