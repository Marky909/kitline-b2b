import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionActor } from '@/lib/auth/session';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const patchVariantSchema = z.object({
  stockQty: z.number().int().min(0).max(100000),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const actor = await getSessionActor();
    if (!actor || actor.role !== 'admin') {
      return NextResponse.json(
        { ok: false, error: { code: 'FORBIDDEN', message: 'Admin access required.' } },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const parsed = patchVariantSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: { code: 'VALIDATION_ERROR', message: 'stockQty must be >= 0.' } },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('product_variants')
      .update({ stock_qty: parsed.data.stockQty })
      .eq('id', id)
      .select('id, sku, stock_qty')
      .single();

    if (error) {
      return NextResponse.json(
        { ok: false, error: { code: 'CONFLICT', message: error.message } },
        { status: 409 }
      );
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to update stock.',
        },
      },
      { status: 500 }
    );
  }
}
