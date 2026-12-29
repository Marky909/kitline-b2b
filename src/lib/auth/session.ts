import { getEnv } from '@/config/env';
import type { CompanyStatus, UserRole } from '@/domain/types';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export interface ActiveSessionActor {
  userId: string;
  role: UserRole;
  companyId: string;
  companyName: string;
  companyStatus: CompanyStatus;
}

/**
 * Resolves the authenticated B2B actor.
 * - In `supabase` mode: verifies real SSR JWT session + profile + company status.
 * - In `memory` mode: returns an explicit local preview actor (NEVER use memory mode in production).
 */
export async function getSessionActor(): Promise<ActiveSessionActor | null> {
  const env = getEnv();

  if (env.DATA_ADAPTER === 'memory') {
    return {
      userId: 'preview-user',
      role: 'admin',
      companyId: 'comp-everest',
      companyName: 'Everest Sports Apparel Pvt. Ltd.',
      companyStatus: 'approved',
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();

  if (claimsError || !claimsData?.claims?.sub) {
    return null;
  }

  const userId = claimsData.claims.sub;

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, role, company_id, companies(legal_name, status)')
    .eq('id', userId)
    .maybeSingle();

  if (!profile || !profile.company_id) {
    return null;
  }

  const company = profile.companies as { legal_name?: string; status?: CompanyStatus } | null;

  return {
    userId: profile.id as string,
    role: profile.role as UserRole,
    companyId: profile.company_id as string,
    companyName: company?.legal_name ?? 'Wholesale Partner',
    companyStatus: company?.status ?? 'pending',
  };
}
