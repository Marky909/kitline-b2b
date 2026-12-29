import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/product/product-card';
import { MobileFilterWrapper } from '@/components/shop/mobile-filter-toggle';
import type { CatalogFilter } from '@/domain/types';
import { getSessionActor } from '@/lib/auth/session';
import { getRepositories } from '@/repositories';

const CATEGORIES = [
  'all',
  'Premier League',
  'La Liga',
  'Serie A',
  'Bundesliga',
  'Ligue 1',
  'International',
];
const COLLECTIONS = [
  'all',
  'Legends Vault',
  'World Cup Archive',
  'Centenary Drop',
  'Modern Icons',
];
const KIT_TYPES = ['all', 'Home', 'Away', 'Third', 'Special'];
const ERAS = ['all', '1980s', '1990s', '2000s', '2010s'];
const SIZES = ['all', 'S', 'M', 'L', 'XL', 'XXL'];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const pick = (key: string) => {
    const val = sp[key];
    return typeof val === 'string' ? val : undefined;
  };

  const filter: CatalogFilter = {
    q: pick('q'),
    category: pick('category') ?? 'all',
    collection: pick('collection') ?? 'all',
    kitType: pick('kitType') ?? 'all',
    era: pick('era') ?? 'all',
    size: pick('size') ?? 'all',
    sort: (pick('sort') as CatalogFilter['sort']) ?? 'featured',
  };

  const repos = getRepositories();
  const [products, actor] = await Promise.all([
    repos.catalog.listProducts(filter),
    getSessionActor(),
  ]);
  const canViewPrices = Boolean(
    actor && (actor.role === 'admin' || actor.companyStatus === 'approved')
  );

  function buildUrl(overrides: Partial<CatalogFilter>) {
    const params = new URLSearchParams();
    const merged = { ...filter, ...overrides };
    if (merged.q) params.set('q', merged.q);
    if (merged.category && merged.category !== 'all') params.set('category', merged.category);
    if (merged.collection && merged.collection !== 'all')
      params.set('collection', merged.collection);
    if (merged.kitType && merged.kitType !== 'all') params.set('kitType', merged.kitType);
    if (merged.era && merged.era !== 'all') params.set('era', merged.era);
    if (merged.size && merged.size !== 'all') params.set('size', merged.size);
    if (merged.sort && merged.sort !== 'featured') params.set('sort', merged.sort);
    const qs = params.toString();
    return qs ? `/shop?${qs}` : '/shop';
  }

  const activeFilterCount = [
    filter.q,
    filter.category !== 'all' ? filter.category : null,
    filter.collection !== 'all' ? filter.collection : null,
    filter.kitType !== 'all' ? filter.kitType : null,
    filter.era !== 'all' ? filter.era : null,
    filter.size !== 'all' ? filter.size : null,
  ].filter(Boolean).length;

  return (
    <div>
      {/* Header Banner */}
      <div className="bg-muted border-b-2 border-foreground py-8">
        <div className="brutal-container flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase text-muted-foreground mb-1">
              Home / Wholesale Catalog
            </p>
            <h1 className="font-display font-bold uppercase text-4xl md:text-5xl">
              Wholesale Jerseys
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {activeFilterCount > 0 && (
              <Link
                href="/shop"
                className="border-2 border-foreground px-3 py-1 font-display font-bold text-xs uppercase bg-background hover:bg-accent"
              >
                Clear ({activeFilterCount})
              </Link>
            )}
            <Badge variant="dark">{products.length} Products Ready</Badge>
          </div>
        </div>
      </div>

      <div className="brutal-container py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters (collapsible on mobile for Samsung/Redmi/iPhone) */}
        <MobileFilterWrapper activeCount={activeFilterCount}>
          <form action="/shop" method="GET" className="border-2 border-foreground p-4 space-y-3">
            <label
              htmlFor="catalog-search"
              className="block font-display font-bold text-xs uppercase tracking-[0.14em]"
            >
              Search SKU or Title
            </label>
            <input
              id="catalog-search"
              name="q"
              defaultValue={filter.q ?? ''}
              placeholder="e.g. ACM07 or Juventus"
              className="w-full border-2 border-foreground px-3 py-2 text-xs font-mono rounded-none"
            />
            <button
              type="submit"
              className="w-full bg-foreground text-background py-2 font-display font-bold text-xs uppercase tracking-[0.14em] hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Search Catalog
            </button>
          </form>

          <div className="border-2 border-foreground p-4 space-y-2.5">
            <h2 className="font-display font-bold text-xs uppercase tracking-[0.14em]">
              League / Category
            </h2>
            <div className="flex flex-col gap-1.5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  href={buildUrl({ category: cat })}
                  className={`px-2.5 py-1.5 border-2 border-foreground text-xs uppercase font-bold ${
                    filter.category === cat ? 'bg-accent' : 'bg-background hover:bg-muted'
                  }`}
                >
                  {cat === 'all' ? 'All Leagues' : cat}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-2 border-foreground p-4 space-y-2.5">
            <h2 className="font-display font-bold text-xs uppercase tracking-[0.14em]">
              Collection
            </h2>
            <div className="flex flex-col gap-1.5">
              {COLLECTIONS.map((col) => (
                <Link
                  key={col}
                  href={buildUrl({ collection: col })}
                  className={`px-2.5 py-1.5 border-2 border-foreground text-xs uppercase font-bold ${
                    filter.collection === col ? 'bg-accent' : 'bg-background hover:bg-muted'
                  }`}
                >
                  {col === 'all' ? 'All Collections' : col}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-2 border-foreground p-4 space-y-2.5">
            <h2 className="font-display font-bold text-xs uppercase tracking-[0.14em]">
              Kit Type
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {KIT_TYPES.map((type) => (
                <Link
                  key={type}
                  href={buildUrl({ kitType: type })}
                  className={`px-2.5 py-1 border-2 border-foreground text-xs font-bold uppercase ${
                    filter.kitType === type ? 'bg-accent' : 'bg-background hover:bg-muted'
                  }`}
                >
                  {type}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-2 border-foreground p-4 space-y-2.5">
            <h2 className="font-display font-bold text-xs uppercase tracking-[0.14em]">Era</h2>
            <div className="flex flex-wrap gap-1.5">
              {ERAS.map((era) => (
                <Link
                  key={era}
                  href={buildUrl({ era })}
                  className={`px-2.5 py-1 border-2 border-foreground text-xs font-bold uppercase ${
                    filter.era === era ? 'bg-accent' : 'bg-background hover:bg-muted'
                  }`}
                >
                  {era}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-2 border-foreground p-4 space-y-2.5">
            <h2 className="font-display font-bold text-xs uppercase tracking-[0.14em]">
              Size In Stock
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {SIZES.map((size) => (
                <Link
                  key={size}
                  href={buildUrl({ size })}
                  className={`px-2.5 py-1 border-2 border-foreground text-xs font-bold uppercase ${
                    filter.size === size ? 'bg-accent' : 'bg-background hover:bg-muted'
                  }`}
                >
                  {size}
                </Link>
              ))}
            </div>
          </div>
        </MobileFilterWrapper>

        {/* Product Grid */}
        <section className="lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-foreground p-3 bg-background">
            <span className="text-xs font-bold uppercase">Sort By:</span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['featured', 'Featured'],
                  ['price_asc', 'Price ↑'],
                  ['price_desc', 'Price ↓'],
                  ['moq_asc', 'Lowest MOQ'],
                ] as const
              ).map(([value, label]) => (
                <Link
                  key={value}
                  href={buildUrl({ sort: value })}
                  className={`px-2.5 py-1 border-2 border-foreground font-display font-bold text-[11px] uppercase tracking-[0.12em] ${
                    filter.sort === value ? 'bg-foreground text-background' : 'hover:bg-accent'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {products.length === 0 ? (
            <div className="border-2 border-foreground p-12 text-center space-y-3">
              <p className="font-display font-bold text-2xl uppercase">No Matching SKUs</p>
              <Link
                href="/shop"
                className="inline-block border-2 border-foreground px-4 py-2 font-display font-bold text-xs uppercase bg-accent"
              >
                Reset All Filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  canViewPrices={canViewPrices}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
