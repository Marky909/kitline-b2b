import { z } from 'zod';

const envSchema = z.object({
  DATA_ADAPTER: z.enum(['memory', 'supabase']).default('memory'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_DEFAULT_CURRENCY: z.enum(['NPR', 'USD', 'INR']).default('NPR'),
  NEXT_PUBLIC_SUPABASE_URL: z.string().optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().optional(),
  SUPABASE_SECRET_KEY: z.string().optional(),
  KHALTI_SECRET_KEY: z.string().optional(),
  KHALTI_API_BASE_URL: z.string().url().default('https://dev.khalti.com/api/v2'),
});

export type AppEnv = z.infer<typeof envSchema>;

let cachedEnv: AppEnv | null = null;

export function getEnv(): AppEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  const parsed = envSchema.safeParse({
    DATA_ADAPTER: process.env.DATA_ADAPTER,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_DEFAULT_CURRENCY: process.env.NEXT_PUBLIC_DEFAULT_CURRENCY,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
    KHALTI_SECRET_KEY: process.env.KHALTI_SECRET_KEY,
    KHALTI_API_BASE_URL: process.env.KHALTI_API_BASE_URL || undefined,
  });

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }

  if (parsed.data.DATA_ADAPTER === 'supabase') {
    if (
      !parsed.data.NEXT_PUBLIC_SUPABASE_URL ||
      !parsed.data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    ) {
      throw new Error(
        'DATA_ADAPTER="supabase" requires NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.'
      );
    }
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}
