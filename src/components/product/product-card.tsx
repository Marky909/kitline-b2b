'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Lock, ShoppingBag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/components/cart/cart-context';
import { calculateRetailMarginPercent } from '@/domain/pricing';
import type { Product } from '@/domain/types';
import { formatCurrency } from '@/lib/format';

export function ProductCard({
  product,
  canViewPrices = false,
}: {
  product: Product;
  canViewPrices?: boolean;
}) {
  const { currency, upsertLines } = useCart();
  const [imgFailed, setImgFailed] = useState(false);

  const lowestTier = product.priceTiers.reduce<number>(
    (min, tier) => Math.min(min, tier.unitPriceNpr),
    product.baseWholesaleNpr
  );
  const maxMargin = calculateRetailMarginPercent(product.msrpNpr, lowestTier);
  const totalStock = product.variants.reduce((sum, v) => sum + v.stockQty, 0);
  const showImage = Boolean(product.imageUrl) && !imgFailed;

  function handleQuickAdd(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();

    const available = product.variants.filter((v) => v.stockQty > 0);
    if (available.length === 0) return;

    // Smart balanced starter pack (meets MOQ cleanly across sizes)
    const target = Math.max(product.moq, 10);
    const perSize = Math.floor(target / available.length);
    let remainder = target - perSize * available.length;

    const lines = available
      .map((v) => {
        const extra = remainder > 0 ? 1 : 0;
        if (remainder > 0) remainder -= 1;
        const qty = Math.min(v.stockQty, perSize + extra);
        return {
          productId: product.id,
          variantId: v.id,
          sku: v.sku,
          title: product.title,
          size: v.size,
          quantity: qty,
        };
      })
      .filter((l) => l.quantity > 0);

    if (lines.length > 0) {
      upsertLines(lines, true);
    }
  }

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group border-2 border-foreground bg-background flex flex-col hover:-translate-y-0.5 transition-transform"
    >
      {/* Product Photo (with graceful neo-brutalist fallback) */}
      <div className="relative aspect-[3/4] border-b-2 border-foreground bg-muted overflow-hidden flex items-center justify-center">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl ?? ''}
            alt={`${product.title} — wholesale retro football jersey`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-90"
              style={{
                background: `linear-gradient(155deg, ${product.accentColor} 0%, #0A0A0A 100%)`,
              }}
            />
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 28px), repeating-linear-gradient(90deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 28px)',
              }}
            />
            <span className="relative font-display font-bold text-6xl text-white/95 tracking-[0.06em] -rotate-6 select-none">
              {product.monogram}
            </span>
          </>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant="accent">MOQ {product.moq}</Badge>
          <Badge variant="dark">{product.kitType}</Badge>
          {canViewPrices && maxMargin > 0 && (
            <Badge variant="dark">UP TO {maxMargin}% MARGIN</Badge>
          )}
        </div>

        {/* Bottom Action Bar (Quick Add for approved buyers, View Specs for guests) */}
        {canViewPrices ? (
          <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 border-t-2 border-foreground">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-accent text-accent-foreground hover:bg-foreground hover:text-background px-2.5 py-2.5 flex items-center justify-center gap-1.5 font-display font-bold text-[11px] uppercase tracking-[0.12em] transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              +{product.moq} RUN
            </button>
            <div className="bg-foreground text-background group-hover:bg-background group-hover:text-foreground border-l-2 border-foreground px-2.5 py-2.5 flex items-center justify-center gap-1 font-display font-bold text-[11px] uppercase tracking-[0.12em] transition-colors">
              MATRIX
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </div>
          </div>
        ) : (
          <div className="absolute inset-x-0 bottom-0 bg-foreground text-background group-hover:bg-accent group-hover:text-accent-foreground border-t-2 border-foreground px-3 py-2.5 flex items-center justify-between transition-colors">
            <span className="font-display font-bold text-xs uppercase tracking-[0.14em]">
              VIEW SPECS & APPLY
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="p-4 flex-1 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground uppercase">
          <span>{product.category}</span>
          <span>{product.era}</span>
        </div>

        <h3 className="font-display font-bold text-lg uppercase leading-tight tracking-[0.02em]">
          {product.title}
        </h3>

        <p className="text-[11px] text-muted-foreground">{product.collection}</p>

        <div className="mt-auto pt-3 border-t-2 border-foreground/15 flex items-end justify-between gap-2">
          {canViewPrices ? (
            <>
              <div>
                <p className="text-[10px] uppercase text-muted-foreground">From (1,000+ pcs)</p>
                <p className="font-display font-bold text-xl tabular-nums">
                  {formatCurrency(lowestTier, currency)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase text-muted-foreground">
                  MSRP {formatCurrency(product.msrpNpr, currency)}
                </p>
                <p className="text-[11px] font-bold tabular-nums">{totalStock} pcs ready</p>
              </div>
            </>
          ) : (
            <div className="w-full flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-display font-bold text-xs uppercase tracking-[0.1em]">
                <Lock className="w-3.5 h-3.5" />
                Trade Login for Price
              </span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {totalStock} in stock
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
