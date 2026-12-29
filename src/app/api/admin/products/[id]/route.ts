import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionActor } from '@/lib/auth/session';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const patchProductSchema = z.object({
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  imageUrl: z.string().url().or(z.literal('')).optional(),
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
    const parsed = patchProductSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid update payload.' } },
        { status: 400 }
      );
    }

    const updates: Record<string, unknown> = {};
    if (typeof parsed.data.isActive === 'boolean') updates.is_active = parsed.data.isActive;
    if (typeof parsed.data.isFeatured === 'boolean') updates.is_featured = parsed.data.isFeatured;
    if (typeof parsed.data.imageUrl === 'string') {
      updates.image_url = parsed.data.imageUrl || null;
    }

    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select('id, slug, is_active, is_featured, image_url')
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
          message: error instanceof Error ? error.message : 'Unable to update product.',
        },
      },
      { status: 500 }
    );
  }
}
