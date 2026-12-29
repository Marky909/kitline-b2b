import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { BulkMatrix } from '@/components/product/bulk-matrix';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { BRAND_CONFIG } from '@/config/brand';
import {
  getComparableMarginRecommendations,
  getFrequentlyOrderedTogether,
  getSimilarKitRecommendations,
} from '@/domain/recommendations';
import { getSessionActor } from '@/lib/auth/session';
import { getRepositories } from '@/repositories';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const repos = getRepositories();
  const product = await repos.catalog.getProductBySlug(slug);

  if (!product) {
    return { title: 'Jersey Not Found' };
  }

  return {
    title: `${product.title} — Wholesale Bulk (${product.category})`,
    description: `${product.description} Available in S–XXL with MOQ ${product.moq} pcs and 6-tier bulk pricing up to 1,000+ units.`,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.title} | ${BRAND_CONFIG.name}`,
      description: product.subtitle,
      type: 'website',
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const repos = getRepositories();
  const [product, allProducts, orders, actor] = await Promise.all([
    repos.catalog.getProductBySlug(slug),
    repos.catalog.listProducts(),
    repos.orders.listOrders(),
    getSessionActor(),
  ]);

  if (!product) {
    notFound();
  }

  const canViewPrices = Boolean(
    actor && (actor.role === 'admin' || actor.companyStatus === 'approved')
  );

  // Subtle SEO JSON-LD structured data (intentionally omits gated wholesale prices)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    category: product.category,
    image: product.imageUrl ?? undefined,
    brand: { '@type': 'Brand', name: BRAND_CONFIG.name },
    sku: product.variants[0]?.sku ?? product.slug,
  };

  const similarKits = getSimilarKitRecommendations(product, allProducts, 3);
  const comparableMargin = getComparableMarginRecommendations(product, allProducts, 3);
  const frequentlyOrdered = getFrequentlyOrderedTogether(product, orders, allProducts, 3);

  return (
    <div className="brutal-container py-8 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Link
        href="/shop"
        className="inline-flex items-center gap-2 font-display font-bold text-xs uppercase tracking-[0.14em] hover:bg-accent px-2 py-1 border-2 border-transparent hover:border-foreground"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Wholesale Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Visual Gallery & Specs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="relative aspect-[3/4] border-2 border-foreground bg-muted overflow-hidden flex items-center justify-center">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.imageUrl}
                alt={`${product.title} — studio flat-lay`}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <>
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(150deg, ${product.accentColor} 0%, #0A0A0A 100%)`,
                  }}
                />
                <span className="relative font-display font-bold text-7xl text-white tracking-[0.06em] -rotate-6 select-none">
                  {product.monogram}
                </span>
              </>
            )}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.badges.map((badge) => (
                <Badge key={badge} variant={badge.includes('MOQ') ? 'accent' : 'dark'}>
                  {badge}
                </Badge>
              ))}
            </div>
          </div>

          <div className="border-2 border-foreground divide-y-2 divide-foreground text-xs">
            <div className="p-3 bg-muted font-display font-bold uppercase tracking-[0.14em]">
              Technical Specifications
            </div>
            <div className="p-3 flex justify-between gap-4">
              <span className="text-muted-foreground">Collection</span>
              <span className="font-bold">{product.collection}</span>
            </div>
            <div className="p-3 flex justify-between gap-4">
              <span className="text-muted-foreground">Category / Era</span>
              <span className="font-bold">
                {product.category} • {product.era}
              </span>
            </div>
            <div className="p-3 flex justify-between gap-4">
              <span className="text-muted-foreground">Kit Type</span>
              <span className="font-bold">{product.kitType}</span>
            </div>
            <div className="p-3 flex justify-between gap-4">
              <span className="text-muted-foreground">Fabric Spec</span>
              <span className="font-bold text-right">{product.fabricSpec}</span>
            </div>
          </div>
        </div>

        {/* Buy Box & Bulk Variant Matrix */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3 border-b-2 border-foreground pb-5">
            <p className="text-xs uppercase text-muted-foreground">{product.subtitle}</p>
            <h1 className="font-display font-bold uppercase text-4xl md:text-5xl leading-[0.95]">
              {product.title}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <Package className="w-4 h-4" /> MOQ: {product.moq} pcs (mix sizes)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> Dispatch: {product.leadTimeDays} business days
              </span>
            </div>
          </div>

          <BulkMatrix product={product} canViewPrices={canViewPrices} />
        </div>
      </div>

      {/* 3 Explainable Rule-Based Recommendations */}
      <RecommendationsSection
        similarKits={similarKits}
        comparableMargin={comparableMargin}
        frequentlyOrdered={frequentlyOrdered}
        canViewPrices={canViewPrices}
      />
    </div>
  );
}
