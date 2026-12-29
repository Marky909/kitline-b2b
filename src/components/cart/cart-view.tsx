'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Trash2, FileText, ArrowRight, AlertTriangle, CheckCircle2, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/input';
import { useCart } from '@/components/cart/cart-context';
import { parseQuickOrderCsv } from '@/domain/csv';
import { calculateCartPricing } from '@/domain/pricing';
import type { Product } from '@/domain/types';
import { formatCurrency } from '@/lib/format';

export function CartView({ products }: { products: Product[] }) {
  const { items, currency, updateQuantity, removeLine, upsertLines, clearCart } = useCart();
  const [csvText, setCsvText] = useState('');
  const [csvFeedback, setCsvFeedback] = useState<string | null>(null);
  const [showCsv, setShowCsv] = useState(false);

  const catalogById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products]
  );

  const skuLookup = useMemo(() => {
    const map = new Map<string, { product: Product; variantId: string; size: string; sku: string }>();
    for (const product of products) {
      for (const variant of product.variants) {
        map.set(variant.sku.toUpperCase(), {
          product,
          variantId: variant.id,
          size: variant.size,
          sku: variant.sku,
        });
      }
    }
    return map;
  }, [products]);

  const pricing = useMemo(
    () => calculateCartPricing(items, catalogById),
    [items, catalogById]
  );

  function handleCsvImport() {
    const { entries, errors } = parseQuickOrderCsv(csvText);
    const matched = [];
    const unknownSkus: string[] = [];

    for (const entry of entries) {
      const hit = skuLookup.get(entry.sku);
      if (!hit) {
        unknownSkus.push(entry.sku);
        continue;
      }
      matched.push({
        productId: hit.product.id,
        variantId: hit.variantId,
        sku: hit.sku,
        title: hit.product.title,
        size: hit.size,
        quantity: entry.quantity,
      });
    }

    if (matched.length > 0) {
      upsertLines(matched);
    }

    const parts: string[] = [];
    if (matched.length > 0) parts.push(`Imported ${matched.length} SKU row(s).`);
    if (unknownSkus.length > 0) parts.push(`Unknown SKUs: ${unknownSkus.join(', ')}.`);
    if (errors.length > 0) {
      parts.push(`Line errors: ${errors.map((e) => `L${e.lineNumber} (${e.message})`).join('; ')}`);
    }
    setCsvFeedback(parts.join(' ') || 'No rows found.');
  }

  return (
    <div className="space-y-8">
      {/* CSV Quick-Order Drawer Toggle */}
      <div className="border-2 border-foreground bg-muted p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-[0.14em]">
              CSV Bulk Quick-Order Import
            </h2>
            <p className="text-xs text-muted-foreground">
              Paste rows as <code className="font-bold">SKU,QTY</code> (e.g.{' '}
              <code>ACM07-M,12</code>) to add multiple SKUs at once.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setShowCsv((v) => !v)}>
            <Upload className="w-3.5 h-3.5" />
            {showCsv ? 'Hide CSV Tool' : 'Import CSV'}
          </Button>
        </div>

        {showCsv && (
          <div className="mt-4 space-y-3">
            <Textarea
              rows={4}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder={'SKU,QTY\nACM07-M,12\nACM07-L,20\nBRA02-L,15'}
            />
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="accent" size="sm" onClick={handleCsvImport}>
                Parse & Add to Cart
              </Button>
              {csvFeedback && <span className="text-xs font-bold">{csvFeedback}</span>}
            </div>
          </div>
        )}
      </div>

      {pricing.lines.length === 0 ? (
        <div className="border-2 border-foreground p-12 text-center space-y-4">
          <p className="font-display font-bold text-3xl uppercase">Your Order Cart Is Empty</p>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Browse the wholesale catalog to fill size runs using the bulk variant matrix or
            paste a CSV SKU list above.
          </p>
          <Link href="/shop" className="inline-block">
            <Button variant="primary" size="lg">
              Browse Wholesale Catalog
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Line Items */}
          <div className="lg:col-span-2 space-y-4">
            {pricing.moqViolations.length > 0 && (
              <div className="border-2 border-foreground bg-accent p-4 space-y-1">
                <div className="flex items-center gap-2 font-display font-bold text-sm uppercase">
                  <AlertTriangle className="w-4 h-4" />
                  MOQ Requirement Not Met
                </div>
                {pricing.moqViolations.map((violation) => (
                  <p key={violation.productId} className="text-xs">
                    <strong>{violation.title}</strong>: needs{' '}
                    <strong>{violation.shortfall} more pcs</strong> ({violation.currentQty}/
                    {violation.requiredMoq}).
                  </p>
                ))}
              </div>
            )}

            <div className="border-2 border-foreground overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-foreground text-background font-display text-xs uppercase tracking-[0.14em]">
                    <th className="p-3">SKU / Product</th>
                    <th className="p-3">Tier</th>
                    <th className="p-3">Unit</th>
                    <th className="p-3">Qty</th>
                    <th className="p-3 text-right">Total</th>
                    <th className="p-3" />
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-foreground/15 text-xs">
                  {pricing.lines.map((line) => (
                    <tr key={line.variantId}>
                      <td className="p-3">
                        <p className="font-bold">{line.sku}</p>
                        <p className="text-muted-foreground">{line.title}</p>
                        <Badge variant="outline" className="mt-1">
                          Size {line.size}
                        </Badge>
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        <Badge variant="muted">{line.tierLabel}</Badge>
                      </td>
                      <td className="p-3 tabular-nums whitespace-nowrap">
                        {formatCurrency(line.unitPriceNpr, currency)}
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          min={1}
                          aria-label={`Quantity for ${line.sku}`}
                          value={line.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              line.variantId,
                              Number.parseInt(e.target.value || '1', 10)
                            )
                          }
                          className="w-16 border-2 border-foreground px-2 py-1 text-center font-mono font-bold tabular-nums rounded-none"
                        />
                      </td>
                      <td className="p-3 text-right font-bold tabular-nums whitespace-nowrap">
                        {formatCurrency(line.lineTotalNpr, currency)}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          aria-label={`Remove ${line.sku}`}
                          onClick={() => removeLine(line.variantId)}
                          className="p-1.5 border-2 border-foreground hover:bg-danger hover:text-white transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <Button variant="ghost" size="sm" onClick={clearCart}>
                Clear Entire Cart
              </Button>
            </div>
          </div>

          {/* Summary Panel */}
          <aside className="border-2 border-foreground bg-muted p-6 space-y-4">
            <h2 className="font-display font-bold text-xl uppercase tracking-[0.06em] border-b-2 border-foreground pb-2">
              Order Summary
            </h2>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Total Units</span>
                <span className="font-bold tabular-nums">{pricing.totalUnits} pcs</span>
              </div>
              <div className="flex justify-between">
                <span>Wholesale Subtotal</span>
                <span className="font-bold tabular-nums">
                  {formatCurrency(pricing.subtotalNpr, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Freight</span>
                <span className="font-bold tabular-nums">
                  {pricing.shippingNpr === 0
                    ? 'FREE'
                    : formatCurrency(pricing.shippingNpr, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>VAT (13%)</span>
                <span className="font-bold tabular-nums">
                  {formatCurrency(pricing.vatNpr, currency)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t-2 border-foreground text-base font-display font-bold uppercase">
                <span>Grand Total</span>
                <span className="tabular-nums">{formatCurrency(pricing.totalNpr, currency)}</span>
              </div>
            </div>

            <div className="bg-background border-2 border-foreground p-3 text-xs">
              {pricing.freeShippingRemainingNpr === 0 ? (
                <p className="flex items-center gap-2 font-bold text-success">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Free nationwide freight unlocked!
                </p>
              ) : (
                <p>
                  Add <strong>{formatCurrency(pricing.freeShippingRemainingNpr, currency)}</strong>{' '}
                  more for free nationwide freight.
                </p>
              )}
              <p className="mt-1 text-muted-foreground">
                Est. savings vs MSRP:{' '}
                <strong>{formatCurrency(pricing.totalMsrpSavingsNpr, currency)}</strong>
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <Link href="/checkout" className="block">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={!pricing.isOrderable}
                >
                  Proceed to PO Checkout
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/checkout?mode=quote" className="block">
                <Button variant="secondary" size="md" className="w-full">
                  <FileText className="w-4 h-4" />
                  Request Formal Quote (RFQ)
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
