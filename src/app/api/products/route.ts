import { NextResponse } from 'next/server';
import type { CatalogFilter } from '@/domain/types';
import { getRepositories } from '@/repositories';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sortParam = searchParams.get('sort');
    const validSorts: Array<NonNullable<CatalogFilter['sort']>> = [
      'featured',
      'price_asc',
      'price_desc',
      'moq_asc',
    ];

    const filter: CatalogFilter = {
      q: searchParams.get('q') ?? undefined,
      category: searchParams.get('category') ?? undefined,
      collection: searchParams.get('collection') ?? undefined,
      era: searchParams.get('era') ?? undefined,
      kitType: searchParams.get('kitType') ?? undefined,
      size: searchParams.get('size') ?? undefined,
      sort: validSorts.includes(sortParam as NonNullable<CatalogFilter['sort']>)
        ? (sortParam as CatalogFilter['sort'])
        : 'featured',
    };

    const repos = getRepositories();
    const products = await repos.catalog.listProducts(filter);

    return NextResponse.json({ ok: true, data: products });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unable to load products.',
        },
      },
      { status: 500 }
    );
  }
}
