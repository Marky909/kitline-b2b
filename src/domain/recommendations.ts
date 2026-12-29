import { calculateRetailMarginPercent } from './pricing';
import type { OrderRecord, Product } from './types';

export interface RecommendedItem {
  product: Product;
  reason: string;
  score: number;
}

/**
 * Algorithm 1: Content-Based Attribute Similarity ("Similar Kits")
 *
 * Pure deterministic weighted scoring — zero ML or behavioral tracking.
 * Weights:
 *   +3 same category (league)
 *   +2 same collection
 *   +2 same era
 *   +1 same kitType
 * Time complexity: O(N log N) where N = catalog size.
 */
export function getSimilarKitRecommendations(
  target: Product,
  catalog: readonly Product[],
  limit = 3
): RecommendedItem[] {
  const scored: RecommendedItem[] = [];

  for (const candidate of catalog) {
    if (candidate.id === target.id || !candidate.isActive) continue;

    let score = 0;
    const matchedReasons: string[] = [];

    if (candidate.category === target.category) {
      score += 3;
      matchedReasons.push(`Same league (${candidate.category})`);
    }
    if (candidate.collection === target.collection) {
      score += 2;
      matchedReasons.push(`Same drop (${candidate.collection})`);
    }
    if (candidate.era === target.era) {
      score += 2;
      matchedReasons.push(`Same era (${candidate.era})`);
    }
    if (candidate.kitType === target.kitType) {
      score += 1;
      matchedReasons.push(`${candidate.kitType} cut`);
    }

    if (score > 0) {
      scored.push({
        product: candidate,
        score,
        reason: matchedReasons.slice(0, 2).join(' • '),
      });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || a.product.title.localeCompare(b.product.title))
    .slice(0, limit);
}

/**
 * Algorithm 2: Margin & Price-Band Matcher ("Comparable Margin Kits")
 *
 * Helps wholesale buyers discover jerseys sitting in a similar retail margin
 * and starter unit-cost bracket. Ideal for building balanced store displays.
 * Time complexity: O(N log N).
 */
export function getComparableMarginRecommendations(
  target: Product,
  catalog: readonly Product[],
  limit = 3
): RecommendedItem[] {
  const targetMargin = calculateRetailMarginPercent(target.msrpNpr, target.baseWholesaleNpr);

  return catalog
    .filter((candidate) => candidate.id !== target.id && candidate.isActive)
    .map((candidate) => {
      const candidateMargin = calculateRetailMarginPercent(
        candidate.msrpNpr,
        candidate.baseWholesaleNpr
      );
      const marginDiff = Math.abs(candidateMargin - targetMargin);
      const priceDiffRatio =
        target.baseWholesaleNpr > 0
          ? Math.abs(candidate.baseWholesaleNpr - target.baseWholesaleNpr) /
            target.baseWholesaleNpr
          : 0;

      // Lower distance = stronger score
      const distance = marginDiff * 0.6 + priceDiffRatio * 100 * 0.4;
      const score = Math.max(0, Math.round((100 - distance) * 10) / 10);

      return {
        product: candidate,
        score,
        reason: `~${candidateMargin}% margin band (similar unit cost)`,
      };
    })
    .sort((a, b) => b.score - a.score || a.product.title.localeCompare(b.product.title))
    .slice(0, limit);
}

/**
 * Algorithm 3: Order Co-Occurrence ("Frequently Ordered Together")
 *
 * Counts how many historical orders contained BOTH `targetId` and each other product.
 * Avoids cold-start empty shelves by falling back to same-category featured kits when
 * order history is sparse.
 * Time complexity: O(O * K + N log N) where O = orders, K = avg distinct items/order.
 */
export function getFrequentlyOrderedTogether(
  target: Product,
  orders: readonly OrderRecord[],
  catalog: readonly Product[],
  limit = 3
): RecommendedItem[] {
  const coCounts = new Map<string, number>();

  for (const order of orders) {
    if (order.status === 'cancelled') continue;
    const distinctIds = new Set(order.items.map((item) => item.productId));
    if (!distinctIds.has(target.id)) continue;

    for (const productId of distinctIds) {
      if (productId === target.id) continue;
      coCounts.set(productId, (coCounts.get(productId) ?? 0) + 1);
    }
  }

  const catalogById = new Map(catalog.map((p) => [p.id, p]));
  const picked = new Set<string>([target.id]);
  const results: RecommendedItem[] = [];

  const ranked = Array.from(coCounts.entries()).sort((a, b) => b[1] - a[1]);
  for (const [productId, count] of ranked) {
    if (results.length >= limit) break;
    const product = catalogById.get(productId);
    if (!product || !product.isActive) continue;
    picked.add(productId);
    results.push({
      product,
      score: count,
      reason: `Ordered together in ${count} bulk order${count === 1 ? '' : 's'}`,
    });
  }

  // Graceful cold-start fallback: featured kits from same category first
  if (results.length < limit) {
    const fallbacks = catalog
      .filter((p) => p.isActive && !picked.has(p.id))
      .sort((a, b) => {
        const aSameCat = a.category === target.category ? 1 : 0;
        const bSameCat = b.category === target.category ? 1 : 0;
        return (
          bSameCat - aSameCat ||
          Number(b.isFeatured) - Number(a.isFeatured) ||
          a.title.localeCompare(b.title)
        );
      });

    for (const fb of fallbacks) {
      if (results.length >= limit) break;
      results.push({
        product: fb,
        score: 0,
        reason: fb.category === target.category ? `Popular ${fb.category} pairing` : 'Popular restock pairing',
      });
    }
  }

  return results;
}
