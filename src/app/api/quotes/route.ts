import { NextResponse } from 'next/server';
import { createQuoteSchema } from '@/domain/validation';
import { getSessionActor } from '@/lib/auth/session';
import { logEvent } from '@/lib/logger';
import { getRepositories } from '@/repositories';

export async function POST(request: Request) {
  try {
    const actor = await getSessionActor();
    if (!actor) {
      return NextResponse.json(
        { ok: false, error: { code: 'UNAUTHORIZED', message: 'Sign in required to submit an RFQ.' } },
        { status: 401 }
      );
    }
    if (actor.companyStatus !== 'approved') {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'FORBIDDEN',
            message: 'Your wholesale company must be approved before submitting quotes.',
          },
        },
        { status: 403 }
      );
    }

    const rawBody = (await request.json()) as unknown;
    const parsed = createQuoteSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid RFQ payload.',
            details: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
          },
        },
        { status: 400 }
      );
    }

    const repos = getRepositories();
    const quote = await repos.quotes.createQuote(parsed.data, {
      companyId: actor.companyId,
      companyName: actor.companyName,
    });

    logEvent('info', 'quote.created', {
      adapter: repos.adapter,
      quoteNumber: quote.quoteNumber,
      totalNpr: quote.totalNpr,
    });

    return NextResponse.json({ ok: true, data: quote }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Quote submission failed.';
    return NextResponse.json(
      {
        ok: false,
        error: { code: 'INTERNAL_ERROR', message },
      },
      { status: 500 }
    );
  }
}
