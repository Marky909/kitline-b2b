-- =============================================================================
-- Migration 0004: Merge overlapping UPDATE policies on public.profiles
-- Resolves Supabase Performance Advisor warning `multiple_permissive_policies`.
-- =============================================================================

drop policy if exists "profiles_update_own" on public.profiles;
drop policy if exists "profiles_admin_update" on public.profiles;

create policy "profiles_update_own_or_admin" on public.profiles
  for update to authenticated
  using ((select private.is_admin()) or id = (select auth.uid()))
  with check (
    (select private.is_admin())
    or (
      id = (select auth.uid())
      and role = (select role from public.profiles where id = (select auth.uid()))
    )
  );
