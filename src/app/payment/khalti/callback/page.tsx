import Link from 'next/link';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { lookupKhaltiPayment } from '@/lib/payments/khalti';
import { formatCurrency } from '@/lib/format';
import { getRepositories } from '@/repositories';

export default async function KhaltiCallbackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const pidx = typeof sp.pidx === 'string' ? sp.pidx : '';
  const orderId = typeof sp.purchase_order_id === 'string' ? sp.purchase_order_id : '';

  const repos = getRepositories();
  const order = orderId ? await repos.orders.getOrderById(orderId) : null;

  if (!order || !pidx) {
    return (
      <div className="brutal-container py-14 max-w-xl">
        <div className="border-2 border-foreground p-8 space-y-4">
          <div className="flex items-center gap-2 font-display font-bold text-2xl uppercase text-danger">
            <AlertTriangle className="w-6 h-6" />
            Invalid Payment Callback
          </div>
          <p className="text-xs text-muted-foreground">
            Missing Khalti payment reference (`pidx`) or order ID. Please return to your portal
            to review pending orders.
          </p>
          <Link href="/account/orders">
            <Button variant="primary">View Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  const lookup = await lookupKhaltiPayment(pidx, order.totalNpr);
  const expectedPaisa = Math.round(order.totalNpr * 100);
  const verified = lookup.status === 'Completed' && lookup.totalAmountPaisa === expectedPaisa;

  await repos.orders.recordKhaltiPayment(order.id, lookup.pidx, verified);

  return (
    <div className="brutal-container py-14 max-w-xl">
      <div
        className={`border-2 border-foreground p-8 space-y-4 ${
          verified ? 'bg-accent' : 'bg-muted'
        }`}
      >
        <Badge variant="dark">
          {lookup.mode === 'sandbox_simulation' ? 'KHALTI SANDBOX SIMULATION' : 'KHALTI VERIFIED'}
        </Badge>
        <div className="flex items-center gap-2 font-display font-bold text-3xl uppercase">
          {verified ? (
            <CheckCircle2 className="w-8 h-8" />
          ) : (
            <AlertTriangle className="w-8 h-8 text-danger" />
          )}
          {verified ? 'Payment Confirmed' : `Payment ${lookup.status}`}
        </div>
        <div className="border-2 border-foreground bg-background p-4 text-xs space-y-1">
          <p>
            Order: <strong className="tabular-nums">{order.orderNumber}</strong>
          </p>
          <p>
            Amount: <strong className="tabular-nums">{formatCurrency(order.totalNpr)}</strong>
          </p>
          <p>
            Khalti PIDX: <strong className="tabular-nums break-all">{lookup.pidx}</strong>
          </p>
          {lookup.transactionId && (
            <p>
              Transaction ID: <strong className="tabular-nums">{lookup.transactionId}</strong>
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href={`/account/orders/${order.id}`}>
            <Button variant="primary">Open VAT Invoice</Button>
          </Link>
          <Link href="/shop">
            <Button variant="secondary">Continue Ordering</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
