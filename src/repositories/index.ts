import { getEnv } from '@/config/env';
import { createMemoryRepositories } from './memory';
import { createSupabaseRepositories } from './supabase';
import type { CommerceRepositories } from './ports';

export function getRepositories(): CommerceRepositories {
  const env = getEnv();
  if (env.DATA_ADAPTER === 'supabase') {
    return createSupabaseRepositories();
  }
  return createMemoryRepositories();
}
