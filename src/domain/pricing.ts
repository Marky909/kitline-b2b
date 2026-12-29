import { COMMERCE_CONFIG } from '@/config/commerce';
import type {
  CartLineInput,
  CartPricingSummary,
  MoqViolation,
  PriceTier,
  PricedOrderLine,
  Product,
} from './types';

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Resolves the highest qualifying volume price tier for a product's combined quantity
 * across all variants (sizes/colorways).
 */
export function resolveActiveTier(
  priceTiers: readonly PriceTier[],
  baseWholesaleNpr: number,
  productQuantity: number
): { label: string; unitPriceNpr: number } {
  const sorted = [...priceTiers].sort((a, b) => b.minQty - a.minQty);

  for (const tier of sorted) {
    const meetsMin = productQuantity >= tier.minQty;
    const meetsMax = tier.maxQty === null || productQuantity <= tier.maxQty;
    if (meetsMin && meetsMax) {
      return {
        label: tier.label,
        unitPriceNpr: tier.unitPriceNpr,
      };
    }
  }

  return {
    label: 'Base Wholesale',
    unitPriceNpr: baseWholesaleNpr,
  };
}

/**
 * Finds the next volume discount tier above the current quantity so the UI can nudge
 * buyers to unlock stronger margins.
 */
export function getNextPriceTier(
  priceTiers: readonly PriceTier[],
  productQuantity: number
): { tier: PriceTier; unitsNeeded: number } | null {
  const ascending = [...priceTiers].sort((a, b) => a.minQty - b.minQty);
  const next = ascending.find((tier) => tier.minQty > productQuantity);
  if (!next) {
    return null;
  }
  return {
    tier: next,
    unitsNeeded: next.minQty - productQuantity,
  };
}

export function calculateRetailMarginPercent(msrpNpr: number, unitPriceNpr: number): number {
  if (msrpNpr <= 0) {
    return 0;
  }
  const margin = ((msrpNpr - unitPriceNpr) / msrpNpr) * 100;
  return Math.max(0, Math.round(margin));
}

export interface PricingOptions {
  vatRate?: number;
  freeShippingThresholdNpr?: number;
  standardShippingNpr?: number;
}

/**
 * Pure server/client-shared pricing engine. Groups quantities by product for MOQ and
 * volume break qualification, computes VAT and freight threshold, and reports violations.
 */
export function calculateCartPricing(
  cartLines: readonly CartLineInput[],
  catalogById: ReadonlyMap<string, Product>,
  options: PricingOptions = {}
): CartPricingSummary {
  const vatRate = options.vatRate ?? COMMERCE_CONFIG.vatRate;
  const freeThreshold =
    options.freeShippingThresholdNpr ?? COMMERCE_CONFIG.freeShippingThresholdNpr;
  const standardShipping = options.standardShippingNpr ?? COMMERCE_CONFIG.standardShippingNpr;

  const positiveLines = cartLines.filter((line) => line.quantity > 0);
  const qtyByProduct = new Map<string, number>();

  for (const line of positiveLines) {
    const current = qtyByProduct.get(line.productId) ?? 0;
    qtyByProduct.set(line.productId, current + line.quantity);
  }

  const moqViolations: MoqViolation[] = [];
  for (const [productId, totalQty] of qtyByProduct.entries()) {
    const product = catalogById.get(productId);
    if (!product) {
      continue;
    }
    if (totalQty < product.moq) {
      moqViolations.push({
        productId,
        title: product.title,
        requiredMoq: product.moq,
        currentQty: totalQty,
        shortfall: product.moq - totalQty,
      });
    }
  }

  const pricedLines: PricedOrderLine[] = [];
  let totalUnits = 0;
  let subtotalNpr = 0;
  let totalMsrpSavingsNpr = 0;

  for (const line of positiveLines) {
    const product = catalogById.get(line.productId);
    if (!product) {
      continue;
    }
    const totalProductQty = qtyByProduct.get(line.productId) ?? line.quantity;
    const activeTier = resolveActiveTier(
      product.priceTiers,
      product.baseWholesaleNpr,
      totalProductQty
    );

    const lineTotalNpr = roundCurrency(activeTier.unitPriceNpr * line.quantity);
    const msrpSavingsNpr = roundCurrency(
      Math.max(0, product.msrpNpr - activeTier.unitPriceNpr) * line.quantity
    );

    pricedLines.push({
      productId: line.productId,
      variantId: line.variantId,
      sku: line.sku,
      title: line.title,
      size: line.size,
      quantity: line.quantity,
      totalProductQty,
      tierLabel: activeTier.label,
      unitPriceNpr: activeTier.unitPriceNpr,
      lineTotalNpr,
      msrpSavingsNpr,
    });

    totalUnits += line.quantity;
    subtotalNpr += lineTotalNpr;
    totalMsrpSavingsNpr += msrpSavingsNpr;
  }

  subtotalNpr = roundCurrency(subtotalNpr);
  totalMsrpSavingsNpr = roundCurrency(totalMsrpSavingsNpr);

  const shippingNpr =
    subtotalNpr === 0 || subtotalNpr >= freeThreshold ? 0 : standardShipping;
  const vatNpr = roundCurrency(subtotalNpr * vatRate);
  const totalNpr = roundCurrency(subtotalNpr + shippingNpr + vatNpr);
  const freeShippingRemainingNpr = Math.max(0, roundCurrency(freeThreshold - subtotalNpr));

  return {
    lines: pricedLines,
    totalUnits,
    subtotalNpr,
    shippingNpr,
    vatNpr,
    totalNpr,
    totalMsrpSavingsNpr,
    freeShippingRemainingNpr,
    moqViolations,
    isOrderable: pricedLines.length > 0 && moqViolations.length === 0,
  };
}
