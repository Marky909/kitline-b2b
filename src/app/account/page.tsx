import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SignOutButton } from '@/components/auth/sign-out-button';
import { formatCurrency } from '@/lib/format';
import { getRepositories } from '@/repositories';

export default async function AccountDashboardPage() {
  const repos = getRepositories();
  const [companies, orders, quotes] = await Promise.all([
    repos.companies.listCompanies(),
    repos.orders.listOrders(),
    repos.quotes.listQuotes(),
  ]);

  const activeCompany = companies.find((c) => c.status === 'approved') ?? companies[0];

  return (
    <div className="brutal-container py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-foreground pb-4">
        <div>
          <p className="text-[11px] uppercase text-muted-foreground">Home / Buyer Portal</p>
          <h1 className="font-display font-bold uppercase text-4xl md:text-5xl">
            {activeCompany?.legalName ?? 'Buyer Portal'}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {activeCompany && (
            <Badge variant={activeCompany.status === 'approved' ? 'accent' : 'outline'}>
              {activeCompany.status.toUpperCase()} • {activeCompany.taxId}
            </Badge>
          )}
          <SignOutButton />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-2 border-foreground divide-y-2 md:divide-y-0 md:divide-x-2 divide-foreground">
        <div className="p-6">
          <p className="text-xs uppercase text-muted-foreground">Total Orders</p>
          <p className="font-display font-bold text-4xl tabular-nums mt-1">{orders.length}</p>
        </div>
        <div className="p-6 bg-muted">
          <p className="text-xs uppercase text-muted-foreground">Active Quotes (RFQ)</p>
          <p className="font-display font-bold text-4xl tabular-nums mt-1">{quotes.length}</p>
        </div>
        <div className="p-6">
          <p className="text-xs uppercase text-muted-foreground">Total Order Value</p>
          <p className="font-display font-bold text-4xl tabular-nums mt-1">
            {formatCurrency(orders.reduce((sum, o) => sum + o.totalNpr, 0))}
          </p>
          <p className="text-[11px] text-muted-foreground mt-1">
            Payments: Khalti • COD • Bank Transfer
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border-2 border-foreground p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-2xl uppercase">Recent Orders</h2>
            <Link href="/account/orders" className="text-xs font-bold underline">
              View All
            </Link>
          </div>
          {orders.slice(0, 3).map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="block border-2 border-foreground p-3 hover:bg-accent transition-colors"
            >
              <div className="flex justify-between text-xs font-bold">
                <span>{order.orderNumber}</span>
                <span className="tabular-nums">{formatCurrency(order.totalNpr)}</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1 uppercase">
                {order.status.replace('_', ' ')} • {order.paymentMethod.replace('_', ' ')}
              </p>
            </Link>
          ))}
        </div>

        <div className="border-2 border-foreground p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-2xl uppercase">Recent RFQ Quotes</h2>
            <Link href="/account/quotes" className="text-xs font-bold underline">
              View All
            </Link>
          </div>
          {quotes.slice(0, 3).map((quote) => (
            <div key={quote.id} className="border-2 border-foreground p-3">
              <div className="flex justify-between text-xs font-bold">
                <span>{quote.quoteNumber}</span>
                <Badge variant={quote.status === 'quoted' ? 'accent' : 'outline'}>
                  {quote.status}
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground mt-1 tabular-nums">
                Est. Total: {formatCurrency(quote.totalNpr)}
              </p>
            </div>
          ))}
          <Link href="/shop" className="block pt-2">
            <Button variant="primary" size="md" className="w-full">
              Start New Bulk Order
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
