import { describe, expect, it } from 'vitest';
import {
  getComparableMarginRecommendations,
  getFrequentlyOrderedTogether,
  getSimilarKitRecommendations,
} from '@/domain/recommendations';
import { SEED_ORDERS, SEED_PRODUCTS } from '@/repositories/memory/seed-data';

describe('domain/recommendations', () => {
  const milan = SEED_PRODUCTS.find((p) => p.id === 'prod-milan-07')!;
  const arsenal = SEED_PRODUCTS.find((p) => p.id === 'prod-arsenal-04')!;

  it('scores similar kits by league, collection, era, and kit type without returning target', () => {
    const recs = getSimilarKitRecommendations(arsenal, SEED_PRODUCTS, 3);
    expect(recs).toHaveLength(3);
    expect(recs.some((r) => r.product.id === arsenal.id)).toBe(false);
    // Man Utd 98 shares Premier League (+3) and Legends Vault (+2)
    expect(recs[0]?.product.id).toBe('prod-utd-98');
  });

  it('returns comparable margin band jerseys excluding target', () => {
    const recs = getComparableMarginRecommendations(milan, SEED_PRODUCTS, 3);
    expect(recs).toHaveLength(3);
    expect(recs.every((r) => r.product.id !== milan.id)).toBe(true);
    expect(recs[0]?.reason).toMatch(/margin band/i);
  });

  it('ranks frequently ordered together products from historical orders', () => {
    const recs = getFrequentlyOrderedTogether(milan, SEED_ORDERS, SEED_PRODUCTS, 3);
    expect(recs).toHaveLength(3);
    // SEED_ORDERS pair Milan with Man Utd, Arsenal, and Barcelona
    const ids = recs.map((r) => r.product.id);
    expect(ids).toContain('prod-utd-98');
    expect(ids).toContain('prod-arsenal-04');
    expect(ids).toContain('prod-barca-99');
  });

  it('falls back gracefully when order history is empty (cold start)', () => {
    const recs = getFrequentlyOrderedTogether(milan, [], SEED_PRODUCTS, 3);
    expect(recs).toHaveLength(3);
    expect(recs.every((r) => r.product.id !== milan.id)).toBe(true);
  });
});
