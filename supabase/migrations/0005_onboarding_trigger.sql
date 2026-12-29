-- =============================================================================
-- Migration 0005: Secure Trade Onboarding Trigger (on auth.users insert)
-- Hardcodes role = 'buyer' and company.status = 'pending' regardless of any
-- client-provided metadata so users can NEVER self-escalate privileges.
-- =============================================================================

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_legal_name text := nullif(trim(coalesce(new.raw_user_meta_data->>'legal_name', '')), '');
  v_trade_name text := nullif(trim(coalesce(new.raw_user_meta_data->>'trade_name', '')), '');
  v_tax_id text := nullif(trim(coalesce(new.raw_user_meta_data->>'tax_id', '')), '');
  v_full_name text := coalesce(nullif(trim(coalesce(new.raw_user_meta_data->>'contact_name', '')), ''), split_part(new.email, '@', 1));
  v_phone text := coalesce(nullif(trim(coalesce(new.raw_user_meta_data->>'phone', '')), ''), '');
  v_city text := coalesce(nullif(trim(coalesce(new.raw_user_meta_data->>'city', '')), ''), 'Kathmandu');
  v_address text := coalesce(nullif(trim(coalesce(new.raw_user_meta_data->>'address_line', '')), ''), 'Pending address');
  v_company_id uuid;
begin
  if v_legal_name is not null and v_tax_id is not null then
    insert into public.companies (
      legal_name,
      trade_name,
      tax_id,
      email,
      phone,
      city,
      address_line,
      status,
      credit_limit_npr,
      payment_terms_days
    ) values (
      v_legal_name,
      v_trade_name,
      v_tax_id,
      new.email,
      v_phone,
      v_city,
      v_address,
      'pending',
      0,
      0
    )
    on conflict (tax_id) do nothing
    returning id into v_company_id;
  end if;

  insert into public.profiles (id, company_id, full_name, email, phone, role)
  values (new.id, v_company_id, v_full_name, new.email, nullif(v_phone, ''), 'buyer')
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();
