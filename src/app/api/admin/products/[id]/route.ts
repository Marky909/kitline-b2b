import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionActor } from '@/lib/auth/session';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { logEvent } from '@/lib/logger';

const patchProductSchema = z.object({
  title: z.string().min(3).max(160).optional(),
  slug: z
    .string()
    .min(3)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens.')
    .optional(),
  subtitle: z.string().max(160).optional(),
  description: z.string().min(10).max(1600).optional(),
  category: z
    .enum([
      'Premier League',
      'La Liga',
      'Serie A',
      'Bundesliga',
      'Ligue 1',
      'International',
    ])
    .optional(),
  collection: z.string().min(2).max(80).optional(),
  era: z.enum(['1980s', '1990s', '2000s', '2010s', '2020s']).optional(),
  kitType: z.enum(['Home', 'Away', 'Third', 'Special']).optional(),
  fabricSpec: z.string().min(3).max(160).optional(),
  msrpNpr: z.number().positive().optional(),
  baseWholesaleNpr: z.number().positive().optional(),
  moq: z.number().int().min(1).max(1000).optional(),
  leadTimeDays: z.number().int().min(1).max(90).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  imageUrl: z.string().url().or(z.literal('')).optional(),
  priceTiers: z
    .array(
      z.object({
        id: z.string().min(1),
        unitPriceNpr: z.number().positive(),
      })
    )
    .optional(),
  variants: z
    .array(
      z.object({
        id: z.string().min(1),
        stockQty: z.number().int().min(0).max(100000),
        reorderLevel: z.number().int().min(0).max(50000).optional(),
      })
    )
    .optional(),
});

export async function GET(
  _request: Request,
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
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, product_variants(*), price_tiers(*)')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        { ok: false, error: { code: 'INTERNAL_ERROR', message: error.message } },
        { status: 500 }
      );
    }
    if (!data) {
      return NextResponse.json(
        { ok: false, error: { code: 'NOT_FOUND', message: 'Product not found.' } },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to fetch product.',
        },
      },
      { status: 500 }
    );
  }
}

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
    const parsed = patchProductSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid update payload.',
            details: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
          },
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const updates: Record<string, unknown> = {};
    if (d.title !== undefined) updates.title = d.title;
    if (d.slug !== undefined) updates.slug = d.slug;
    if (d.subtitle !== undefined) updates.subtitle = d.subtitle;
    if (d.description !== undefined) updates.description = d.description;
    if (d.category !== undefined) updates.category = d.category;
    if (d.collection !== undefined) updates.collection = d.collection;
    if (d.era !== undefined) updates.era = d.era;
    if (d.kitType !== undefined) updates.kit_type = d.kitType;
    if (d.fabricSpec !== undefined) updates.fabric_spec = d.fabricSpec;
    if (d.msrpNpr !== undefined) updates.msrp_npr = d.msrpNpr;
    if (d.baseWholesaleNpr !== undefined) updates.base_wholesale_npr = d.baseWholesaleNpr;
    if (d.moq !== undefined) updates.moq = d.moq;
    if (d.leadTimeDays !== undefined) updates.lead_time_days = d.leadTimeDays;
    if (typeof d.isActive === 'boolean') updates.is_active = d.isActive;
    if (typeof d.isFeatured === 'boolean') updates.is_featured = d.isFeatured;
    if (typeof d.imageUrl === 'string') {
      updates.image_url = d.imageUrl || null;
    }

    const supabase = await createSupabaseServerClient();

    if (Object.keys(updates).length > 0) {
      const { error: prodError } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id);

      if (prodError) {
        return NextResponse.json(
          { ok: false, error: { code: 'CONFLICT', message: prodError.message } },
          { status: 409 }
        );
      }
    }

    if (d.priceTiers && d.priceTiers.length > 0) {
      const tierResults = await Promise.all(
        d.priceTiers.map((tier) =>
          supabase
            .from('price_tiers')
            .update({ unit_price_npr: Math.round(tier.unitPriceNpr) })
            .eq('id', tier.id)
            .eq('product_id', id)
        )
      );
      const tierErr = tierResults.find((r) => r.error)?.error;
      if (tierErr) {
        return NextResponse.json(
          { ok: false, error: { code: 'INTERNAL_ERROR', message: tierErr.message } },
          { status: 500 }
        );
      }
    }

    if (d.variants && d.variants.length > 0) {
      const varResults = await Promise.all(
        d.variants.map((variant) => {
          const vUpdate: Record<string, number> = { stock_qty: variant.stockQty };
          if (variant.reorderLevel !== undefined) {
            vUpdate.reorder_level = variant.reorderLevel;
          }
          return supabase
            .from('product_variants')
            .update(vUpdate)
            .eq('id', variant.id)
            .eq('product_id', id);
        })
      );
      const varErr = varResults.find((r) => r.error)?.error;
      if (varErr) {
        return NextResponse.json(
          { ok: false, error: { code: 'INTERNAL_ERROR', message: varErr.message } },
          { status: 500 }
        );
      }
    }

    const { data: updated, error: reloadErr } = await supabase
      .from('products')
      .select('id, slug, title, is_active, is_featured, image_url')
      .eq('id', id)
      .single();

    if (reloadErr) {
      return NextResponse.json(
        { ok: false, error: { code: 'CONFLICT', message: reloadErr.message } },
        { status: 409 }
      );
    }

    logEvent('info', 'admin.product.updated', {
      productId: id,
      fields: Object.keys(updates),
      tiersUpdated: d.priceTiers?.length ?? 0,
      variantsUpdated: d.variants?.length ?? 0,
      actorId: actor.userId,
    });

    return NextResponse.json({ ok: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to update product.',
        },
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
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
    const supabase = await createSupabaseServerClient();

    const { error: deleteError } = await supabase.from('products').delete().eq('id', id);

    if (!deleteError) {
      logEvent('info', 'admin.product.deleted', { productId: id, actorId: actor.userId });
      return NextResponse.json({
        ok: true,
        data: { id, deleted: true, archived: false, message: 'Jersey permanently removed.' },
      });
    }

    // If referenced by historical order_items / quote_items (FK 23503), safely archive instead
    if (deleteError.code === '23503' || /foreign key/i.test(deleteError.message)) {
      const { error: archiveError } = await supabase
        .from('products')
        .update({ is_active: false, is_featured: false })
        .eq('id', id);

      if (archiveError) {
        return NextResponse.json(
          { ok: false, error: { code: 'CONFLICT', message: archiveError.message } },
          { status: 409 }
        );
      }

      logEvent('info', 'admin.product.archived', {
        productId: id,
        reason: 'referenced_by_history',
        actorId: actor.userId,
      });

      return NextResponse.json({
        ok: true,
        data: {
          id,
          deleted: false,
          archived: true,
          message:
            'This jersey appears on past orders/quotes, so it was hidden from the catalog to preserve VAT invoice history.',
        },
      });
    }

    return NextResponse.json(
      { ok: false, error: { code: 'CONFLICT', message: deleteError.message } },
      { status: 409 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to delete product.',
        },
      },
      { status: 500 }
    );
  }
}
