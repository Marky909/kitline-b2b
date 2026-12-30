'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';

export function AdminAddProductForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    category: 'Premier League',
    collection: 'Legends Vault',
    era: '2000s',
    kitType: 'Home',
    fabricSpec: '205gsm Breathable Jacquard',
    msrpNpr: '2200',
    baseWholesaleNpr: '1480',
    moq: '10',
    defaultStockPerSize: '200',
    imageUrl: '',
    description: '',
  });

  function updateTitle(nextTitle: string) {
    const autoSlug = nextTitle
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
    setForm((prev) => ({ ...prev, title: nextTitle, slug: autoSlug }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);

    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          category: form.category,
          collection: form.collection,
          era: form.era,
          kitType: form.kitType,
          fabricSpec: form.fabricSpec,
          msrpNpr: Number(form.msrpNpr),
          baseWholesaleNpr: Number(form.baseWholesaleNpr),
          moq: Number(form.moq),
          defaultStockPerSize: Number(form.defaultStockPerSize),
          imageUrl: form.imageUrl.trim(),
          description: form.description,
        }),
      });

      const body = (await res.json()) as {
        ok: boolean;
        error?: { message: string };
      };

      if (!res.ok || !body.ok) {
        setError(body.error?.message ?? 'Failed to add jersey.');
        return;
      }

      setMessage(`Added "${form.title}" with 6 bulk tiers & S–XXL stock!`);
      setForm((prev) => ({
        ...prev,
        title: '',
        slug: '',
        imageUrl: '',
        description: '',
      }));
      router.refresh();
    } catch {
      setError('Network error creating jersey.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="border-2 border-foreground bg-background">
      <div className="p-4 flex flex-wrap items-center justify-between gap-3 bg-muted border-b-2 border-foreground">
        <div>
          <h3 className="font-display font-bold text-lg uppercase">Dynamic Catalog Manager</h3>
          <p className="text-xs text-muted-foreground">
            Add new jerseys live — auto-creates 6 bulk tiers (10–1,000+ pcs) & S–XXL SKUs.
          </p>
        </div>
        <Button variant={open ? 'secondary' : 'accent'} size="sm" onClick={() => setOpen((v) => !v)}>
          <Plus className="w-4 h-4" />
          {open ? 'Hide Form' : 'Add New Jersey'}
        </Button>
      </div>

      {open && (
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-display text-xs uppercase tracking-[0.12em] mb-1">
                Jersey Title *
              </label>
              <Input
                required
                value={form.title}
                onChange={(e) => updateTitle(e.target.value)}
                placeholder="e.g. Chelsea 2004/05 Home Classic"
              />
            </div>
            <div>
              <label className="block font-display text-xs uppercase tracking-[0.12em] mb-1">
                URL Slug *
              </label>
              <Input
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="chelsea-2004-home-classic"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-display text-xs uppercase mb-1">League</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full h-10 border-2 border-foreground bg-background px-2 text-xs font-mono rounded-none"
              >
                {['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'International'].map(
                  (c) => (
                    <option key={c} value={c}>{c}</option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="block font-display text-xs uppercase mb-1">Era</label>
              <select
                value={form.era}
                onChange={(e) => setForm({ ...form, era: e.target.value })}
                className="w-full h-10 border-2 border-foreground bg-background px-2 text-xs font-mono rounded-none"
              >
                {['1980s', '1990s', '2000s', '2010s', '2020s'].map((era) => (
                  <option key={era} value={era}>{era}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-display text-xs uppercase mb-1">Kit Type</label>
              <select
                value={form.kitType}
                onChange={(e) => setForm({ ...form, kitType: e.target.value })}
                className="w-full h-10 border-2 border-foreground bg-background px-2 text-xs font-mono rounded-none"
              >
                {['Home', 'Away', 'Third', 'Special'].map((kt) => (
                  <option key={kt} value={kt}>{kt}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-display text-xs uppercase mb-1">Collection</label>
              <Input
                value={form.collection}
                onChange={(e) => setForm({ ...form, collection: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-display text-xs uppercase mb-1">MSRP (NPR)</label>
              <Input
                type="number"
                required
                value={form.msrpNpr}
                onChange={(e) => setForm({ ...form, msrpNpr: e.target.value })}
              />
            </div>
            <div>
              <label className="block font-display text-xs uppercase mb-1">Base 10+ (NPR)</label>
              <Input
                type="number"
                required
                value={form.baseWholesaleNpr}
                onChange={(e) => setForm({ ...form, baseWholesaleNpr: e.target.value })}
              />
            </div>
            <div>
              <label className="block font-display text-xs uppercase mb-1">MOQ</label>
              <Input
                type="number"
                required
                value={form.moq}
                onChange={(e) => setForm({ ...form, moq: e.target.value })}
              />
            </div>
            <div>
              <label className="block font-display text-xs uppercase mb-1">Stock / Size</label>
              <Input
                type="number"
                required
                value={form.defaultStockPerSize}
                onChange={(e) => setForm({ ...form, defaultStockPerSize: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block font-display text-xs uppercase mb-1">
              Image URL (Optional — leave blank for Poster)
            </label>
            <Input
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block font-display text-xs uppercase mb-1">Description *</label>
            <Textarea
              rows={2}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Fabric weight, collar style, stitching quality..."
            />
          </div>

          {error && (
            <p className="border-2 border-foreground bg-danger text-white p-3 text-xs font-bold">
              {error}
            </p>
          )}
          {message && (
            <p className="border-2 border-foreground bg-accent p-3 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {message}
            </p>
          )}

          <Button type="submit" variant="primary" size="md" disabled={busy}>
            {busy ? 'Publishing...' : 'Publish Jersey Live'}
          </Button>
        </form>
      )}
    </div>
  );
}
