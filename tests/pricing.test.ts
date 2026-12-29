import { describe, expect, it } from 'vitest';
import {
  calculateCartPricing,
  calculateRetailMarginPercent,
  getNextPriceTier,
  resolveActiveTier,
} from '@/domain/pricing';
import { SEED_PRODUCTS } from '@/repositories/memory/seed-data';

describe('domain/pricing', () => {
  const milan = SEED_PRODUCTS[0]!;
  const catalog = new Map(SEED_PRODUCTS.map((p) => [p.id, p]));

  it('resolves volume tiers across combined variant quantities', () => {
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 12).label).toBe(
      'Starter Pack'
    );
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 35).unitPriceNpr).toBe(
      1275
    );
    expect(resolveActiveTier(milan.priceTiers, milan.baseWholesaleNpr, 105).unitPriceNpr).toBe(
      1130
    );
  });

  it('reports the next unlockable tier accurately', () => {
    const next = getNextPriceTier(milan.priceTiers, 22);
    expect(next).not.toBeNull();
    expect(next?.tier.label).toBe('Boutique Run');
    expect(next?.unitsNeeded).toBe(8);
    expect(getNextPriceTier(milan.priceTiers, 120)).toBeNull();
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

  it('computes VAT (13%) and free shipping threshold cleanly', () => {
    const summary = calculateCartPricing(
      [
        {
          productId: milan.id,
          variantId: milan.variants[1]!.id,
          sku: milan.variants[1]!.sku,
          title: milan.title,
          size: 'M',
          quantity: 50,
        },
      ],
      catalog
    );

    // 50 * 1275 = 63,750 >= 50,000 free freight
    expect(summary.isOrderable).toBe(true);
    expect(summary.subtotalNpr).toBe(63750);
    expect(summary.shippingNpr).toBe(0);
    expect(summary.vatNpr).toBe(8287.5);
    expect(summary.totalNpr).toBe(72037.5);
    expect(summary.freeShippingRemainingNpr).toBe(0);
  });

  it('computes positive retail margin percentage', () => {
    expect(calculateRetailMarginPercent(2200, 1100)).toBe(50);
    expect(calculateRetailMarginPercent(0, 1000)).toBe(0);
  });
});
