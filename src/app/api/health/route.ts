import { NextResponse } from 'next/server';
import { getEnv } from '@/config/env';

export async function GET() {
  const env = getEnv();
  return NextResponse.json({
    ok: true,
    data: {
      status: 'healthy',
      adapter: env.DATA_ADAPTER,
      timestamp: new Date().toISOString(),
    },
  });
}
