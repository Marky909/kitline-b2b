import { NextResponse } from 'next/server';
import { createOrderSchema } from '@/domain/validation';
import { getSessionActor } from '@/lib/auth/session';
import { logEvent } from '@/lib/logger';
import { getRepositories } from '@/repositories';

export async function POST(request: Request) {
  try {
    const actor = await getSessionActor();
    if (!actor) {
      return NextResponse.json(
        { ok: false, error: { code: 'UNAUTHORIZED', message: 'Sign in required to place orders.' } },
        { status: 401 }
      );
    }
    if (actor.companyStatus !== 'approved') {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'FORBIDDEN',
            message: 'Your wholesale company must be approved before placing orders.',
          },
        },
        { status: 403 }
      );
    }

    const rawBody = (await request.json()) as unknown;
    const parsed = createOrderSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid order payload.',
            details: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
          },
        },
        { status: 400 }
      );
    }

    const repos = getRepositories();
    const order = await repos.orders.createOrder(parsed.data, {
      companyId: actor.companyId,
      companyName: actor.companyName,
    });

    logEvent('info', 'order.created', {
      adapter: repos.adapter,
      orderNumber: order.orderNumber,
      totalNpr: order.totalNpr,
    });

    return NextResponse.json({ ok: true, data: order }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Order submission failed.';
    return NextResponse.json(
      {
        ok: false,
        error: { code: 'CONFLICT', message },
      },
      { status: 409 }
    );
  }
}
