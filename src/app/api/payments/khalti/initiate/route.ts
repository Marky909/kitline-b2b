import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getEnv } from '@/config/env';
import { getSessionActor } from '@/lib/auth/session';
import { initiateKhaltiPayment } from '@/lib/payments/khalti';
import { getRepositories } from '@/repositories';

const initiateSchema = z.object({
  orderId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const actor = await getSessionActor();
    if (!actor || actor.companyStatus !== 'approved') {
      return NextResponse.json(
        { ok: false, error: { code: 'UNAUTHORIZED', message: 'Approved trade session required.' } },
        { status: 401 }
      );
    }

    const parsed = initiateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: { code: 'VALIDATION_ERROR', message: 'orderId is required.' } },
        { status: 400 }
      );
    }

    const repos = getRepositories();
    const order = await repos.orders.getOrderById(parsed.data.orderId);
    if (!order || order.companyId !== actor.companyId) {
      return NextResponse.json(
        { ok: false, error: { code: 'NOT_FOUND', message: 'Order not found.' } },
        { status: 404 }
      );
    }

    const env = getEnv();
    const result = await initiateKhaltiPayment({
      orderId: order.id,
      orderNumber: order.orderNumber,
      amountNpr: order.totalNpr,
      customerName: order.companyName,
      returnUrl: `${env.NEXT_PUBLIC_APP_URL}/payment/khalti/callback`,
      websiteUrl: env.NEXT_PUBLIC_APP_URL,
    });

    return NextResponse.json({ ok: true, data: result });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to initiate Khalti payment.',
        },
      },
      { status: 500 }
    );
  }
}
