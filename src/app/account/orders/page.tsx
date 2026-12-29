import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatShortDate } from '@/lib/format';
import { getRepositories } from '@/repositories';

export default async function AccountOrdersPage() {
  const repos = getRepositories();
  const orders = await repos.orders.listOrders();

  return (
    <div className="brutal-container py-10 space-y-6">
      <div className="border-b-2 border-foreground pb-4 flex flex-wrap justify-between items-end gap-4">
        <div>
          <p className="text-[11px] uppercase text-muted-foreground">Portal / Orders</p>
          <h1 className="font-display font-bold uppercase text-4xl">Order History & Invoices</h1>
        </div>
        <Link href="/account" className="text-xs font-bold underline">
          ← Back to Portal
        </Link>
      </div>

      <div className="border-2 border-foreground overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-foreground text-background font-display uppercase tracking-[0.14em]">
              <th className="p-3">Order #</th>
              <th className="p-3">PO Ref</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Payment</th>
              <th className="p-3 text-right">Total</th>
              <th className="p-3 text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-foreground/15">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="p-3 font-bold tabular-nums">{order.orderNumber}</td>
                <td className="p-3">{order.poNumber ?? '—'}</td>
                <td className="p-3 whitespace-nowrap">{formatShortDate(order.createdAt)}</td>
                <td className="p-3">
                  <Badge variant={order.status === 'confirmed' ? 'accent' : 'outline'}>
                    {order.status.replace('_', ' ')}
                  </Badge>
                </td>
                <td className="p-3">{order.paymentMethod.replace('_', ' ')}</td>
                <td className="p-3 text-right font-bold tabular-nums">
                  {formatCurrency(order.totalNpr)}
                </td>
                <td className="p-3 text-right">
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="inline-block border-2 border-foreground px-2.5 py-1 font-display font-bold uppercase text-[10px] tracking-[0.12em] hover:bg-accent"
                  >
                    Open Invoice
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
