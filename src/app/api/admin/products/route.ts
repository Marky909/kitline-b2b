import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionActor } from '@/lib/auth/session';
import { getEnv } from '@/config/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { logEvent } from '@/lib/logger';

const createProductSchema = z.object({
  title: z.string().min(3).max(160),
  slug: z
    .string()
    .min(3)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens.'),
  subtitle: z.string().max(160).default('Retro Wholesale Edition'),
  description: z.string().min(10).max(1200),
  category: z.enum([
    'Premier League',
    'La Liga',
    'Serie A',
    'Bundesliga',
    'Ligue 1',
    'International',
  ]),
  collection: z.string().min(2).max(80).default('Legends Vault'),
  era: z.enum(['1980s', '1990s', '2000s', '2010s', '2020s']),
  kitType: z.enum(['Home', 'Away', 'Third', 'Special']),
  fabricSpec: z.string().min(3).max(160).default('205gsm Breathable Jacquard'),
  msrpNpr: z.number().positive(),
  baseWholesaleNpr: z.number().positive(),
  moq: z.number().int().min(1).max(1000).default(10),
  imageUrl: z.string().url().or(z.literal('')).optional(),
  defaultStockPerSize: z.number().int().min(0).max(50000).default(200),
});

export async function POST(request: Request) {
  try {
    const actor = await getSessionActor();
    if (!actor || actor.role !== 'admin') {
      return NextResponse.json(
        { ok: false, error: { code: 'FORBIDDEN', message: 'Admin access required.' } },
        { status: 403 }
      );
    }

    const parsed = createProductSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid product details.',
            details: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
          },
        },
        { status: 400 }
      );
    }

    const env = getEnv();
    if (env.DATA_ADAPTER !== 'supabase') {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'CONFLICT',
            message: 'Dynamic catalog creation requires DATA_ADAPTER=supabase.',
          },
        },
        { status: 409 }
      );
    }

    const p = parsed.data;
    const supabase = await createSupabaseServerClient();

    const { data: created, error: prodError } = await supabase
      .from('products')
      .insert({
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle,
        description: p.description,
        category: p.category,
        collection: p.collection,
        era: p.era,
        kit_type: p.kitType,
        fabric_spec: p.fabricSpec,
        msrp_npr: p.msrpNpr,
        base_wholesale_npr: p.baseWholesaleNpr,
        moq: p.moq,
        lead_time_days: 3,
        badges: ['NEW DROP', `MOQ ${p.moq}`],
        image_url: p.imageUrl ? p.imageUrl : null,
        is_featured: true,
        is_active: true,
      })
      .select('id, slug, title')
      .single();

    if (prodError || !created) {
      return NextResponse.json(
        { ok: false, error: { code: 'CONFLICT', message: prodError?.message ?? 'Insert failed.' } },
        { status: 409 }
      );
    }

    // Create 6 standard Alibaba-style volume price tiers automatically
    const tiers = [
      { label: 'Starter (10+)', min_qty: 10, max_qty: 49, mult: 1.0 },
      { label: 'Retail (50+)', min_qty: 50, max_qty: 99, mult: 0.92 },
      { label: 'Bulk (100+)', min_qty: 100, max_qty: 199, mult: 0.85 },
      { label: 'Wholesale (200+)', min_qty: 200, max_qty: 499, mult: 0.78 },
      { label: 'Distributor (500+)', min_qty: 500, max_qty: 999, mult: 0.70 },
      { label: 'Factory (1,000+)', min_qty: 1000, max_qty: null, mult: 0.62 },
    ].map((t) => ({
      product_id: created.id as string,
      label: t.label,
      min_qty: t.min_qty,
      max_qty: t.max_qty,
      unit_price_npr: Math.round(p.baseWholesaleNpr * t.mult),
    }));

    const { error: tierError } = await supabase.from('price_tiers').insert(tiers);
    if (tierError) {
      return NextResponse.json(
        { ok: false, error: { code: 'INTERNAL_ERROR', message: tierError.message } },
        { status: 500 }
      );
    }

    // Create S–XXL variant SKUs automatically
    const prefix = p.slug.replace(/-/g, '').slice(0, 8).toUpperCase();
    const variants = ['S', 'M', 'L', 'XL', 'XXL'].map((size) => ({
      product_id: created.id as string,
      sku: `${prefix}-${size}`,
      size,
      colorway: 'Original',
      stock_qty: p.defaultStockPerSize,
      reorder_level: 40,
    }));

    const { error: varError } = await supabase.from('product_variants').insert(variants);
    if (varError) {
      return NextResponse.json(
        { ok: false, error: { code: 'INTERNAL_ERROR', message: varError.message } },
        { status: 500 }
      );
    }

    logEvent('info', 'admin.product.created', {
      productId: created.id,
      slug: created.slug,
      actorId: actor.userId,
    });

    return NextResponse.json({ ok: true, data: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to create product.',
        },
      },
      { status: 500 }
    );
  }
}
