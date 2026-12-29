import { NextResponse } from 'next/server';
import { getSessionActor } from '@/lib/auth/session';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { logEvent } from '@/lib/logger';

const ALLOWED_TYPES = new Map<string, string>([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
]);

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(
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
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: { code: 'VALIDATION_ERROR', message: 'No image file provided.' } },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES.get(file.type);
    if (!ext) {
      return NextResponse.json(
        {
          ok: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Only JPG, PNG, or WEBP images are allowed.',
          },
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          error: { code: 'VALIDATION_ERROR', message: 'Image must be 5 MB or smaller.' },
        },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    const objectPath = `jerseys/${id}-${Date.now()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(objectPath, buffer, {
        contentType: file.type,
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json(
        { ok: false, error: { code: 'INTERNAL_ERROR', message: uploadError.message } },
        { status: 500 }
      );
    }

    const { data: publicData } = supabase.storage
      .from('product-images')
      .getPublicUrl(objectPath);

    const { data: updated, error: dbError } = await supabase
      .from('products')
      .update({ image_url: publicData.publicUrl })
      .eq('id', id)
      .select('id, slug, image_url')
      .single();

    if (dbError) {
      return NextResponse.json(
        { ok: false, error: { code: 'CONFLICT', message: dbError.message } },
        { status: 409 }
      );
    }

    logEvent('info', 'admin.product.image_uploaded', {
      productId: id,
      objectPath,
      actorId: actor.userId,
    });

    return NextResponse.json({ ok: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to upload image.',
        },
      },
      { status: 500 }
    );
  }
}
