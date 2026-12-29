import { NextResponse } from 'next/server';
import { z } from 'zod';
import { lookupKhaltiPayment } from '@/lib/payments/khalti';
import { logEvent } from '@/lib/logger';
import { getRepositories } from '@/repositories';

const verifySchema = z.object({
  pidx: z.string().min(1),
  orderId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const parsed = verifySchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: { code: 'VALIDATION_ERROR', message: 'pidx and orderId are required.' } },
        { status: 400 }
      );
    }

    const repos = getRepositories();
    const order = await repos.orders.getOrderById(parsed.data.orderId);
    if (!order) {
      return NextResponse.json(
        { ok: false, error: { code: 'NOT_FOUND', message: 'Order not found.' } },
        { status: 404 }
      );
    }

    const lookup = await lookupKhaltiPayment(parsed.data.pidx, order.totalNpr);
    const expectedPaisa = Math.round(order.totalNpr * 100);
    const isVerifiedPaid =
      lookup.status === 'Completed' && lookup.totalAmountPaisa === expectedPaisa;

    const updated = await repos.orders.recordKhaltiPayment(
      order.id,
      lookup.pidx,
      isVerifiedPaid
    );

    logEvent('info', 'payment.khalti.verified', {
      orderNumber: order.orderNumber,
      mode: lookup.mode,
      khaltiStatus: lookup.status,
      verifiedPaid: isVerifiedPaid,
    });

    return NextResponse.json({
      ok: true,
      data: {
        order: updated,
        verifiedPaid: isVerifiedPaid,
        mode: lookup.mode,
        khaltiStatus: lookup.status,
        transactionId: lookup.transactionId,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to verify Khalti payment.',
        },
      },
      { status: 500 }
    );
  }
}
