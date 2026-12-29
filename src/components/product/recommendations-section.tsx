import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/product/product-card';
import type { RecommendedItem } from '@/domain/recommendations';

export function RecommendationsSection({
  similarKits,
  comparableMargin,
  frequentlyOrdered,
  canViewPrices,
}: {
  similarKits: RecommendedItem[];
  comparableMargin: RecommendedItem[];
  frequentlyOrdered: RecommendedItem[];
  canViewPrices: boolean;
}) {
  const groups = [
    {
      title: 'Frequently Ordered Together',
      badge: 'ORDER CO-OCCURRENCE',
      items: frequentlyOrdered,
    },
    {
      title: 'Similar Archive Kits',
      badge: 'LEAGUE / ERA MATCH',
      items: similarKits,
    },
    {
      title: 'Comparable Margin Band',
      badge: 'UNIT-COST MATCH',
      items: comparableMargin,
    },
  ];

  return (
    <section className="space-y-10 pt-8 border-t-2 border-foreground">
      {groups.map((group) => (
        <div key={group.title} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold uppercase text-2xl md:text-3xl tracking-[0.02em]">
              {group.title}
            </h2>
            <Badge variant="outline">{group.badge}</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {group.items.map((rec) => (
              <div key={`${group.title}-${rec.product.id}`} className="flex flex-col gap-1.5">
                <ProductCard product={rec.product} canViewPrices={canViewPrices} />
                <p className="text-[11px] text-muted-foreground border-l-2 border-foreground pl-2">
                  {rec.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
