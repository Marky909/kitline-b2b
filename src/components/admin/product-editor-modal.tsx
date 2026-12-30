'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Pencil, RefreshCw, Save, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import type { Product } from '@/domain/types';

const TIER_MULTIPLIERS = [1.0, 0.92, 0.85, 0.78, 0.70, 0.62];

const CATEGORIES = [
  'Premier League',
  'La Liga',
  'Serie A',
  'Bundesliga',
  'Ligue 1',
  'International',
];

const ERAS = ['1980s', '1990s', '2000s', '2010s', '2020s'];
const KIT_TYPES = ['Home', 'Away', 'Third', 'Special'];

export function ProductEditorModal({ product }: { product: Product }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'details' | 'tiers' | 'stock'>('details');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [details, setDetails] = useState({
    title: product.title,
    slug: product.slug,
    subtitle: product.subtitle,
    description: product.description,
    category: product.category,
    collection: product.collection,
    era: product.era,
    kitType: product.kitType,
    fabricSpec: product.fabricSpec,
    msrpNpr: String(product.msrpNpr),
    baseWholesaleNpr: String(product.baseWholesaleNpr),
    moq: String(product.moq),
    leadTimeDays: String(product.leadTimeDays),
    isActive: product.isActive,
    isFeatured: product.isFeatured,
  });

  const sortedTiers = [...product.priceTiers].sort((a, b) => a.minQty - b.minQty);
  const [tiers, setTiers] = useState(
    sortedTiers.map((t) => ({
      id: t.id,
      label: t.label,
      minQty: t.minQty,
      maxQty: t.maxQty,
      unitPriceNpr: String(t.unitPriceNpr),
    }))
  );

  const sizeOrder = new Map<string, number>([
    ['S', 0],
    ['M', 1],
    ['L', 2],
    ['XL', 3],
    ['XXL', 4],
  ]);
  const sortedVariants = [...product.variants].sort(
    (a, b) => (sizeOrder.get(a.size) ?? 99) - (sizeOrder.get(b.size) ?? 99)
  );
  const [variants, setVariants] = useState(
    sortedVariants.map((v) => ({
      id: v.id,
      sku: v.sku,
      size: v.size,
      stockQty: String(v.stockQty),
      reorderLevel: String(v.reorderLevel),
    }))
  );

  function openModal() {
    setDetails({
      title: product.title,
      slug: product.slug,
      subtitle: product.subtitle,
      description: product.description,
      category: product.category,
      collection: product.collection,
      era: product.era,
      kitType: product.kitType,
      fabricSpec: product.fabricSpec,
      msrpNpr: String(product.msrpNpr),
      baseWholesaleNpr: String(product.baseWholesaleNpr),
      moq: String(product.moq),
      leadTimeDays: String(product.leadTimeDays),
      isActive: product.isActive,
      isFeatured: product.isFeatured,
    });
    setTiers(
      sortedTiers.map((t) => ({
        id: t.id,
        label: t.label,
        minQty: t.minQty,
        maxQty: t.maxQty,
        unitPriceNpr: String(t.unitPriceNpr),
      }))
    );
    setVariants(
      sortedVariants.map((v) => ({
        id: v.id,
        sku: v.sku,
        size: v.size,
        stockQty: String(v.stockQty),
        reorderLevel: String(v.reorderLevel),
      }))
    );
    setError(null);
    setNotice(null);
    setTab('details');
    setOpen(true);
  }

  function recalcTiersFromBase() {
    const base = Number(details.baseWholesaleNpr);
    if (!Number.isFinite(base) || base <= 0) {
      setError('Enter a valid Base Wholesale Price (> 0) first.');
      return;
    }
    setError(null);
    setTiers((prev) =>
      prev.map((t, i) => ({
        ...t,
        unitPriceNpr: String(Math.round(base * (TIER_MULTIPLIERS[i] ?? 0.62))),
      }))
    );
    setNotice('Tier rates recalculated from base price. Click Save Changes to apply.');
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);

    try {
      const payload = {
        title: details.title.trim(),
        slug: details.slug.trim(),
        subtitle: details.subtitle.trim(),
        description: details.description.trim(),
        category: details.category,
        collection: details.collection.trim(),
        era: details.era,
        kitType: details.kitType,
        fabricSpec: details.fabricSpec.trim(),
        msrpNpr: Number(details.msrpNpr),
        baseWholesaleNpr: Number(details.baseWholesaleNpr),
        moq: Number(details.moq),
        leadTimeDays: Number(details.leadTimeDays),
        isActive: details.isActive,
        isFeatured: details.isFeatured,
        priceTiers: tiers.map((t) => ({
          id: t.id,
          unitPriceNpr: Number(t.unitPriceNpr),
        })),
        variants: variants.map((v) => ({
          id: v.id,
          stockQty: Number(v.stockQty),
          reorderLevel: Number(v.reorderLevel),
        })),
      };

      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = (await res.json()) as {
        ok: boolean;
        error?: { message: string; details?: string[] };
      };

      if (!res.ok || !body.ok) {
        const extra = body.error?.details?.join(' • ');
        setError(extra ? `${body.error?.message} (${extra})` : (body.error?.message ?? 'Save failed.'));
        return;
      }

      setOpen(false);
      router.refresh();
    } catch {
      setError('Network error saving product changes.');
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `Remove "${product.title}" from the catalog?\n\nIf it has never been ordered, it will be permanently deleted. If it appears on past orders/quotes, it will be hidden (archived) to keep VAT invoices intact.`
    );
    if (!confirmed) return;

    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: 'DELETE',
      });
      const body = (await res.json()) as {
        ok: boolean;
        data?: { message?: string };
        error?: { message: string };
      };
      if (!res.ok || !body.ok) {
        setError(body.error?.message ?? 'Unable to remove jersey.');
        return;
      }
      setOpen(false);
      router.refresh();
    } catch {
      setError('Network error removing jersey.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="inline-flex items-center gap-1 border-2 border-foreground px-2 py-1 font-display font-bold text-[10px] uppercase tracking-[0.1em] bg-accent hover:bg-foreground hover:text-background transition-colors whitespace-nowrap"
      >
        <Pencil className="w-3 h-3" />
        Edit
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
          <div
            className="fixed inset-0 bg-foreground/60"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <form
            role="dialog"
            aria-modal="true"
            aria-label={`Edit ${product.title}`}
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-2xl max-h-[92vh] border-2 border-foreground bg-background flex flex-col"
          >
            {/* Header */}
            <div className="bg-foreground text-background px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <span className="font-display font-bold text-xs sm:text-sm uppercase tracking-[0.14em] truncate">
                Edit Jersey — {product.title}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close product editor"
                className="p-1 border border-background hover:bg-accent hover:text-accent-foreground shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-3 border-b-2 border-foreground shrink-0">
              {[
                { key: 'details', label: 'Details & Price' },
                { key: 'tiers', label: `Tiers (${tiers.length})` },
                { key: 'stock', label: `Size Stock (${variants.length})` },
              ].map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setTab(item.key as 'details' | 'tiers' | 'stock');
                    setError(null);
                  }}
                  className={`py-2.5 px-2 font-display font-bold text-[11px] sm:text-xs uppercase tracking-[0.1em] ${
                    idx > 0 ? 'border-l-2 border-foreground' : ''
                  } ${tab === item.key ? 'bg-accent text-accent-foreground' : 'bg-muted'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {tab === 'details' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        Jersey Title *
                      </label>
                      <Input
                        required
                        value={details.title}
                        onChange={(e) => setDetails({ ...details, title: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        URL Slug *
                      </label>
                      <Input
                        required
                        value={details.slug}
                        onChange={(e) => setDetails({ ...details, slug: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        Subtitle
                      </label>
                      <Input
                        value={details.subtitle}
                        onChange={(e) => setDetails({ ...details, subtitle: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        Fabric Spec
                      </label>
                      <Input
                        value={details.fabricSpec}
                        onChange={(e) => setDetails({ ...details, fabricSpec: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">League</label>
                      <select
                        value={details.category}
                        onChange={(e) => setDetails({ ...details, category: e.target.value })}
                        className="w-full h-10 border-2 border-foreground bg-background px-2 text-xs font-mono rounded-none"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">Era</label>
                      <select
                        value={details.era}
                        onChange={(e) => setDetails({ ...details, era: e.target.value })}
                        className="w-full h-10 border-2 border-foreground bg-background px-2 text-xs font-mono rounded-none"
                      >
                        {ERAS.map((era) => (
                          <option key={era} value={era}>{era}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        Kit Type
                      </label>
                      <select
                        value={details.kitType}
                        onChange={(e) => setDetails({ ...details, kitType: e.target.value })}
                        className="w-full h-10 border-2 border-foreground bg-background px-2 text-xs font-mono rounded-none"
                      >
                        {KIT_TYPES.map((kt) => (
                          <option key={kt} value={kt}>{kt}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        Collection
                      </label>
                      <Input
                        value={details.collection}
                        onChange={(e) => setDetails({ ...details, collection: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        MSRP (NPR)
                      </label>
                      <Input
                        type="number"
                        min={1}
                        required
                        value={details.msrpNpr}
                        onChange={(e) => setDetails({ ...details, msrpNpr: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        Base 10+ (NPR)
                      </label>
                      <Input
                        type="number"
                        min={1}
                        required
                        value={details.baseWholesaleNpr}
                        onChange={(e) =>
                          setDetails({ ...details, baseWholesaleNpr: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">MOQ</label>
                      <Input
                        type="number"
                        min={1}
                        required
                        value={details.moq}
                        onChange={(e) => setDetails({ ...details, moq: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block font-display text-[11px] uppercase mb-1">
                        Lead Days
                      </label>
                      <Input
                        type="number"
                        min={1}
                        required
                        value={details.leadTimeDays}
                        onChange={(e) => setDetails({ ...details, leadTimeDays: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-display text-[11px] uppercase mb-1">
                      Description *
                    </label>
                    <Textarea
                      rows={3}
                      required
                      value={details.description}
                      onChange={(e) => setDetails({ ...details, description: e.target.value })}
                    />
                  </div>

                  <div className="flex flex-wrap gap-6 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-bold uppercase cursor-pointer">
                      <input
                        type="checkbox"
                        checked={details.isActive}
                        onChange={(e) => setDetails({ ...details, isActive: e.target.checked })}
                      />
                      Active in Storefront
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs font-bold uppercase cursor-pointer">
                      <input
                        type="checkbox"
                        checked={details.isFeatured}
                        onChange={(e) => setDetails({ ...details, isFeatured: e.target.checked })}
                      />
                      Featured Drop
                    </label>
                  </div>
                </div>
              )}

              {tab === 'tiers' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-muted border-2 border-foreground p-3">
                    <p className="text-[11px] text-muted-foreground">
                      Base 10+ rate: <strong>NPR {details.baseWholesaleNpr}</strong>
                    </p>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={recalcTiersFromBase}
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Recalc from Base Price
                    </Button>
                  </div>

                  <div className="border-2 border-foreground divide-y-2 divide-foreground/15">
                    {tiers.map((tier, idx) => (
                      <div
                        key={tier.id}
                        className="p-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-display font-bold text-sm uppercase">{tier.label}</p>
                          <p className="text-[11px] text-muted-foreground">
                            {tier.minQty}
                            {tier.maxQty ? `–${tier.maxQty}` : '+'} pcs / style
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold">NPR</span>
                          <Input
                            type="number"
                            min={1}
                            required
                            className="w-28 h-9 text-right tabular-nums"
                            value={tier.unitPriceNpr}
                            onChange={(e) =>
                              setTiers((prev) =>
                                prev.map((t, i) =>
                                  i === idx ? { ...t, unitPriceNpr: e.target.value } : t
                                )
                              )
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'stock' && (
                <div className="border-2 border-foreground overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-muted border-b-2 border-foreground font-display uppercase tracking-[0.12em]">
                        <th className="p-2.5">Size</th>
                        <th className="p-2.5">SKU</th>
                        <th className="p-2.5 text-right">Stock Qty</th>
                        <th className="p-2.5 text-right">Reorder At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-foreground/15">
                      {variants.map((variant, idx) => (
                        <tr key={variant.id}>
                          <td className="p-2.5 font-display font-bold text-sm">{variant.size}</td>
                          <td className="p-2.5 text-muted-foreground tabular-nums">
                            {variant.sku}
                          </td>
                          <td className="p-2.5 text-right">
                            <Input
                              type="number"
                              min={0}
                              required
                              className="w-24 h-9 text-right tabular-nums ml-auto"
                              value={variant.stockQty}
                              onChange={(e) =>
                                setVariants((prev) =>
                                  prev.map((v, i) =>
                                    i === idx ? { ...v, stockQty: e.target.value } : v
                                  )
                                )
                              }
                            />
                          </td>
                          <td className="p-2.5 text-right">
                            <Input
                              type="number"
                              min={0}
                              required
                              className="w-24 h-9 text-right tabular-nums ml-auto"
                              value={variant.reorderLevel}
                              onChange={(e) =>
                                setVariants((prev) =>
                                  prev.map((v, i) =>
                                    i === idx ? { ...v, reorderLevel: e.target.value } : v
                                  )
                                )
                              }
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {notice && (
                <p className="border-2 border-foreground bg-accent p-2.5 text-xs font-bold">
                  {notice}
                </p>
              )}
              {error && (
                <p className="border-2 border-foreground bg-danger text-white p-2.5 text-xs font-bold">
                  {error}
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="border-t-2 border-foreground bg-muted px-4 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <Button
                type="button"
                size="sm"
                variant="danger"
                disabled={busy}
                onClick={handleDelete}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete / Archive
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={busy}
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" variant="primary" disabled={busy}>
                  <Save className="w-3.5 h-3.5" />
                  {busy ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
