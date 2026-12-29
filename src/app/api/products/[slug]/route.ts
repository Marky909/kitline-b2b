import { NextResponse } from 'next/server';
import { getRepositories } from '@/repositories';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const repos = getRepositories();
    const product = await repos.catalog.getProductBySlug(slug);

    if (!product) {
      return NextResponse.json(
        {
          ok: false,
          error: { code: 'NOT_FOUND', message: `Product "${slug}" not found.` },
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, data: product });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to load product.',
        },
      },
      { status: 500 }
    );
  }
}
