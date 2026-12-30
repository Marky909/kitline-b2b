import Link from 'next/link';
import { Lock, ArrowRight } from 'lucide-react';
import { AdminCompanyActions } from '@/components/admin/company-actions';
import { AdminAddProductForm } from '@/components/admin/add-product-form';
import { ProductEditorModal } from '@/components/admin/product-editor-modal';
import { ProductImageEditor } from '@/components/admin/product-image-editor';
import { ProductDeleteButton } from '@/components/admin/product-delete-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getEnv } from '@/config/env';
import type { PriceTier, Product, ProductVariant } from '@/domain/types';
import { getSessionActor } from '@/lib/auth/session';
import { formatCurrency } from '@/lib/format';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getRepositories } from '@/repositories';

async function loadAllProductsForAdmin(): Promise<Product[]> {
  const env = getEnv();
  if (env.DATA_ADAPTER !== 'supabase') {
    const repos = getRepositories();
    return repos.catalog.listProducts();
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('products')
    .select('*, product_variants(*), price_tiers(*)')
    .order('is_active', { ascending: false })
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to load admin catalog: ${error.message}`);
  }

  return ((data ?? []) as Array<Record<string, unknown>>).map((row) => {
    const variants: ProductVariant[] = ((row.product_variants as Array<Record<string, unknown>>) ?? []).map((v) => ({
      id: v.id as string,
      productId: v.product_id as string,
      sku: v.sku as string,
      size: v.size as string,
      colorway: v.colorway as string,
      stockQty: Number(v.stock_qty),
      reorderLevel: Number(v.reorder_level),
      weightGrams: Number(v.weight_grams),
    }));

    const priceTiers: PriceTier[] = ((row.price_tiers as Array<Record<string, unknown>>) ?? [])
      .map((t) => ({
        id: t.id as string,
        label: t.label as string,
        minQty: Number(t.min_qty),
        maxQty: t.max_qty === null ? null : Number(t.max_qty),
        unitPriceNpr: Number(t.unit_price_npr),
      }))
      .sort((a, b) => a.minQty - b.minQty);

    const title = row.title as string;
    const monogram = title
      .split(' ')
      .slice(0, 2)
      .map((w) => w[0] ?? '')
      .join('')
      .toUpperCase();

    return {
      id: row.id as string,
      slug: row.slug as string,
      title,
      subtitle: row.subtitle as string,
      description: row.description as string,
      category: row.category as string,
      collection: row.collection as string,
      era: row.era as string,
      kitType: row.kit_type as string,
      fabricSpec: row.fabric_spec as string,
      msrpNpr: Number(row.msrp_npr),
      baseWholesaleNpr: Number(row.base_wholesale_npr),
      moq: Number(row.moq),
      leadTimeDays: Number(row.lead_time_days),
      badges: (row.badges as string[]) ?? [],
      accentColor: '#0A0A0A',
      monogram: monogram || 'KIT',
      imageUrl: (row.image_url as string | null) ?? null,
      isFeatured: Boolean(row.is_featured),
      isActive: Boolean(row.is_active),
      variants,
      priceTiers,
    };
  });
}

export default async function AdminConsolePage() {
  const actor = await getSessionActor();

  if (!actor || actor.role !== 'admin') {
    return (
      <div className="brutal-container py-16 max-w-xl">
        <div className="border-2 border-foreground bg-muted p-8 space-y-5">
          <div className="flex items-center gap-2 font-display font-bold text-3xl uppercase">
            <Lock className="w-7 h-7 shrink-0" />
            Admin Access Required
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {actor
              ? 'Your wholesale buyer account does not have permission to add, edit, or delete catalog products or manage partner accounts.'
              : 'Sign in with an administrator account to access catalog management and wholesale partner approvals.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {!actor ? (
              <Link href="/login">
                <Button variant="primary" size="md">
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Link href="/account">
                <Button variant="primary" size="md">
                  Go to Buyer Portal
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
            <Link href="/shop">
              <Button variant="secondary" size="md">
                Browse Catalog
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const repos = getRepositories();
  const [products, companies, orders, quotes] = await Promise.all([
    loadAllProductsForAdmin(),
    repos.companies.listCompanies(),
    repos.orders.listOrders(),
    repos.quotes.listQuotes(),
  ]);

  const visibleCompanies = companies.filter((c) => c.status !== 'suspended');
  const pendingCompanies = visibleCompanies.filter((c) => c.status === 'pending');
  const activeProducts = products.filter((p) => p.isActive);
  const lowStockVariants = activeProducts.flatMap((product) =>
    product.variants
      .filter((v) => v.stockQty <= v.reorderLevel)
      .map((v) => ({ ...v, productTitle: product.title }))
  );
  const grossOrderValue = orders.reduce((sum, o) => sum + o.totalNpr, 0);

  return (
    <div className="brutal-container py-10 space-y-10">
      <div className="border-b-2 border-foreground pb-4 flex flex-wrap justify-between items-end gap-4">
        <div>
          <p className="text-[11px] uppercase text-muted-foreground">Operations / Admin</p>
          <h1 className="font-display font-bold uppercase text-4xl md:text-5xl">
            Admin Console
          </h1>
        </div>
        <Badge variant="accent">{repos.adapter.toUpperCase()} MODE</Badge>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-foreground divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-foreground">
        <div className="p-5">
          <p className="text-xs uppercase text-muted-foreground">Gross Order Value</p>
          <p className="font-display font-bold text-3xl tabular-nums mt-1">
            {formatCurrency(grossOrderValue)}
          </p>
        </div>
        <div className="p-5 bg-accent">
          <p className="text-xs uppercase">Pending Approvals</p>
          <p className="font-display font-bold text-3xl tabular-nums mt-1">
            {pendingCompanies.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs uppercase text-muted-foreground">Open RFQs</p>
          <p className="font-display font-bold text-3xl tabular-nums mt-1">{quotes.length}</p>
        </div>
        <div className="p-5 bg-muted">
          <p className="text-xs uppercase text-muted-foreground">Low Stock SKUs</p>
          <p className="font-display font-bold text-3xl tabular-nums mt-1">
            {lowStockVariants.length}
          </p>
        </div>
      </div>

      {/* Wholesale Company Approval Queue (suspended accounts hidden automatically) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-display font-bold text-2xl uppercase">
            Wholesale Partner Accounts ({visibleCompanies.length})
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Suspended accounts are hidden from this active list.
          </p>
        </div>
        {visibleCompanies.length === 0 ? (
          <p className="text-xs border-2 border-foreground p-4">
            No active or pending wholesale partner accounts.
          </p>
        ) : (
          <div className="border-2 border-foreground overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-foreground text-background font-display uppercase tracking-[0.14em]">
                  <th className="p-3">Company</th>
                  <th className="p-3">Tax / PAN ID</th>
                  <th className="p-3">City</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-foreground/15">
                {visibleCompanies.map((company) => (
                  <tr key={company.id}>
                    <td className="p-3">
                      <p className="font-bold">{company.legalName}</p>
                      <p className="text-muted-foreground">{company.email}</p>
                    </td>
                    <td className="p-3 tabular-nums">{company.taxId}</td>
                    <td className="p-3">{company.city}</td>
                    <td className="p-3">
                      <Badge variant={company.status === 'approved' ? 'success' : 'accent'}>
                        {company.status}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <AdminCompanyActions
                        companyId={company.id}
                        companyName={company.legalName}
                        currentStatus={company.status}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Dynamic Catalog Manager */}
      <AdminAddProductForm />

      {/* Full Catalog CRUD Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-bold text-2xl uppercase">
            Wholesale Catalog ({activeProducts.length} Active / {products.length} Total)
          </h2>
          <Badge variant="outline">
            {products.reduce((sum, p) => sum + p.variants.length, 0)} SKUs Total
          </Badge>
        </div>
        <div className="border-2 border-foreground overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-muted border-b-2 border-foreground font-display uppercase tracking-[0.14em]">
                <th className="p-3">Jersey</th>
                <th className="p-3">League / Era</th>
                <th className="p-3 text-right">Base 10+</th>
                <th className="p-3 text-right">Stock</th>
                <th className="p-3 text-right">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-foreground/15">
              {products.map((p) => {
                const totalStock = p.variants.reduce((sum, v) => sum + v.stockQty, 0);
                return (
                  <tr key={p.id} className={p.isActive ? '' : 'bg-muted/60 opacity-80'}>
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        {p.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.imageUrl}
                            alt={p.title}
                            className="w-10 h-12 object-cover border-2 border-foreground shrink-0 bg-muted"
                          />
                        ) : (
                          <div className="w-10 h-12 border-2 border-foreground bg-foreground text-background flex items-center justify-center font-display font-bold text-[9px] shrink-0">
                            {p.monogram}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-bold">{p.title}</p>
                          <p className="text-[11px] text-muted-foreground">
                            {p.collection} • {p.kitType}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      {p.category} • {p.era}
                    </td>
                    <td className="p-3 text-right font-bold tabular-nums whitespace-nowrap">
                      {formatCurrency(p.baseWholesaleNpr)}
                    </td>
                    <td className="p-3 text-right font-bold tabular-nums whitespace-nowrap">
                      {totalStock} pcs
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Badge variant={p.isActive ? 'success' : 'danger'}>
                          {p.isActive ? 'ACTIVE' : 'HIDDEN'}
                        </Badge>
                        <Badge variant="outline">
                          {p.imageUrl ? 'PHOTO' : 'POSTER'}
                        </Badge>
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        <ProductEditorModal product={p} />
                        <ProductImageEditor
                          productId={p.id}
                          productTitle={p.title}
                          currentImageUrl={p.imageUrl ?? null}
                        />
                        <ProductDeleteButton productId={p.id} productTitle={p.title} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Low Stock Alert Table */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl uppercase">Low Stock SKU Alerts</h2>
        {lowStockVariants.length === 0 ? (
          <p className="text-xs border-2 border-foreground p-4">All SKUs are above reorder level.</p>
        ) : (
          <div className="border-2 border-foreground overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-muted border-b-2 border-foreground font-display uppercase tracking-[0.14em]">
                  <th className="p-3">SKU</th>
                  <th className="p-3">Product</th>
                  <th className="p-3">Size</th>
                  <th className="p-3 text-right">Stock</th>
                  <th className="p-3 text-right">Reorder At</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-foreground/15">
                {lowStockVariants.map((v) => (
                  <tr key={v.id}>
                    <td className="p-3 font-bold tabular-nums">{v.sku}</td>
                    <td className="p-3">{v.productTitle}</td>
                    <td className="p-3">{v.size}</td>
                    <td className="p-3 text-right text-danger font-bold tabular-nums">
                      {v.stockQty}
                    </td>
                    <td className="p-3 text-right tabular-nums">{v.reorderLevel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
