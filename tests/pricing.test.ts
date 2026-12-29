import { describe, expect, it } from 'vitest';
import {
  calculateCartPricing,
  calculateRetailMarginPercent,
  getNextPriceTier,
  resolveActiveTier,
} from '@/domain/pricing';
import { SEED_PRODUCTS } from '@/repositories/memory/seed-data';

describe('domain/pricing (6-tier bulk model)', () => {
  const milan = SEED_PRODUCTS[0]!; // base 1520, tiers: 10/50/100/200/500/1000+
  const catalog = new Map(SEED_PRODUCTS.map((p) => [p.id, p]));

  it('defines all 6 flexible Alibaba-style bulk tiers', () => {
    expect(milan.priceTiers.map((t) => t.minQty)).toEqual([10, 50, 100, 200, 500, 1000]);
  });

  it('resolves exact unit price across 10, 50, 100, 200, 500, and 1,000+ pcs', () => {
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 10).label).toBe(
      'Starter (10+)'
    );
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 50).label).toBe(
      'Retail (50+)'
    );
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 100).unitPriceNpr).toBe(
      Math.round(1520 * 0.85)
    );
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 200).unitPriceNpr).toBe(
      Math.round(1520 * 0.78)
    );
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 500).unitPriceNpr).toBe(
      Math.round(1520 * 0.70)
    );
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 1200).unitPriceNpr).toBe(
      Math.round(1520 * 0.62)
    );
  });

  it('reports the next unlockable bulk tier accurately', () => {
    const next = getNextPriceTier(milan.priceTiers, 160);
    expect(next?.tier.label).toBe('Wholesale (200+)');
    expect(next?.unitsNeeded).toBe(40);
    expect(getNextPriceTier(milan.priceTiers, 1000)).toBeNull();
  });

  it('blocks checkout when combined product quantity is below MOQ', () => {
    const summary = calculateCartPricing(
      [
        {
          productId: milan.id,
          variantId: milan.variants[0]!.id,
          sku: milan.variants[0]!.sku,
          title: milan.title,
          size: 'S',
          quantity: 4,
        },
        {
          productId: milan.id,
          variantId: milan.variants[1]!.id,
          sku: milan.variants[1]!.sku,
          title: milan.title,
          size: 'M',
          quantity: 3,
        },
      ],
      catalog
    );

    expect(summary.isOrderable).toBe(false);
    expect(summary.moqViolations).toHaveLength(1);
    expect(summary.moqViolations[0]?.shortfall).toBe(3);
  });

  it('computes VAT (13%) and free shipping threshold cleanly at 100 pcs', () => {
    const summary = calculateCartPricing(
      [
        {
          productId: milan.id,
          variantId: milan.variants[1]!.id,
          sku: milan.variants[1]!.sku,
          title: milan.title,
          size: 'M',
          quantity: 100,
        },
      ],
      catalog
    );

    // 100 * 1292 = 129,200 >= 50,000 free freight
    expect(summary.isOrderable).toBe(true);
    expect(summary.subtotalNpr).toBe(129200);
    expect(summary.shippingNpr).toBe(0);
    expect(summary.vatNpr).toBe(16796);
    expect(summary.totalNpr).toBe(145996);
    expect(summary.freeShippingRemainingNpr).toBe(0);
  });

  it('computes positive retail margin percentage', () => {
    expect(calculateRetailMarginPercent(2200, 1100)).toBe(50);
    expect(calculateRetailMarginPercent(0, 1000)).toBe(0);
  });
});
