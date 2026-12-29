'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, AlertTriangle, Plus, Minus, ShoppingBag, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/cart/cart-context';
import {
  calculateRetailMarginPercent,
  getNextPriceTier,
  resolveActiveTier,
} from '@/domain/pricing';
import type { Product } from '@/domain/types';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';

export function BulkMatrix({
  product,
  canViewPrices = false,
}: {
  product: Product;
  canViewPrices?: boolean;
}) {
  const router = useRouter();
  const { upsertLines, currency } = useCart();

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const variant of product.variants) {
      initial[variant.id] = 0;
    }
    return initial;
  });

  const [feedback, setFeedback] = useState<string | null>(null);

  const totalQty = useMemo(
    () => Object.values(quantities).reduce((sum, n) => sum + n, 0),
    [quantities]
  );

  const activeTier = useMemo(
    () => resolveActiveTier(product.priceTiers, product.baseWholesaleNpr, totalQty),
    [product.priceTiers, product.baseWholesaleNpr, totalQty]
  );

  const nextTier = useMemo(
    () => getNextPriceTier(product.priceTiers, totalQty),
    [product.priceTiers, totalQty]
  );

  if (!canViewPrices) {
    return (
      <div className="border-2 border-foreground bg-muted p-6 space-y-4">
        <div className="flex items-center gap-2 font-display font-bold text-2xl uppercase">
          <Lock className="w-6 h-6" />
          Wholesale Pricing Locked
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Our 6-tier bulk rate table (<strong>10 / 50 / 100 / 200 / 500 / 1,000+ pcs</strong>)
          and live S–XXL stock matrix are exclusive to verified, admin-approved business
          accounts. Register your shop with a PAN/VAT ID to unlock trade rates.
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 border-2 border-foreground bg-background divide-x-2 divide-y-2 sm:divide-y-0 divide-foreground text-center text-[11px]">
          {['10+', '50+', '100+', '200+', '500+', '1,000+'].map((label) => (
            <div key={label} className="p-2.5">
              <p className="font-display font-bold">{label} pcs</p>
              <p className="text-muted-foreground">LOCKED</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/register">
            <Button variant="primary" size="lg">Apply for Trade Account</Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary" size="lg">Partner Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  const meetsMoq = totalQty >= product.moq;
  const lineSubtotal = totalQty * activeTier.unitPriceNpr;
  const marginPct = calculateRetailMarginPercent(product.msrpNpr, activeTier.unitPriceNpr);

  function setVariantQty(variantId: string, nextValue: number, maxStock: number) {
    const clamped = Math.max(0, Math.min(maxStock, nextValue));
    setQuantities((prev) => ({ ...prev, [variantId]: clamped }));
    setFeedback(null);
  }

  function applyQuickTotal(targetTotal: number) {
    const weights = product.variants.map((v) =>
      v.size === 'M' || v.size === 'L' ? 1.5 : 1
    );
    const weightSum = weights.reduce((a, b) => a + b, 0);
    const next: Record<string, number> = {};
    let remaining = targetTotal;

    product.variants.forEach((v, idx) => {
      const share =
        idx === product.variants.length - 1
          ? remaining
          : Math.round((targetTotal * (weights[idx] ?? 1)) / weightSum);
      const assigned = Math.min(v.stockQty, Math.max(0, share));
      next[v.id] = assigned;
      remaining -= assigned;
    });

    setQuantities(next);
    setFeedback(null);
  }

  function handleAddToOrder() {
    const lines = product.variants
      .map((variant) => ({
        productId: product.id,
        variantId: variant.id,
        sku: variant.sku,
        title: product.title,
        size: variant.size,
        quantity: quantities[variant.id] ?? 0,
      }))
      .filter((line) => line.quantity > 0);

    if (lines.length === 0) {
      setFeedback('Enter quantity for at least one size before adding.');
      return;
    }

    upsertLines(lines, true);
    setFeedback(`Added ${totalQty} pcs across ${lines.length} SKU(s) to your order cart.`);
  }

  return (
    <div className="space-y-6">
      {/* 6-Tier Alibaba-Style Volume Pricing Grid */}
      <div className="border-2 border-foreground">
        <div className="bg-foreground text-background px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-bold text-xs uppercase tracking-[0.16em]">
            6-Tier Bulk Pricing (10 → 1,000+ pcs across sizes)
          </span>
          <span className="text-[11px] font-mono">
            MSRP {formatCurrency(product.msrpNpr, currency)}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 border-t-0">
          {product.priceTiers.map((tier, idx) => {
            const isCurrent =
              totalQty >= tier.minQty && (tier.maxQty === null || totalQty <= tier.maxQty);
            const tierMargin = calculateRetailMarginPercent(
              product.msrpNpr,
              tier.unitPriceNpr
            );
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => applyQuickTotal(tier.minQty)}
                className={cn(
                  'p-3.5 text-left transition-colors border-b-2 sm:border-b-0 border-foreground',
                  idx % 2 === 1 && 'border-l-2 sm:border-l-0',
                  idx % 3 !== 0 && 'sm:border-l-2',
                  idx < 3 && 'sm:border-b-2',
                  isCurrent
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-background hover:bg-muted'
                )}
              >
                <p className="font-display font-bold text-[11px] uppercase tracking-[0.12em]">
                  {tier.label}
                </p>
                <p className="text-[10px] text-muted-foreground tabular-nums">
                  {tier.maxQty === null
                    ? `${tier.minQty.toLocaleString()}+ pcs`
                    : `${tier.minQty}–${tier.maxQty} pcs`}
                </p>
                <p className="font-display font-bold text-2xl mt-1.5 tabular-nums">
                  {formatCurrency(tier.unitPriceNpr, currency)}
                  <span className="text-[10px] font-mono font-normal ml-0.5">/pc</span>
                </p>
                <p className="text-[10px] font-bold mt-0.5">{tierMargin}% Est. Margin</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Target Quantity Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-display font-bold text-xs uppercase tracking-[0.14em] mr-1">
          Quick Fill:
        </span>
        {[10, 50, 100, 200, 500, 1000].map((target) => (
          <Button
            key={target}
            variant="secondary"
            size="sm"
            onClick={() => applyQuickTotal(target)}
          >
            {target.toLocaleString()} pcs
          </Button>
        ))}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            const cleared: Record<string, number> = {};
            for (const v of product.variants) cleared[v.id] = 0;
            setQuantities(cleared);
            setFeedback(null);
          }}
        >
          Clear
        </Button>
      </div>

      {/* Bulk Variant Matrix Table */}
      <div className="border-2 border-foreground overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-muted border-b-2 border-foreground font-display text-xs uppercase tracking-[0.14em]">
              <th className="p-3">SKU</th>
              <th className="p-3">Size</th>
              <th className="p-3">Stock</th>
              <th className="p-3 text-right">Qty</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-foreground/15 text-xs">
            {product.variants.map((variant) => {
              const qty = quantities[variant.id] ?? 0;
              const isLow = variant.stockQty <= variant.reorderLevel;
              return (
                <tr key={variant.id} className={cn(qty > 0 && 'bg-accent/20')}>
                  <td className="p-3 font-bold tabular-nums">{variant.sku}</td>
                  <td className="p-3">
                    <Badge variant={qty > 0 ? 'accent' : 'outline'}>{variant.size}</Badge>
                  </td>
                  <td className="p-3 tabular-nums">
                    <span>{variant.stockQty} pcs</span>
                    {isLow && (
                      <span className="ml-2 text-danger font-bold uppercase text-[10px]">
                        Low
                      </span>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        aria-label={`Decrease ${variant.size}`}
                        onClick={() => setVariantQty(variant.id, qty - 1, variant.stockQty)}
                        className="w-10 h-10 sm:w-8 sm:h-8 border-2 border-foreground bg-background hover:bg-accent flex items-center justify-center"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={variant.stockQty}
                        aria-label={`Quantity for ${variant.sku}`}
                        value={qty}
                        onChange={(e) =>
                          setVariantQty(
                            variant.id,
                            Number.parseInt(e.target.value || '0', 10),
                            variant.stockQty
                          )
                        }
                        className="w-14 sm:w-16 h-10 sm:h-8 border-2 border-foreground text-center font-mono font-bold tabular-nums rounded-none focus:outline-none focus:bg-accent/20"
                      />
                      <button
                        type="button"
                        aria-label={`Increase ${variant.size}`}
                        onClick={() => setVariantQty(variant.id, qty + 1, variant.stockQty)}
                        className="w-10 h-10 sm:w-8 sm:h-8 border-2 border-foreground bg-background hover:bg-accent flex items-center justify-center"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Live MOQ & Subtotal Summary Box */}
      <div className="border-2 border-foreground bg-muted p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase">
            {meetsMoq ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span className="text-success">
                  MOQ Satisfied ({totalQty} / {product.moq} pcs) — {activeTier.label}
                </span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-danger" />
                <span>
                  Add {Math.max(0, product.moq - totalQty)} more pcs to meet MOQ ({product.moq})
                </span>
              </>
            )}
          </div>
          <Badge variant="dark">{marginPct}% Est. Margin</Badge>
        </div>

        {nextTier && totalQty > 0 && (
          <p className="text-xs border-l-4 border-foreground pl-3 bg-background py-1.5">
            Add <strong>{nextTier.unitsNeeded} more pcs</strong> to drop your unit price to{' '}
            <strong>{formatCurrency(nextTier.tier.unitPriceNpr, currency)}/pc</strong> (
            {nextTier.tier.label}).
          </p>
        )}

        <div className="flex flex-wrap items-end justify-between gap-4 pt-2 border-t-2 border-foreground/20">
          <div>
            <p className="text-[11px] uppercase text-muted-foreground">
              {totalQty} pcs × {formatCurrency(activeTier.unitPriceNpr, currency)} (excl. VAT)
            </p>
            <p className="font-display font-bold text-3xl tabular-nums">
              {formatCurrency(lineSubtotal, currency)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" size="lg" onClick={handleAddToOrder}>
              <ShoppingBag className="w-4 h-4" />
              Add Run to Cart
            </Button>
            <Button variant="secondary" size="lg" onClick={() => router.push('/cart')}>
              Go to Cart
            </Button>
          </div>
        </div>

        {feedback && (
          <p className="text-xs font-bold bg-accent border-2 border-foreground px-3 py-2">
            {feedback}
          </p>
        )}
      </div>
    </div>
  );
}
