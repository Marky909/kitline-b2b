import { NextResponse } from 'next/server';
import { companyStatusUpdateSchema } from '@/domain/validation';
import { getSessionActor } from '@/lib/auth/session';
import { logEvent } from '@/lib/logger';
import { getRepositories } from '@/repositories';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const actor = await getSessionActor();
    if (!actor || actor.role !== 'admin') {
      return NextResponse.json(
        { ok: false, error: { code: 'FORBIDDEN', message: 'Admin privileges required.' } },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const rawBody = (await request.json()) as unknown;
    const parsed = companyStatusUpdateSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid company status payload.',
          },
        },
        { status: 400 }
      );
    }

    const repos = getRepositories();
    const updated = await repos.companies.updateCompanyStatus(id, parsed.data.status);

    logEvent('info', 'company.status_updated', {
      adapter: repos.adapter,
      companyId: updated.id,
      status: updated.status,
    });

    return NextResponse.json({ ok: true, data: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to update company status.';
    return NextResponse.json(
      {
        ok: false,
        error: { code: 'CONFLICT', message },
      },
      { status: 409 }
    );
  }
}
