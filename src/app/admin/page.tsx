import { AdminCompanyActions } from '@/components/admin/company-actions';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/format';
import { getRepositories } from '@/repositories';

export default async function AdminConsolePage() {
  const repos = getRepositories();
  const [products, companies, orders, quotes] = await Promise.all([
    repos.catalog.listProducts(),
    repos.companies.listCompanies(),
    repos.orders.listOrders(),
    repos.quotes.listQuotes(),
  ]);

  const pendingCompanies = companies.filter((c) => c.status === 'pending');
  const lowStockVariants = products.flatMap((product) =>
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

      {/* Wholesale Company Approval Queue */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl uppercase">
          Wholesale Partner Accounts
        </h2>
        <div className="border-2 border-foreground overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-foreground text-background font-display uppercase tracking-[0.14em]">
                <th className="p-3">Company</th>
                <th className="p-3">Tax / PAN ID</th>
                <th className="p-3">City</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Credit Limit</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-foreground/15">
              {companies.map((company) => (
                <tr key={company.id}>
                  <td className="p-3">
                    <p className="font-bold">{company.legalName}</p>
                    <p className="text-muted-foreground">{company.email}</p>
                  </td>
                  <td className="p-3 tabular-nums">{company.taxId}</td>
                  <td className="p-3">{company.city}</td>
                  <td className="p-3">
                    <Badge
                      variant={
                        company.status === 'approved'
                          ? 'success'
                          : company.status === 'suspended'
                            ? 'danger'
                            : 'accent'
                      }
                    >
                      {company.status}
                    </Badge>
                  </td>
                  <td className="p-3 text-right tabular-nums">
                    {formatCurrency(company.creditLimitNpr)}
                  </td>
                  <td className="p-3">
                    <AdminCompanyActions
                      companyId={company.id}
                      currentStatus={company.status}
                    />
                  </td>
                </tr>
              ))}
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
