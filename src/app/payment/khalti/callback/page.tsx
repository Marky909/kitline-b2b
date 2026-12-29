import Link from 'next/link';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PaymentStepper } from '@/components/cart/payment-stepper';
import { EmailReceiptPreview } from '@/components/cart/email-receipt-preview';
import { lookupKhaltiPayment } from '@/lib/payments/khalti';
import { getRepositories } from '@/repositories';

export default async function KhaltiCallbackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const pidx = typeof sp.pidx === 'string' ? sp.pidx : '';
  const orderId = typeof sp.purchase_order_id === 'string' ? sp.purchase_order_id : '';
  const incomingStatus = typeof sp.status === 'string' ? sp.status : '';

  const repos = getRepositories();
  const order = orderId ? await repos.orders.getOrderById(orderId) : null;

  if (!order || !pidx) {
    return (
      <div className="brutal-container py-12 max-w-xl space-y-6">
        <PaymentStepper currentStep={3} />
        <div className="border-2 border-foreground p-8 space-y-4">
          <div className="flex items-center gap-2 font-display font-bold text-2xl uppercase text-danger">
            <AlertTriangle className="w-6 h-6" />
            Invalid Payment Callback
          </div>
          <p className="text-xs text-muted-foreground">
            Missing Khalti payment reference (`pidx`) or order ID.
          </p>
          <Link href="/account/orders">
            <Button variant="primary">View Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  const company = await repos.companies.getCompanyById(order.companyId);
  const canceled = incomingStatus === 'User canceled';

  const lookup = canceled
    ? {
        mode: 'sandbox_simulation' as const,
        pidx,
        status: 'User canceled' as const,
        totalAmountPaisa: 0,
        transactionId: null,
      }
    : await lookupKhaltiPayment(pidx, order.totalNpr);

  const expectedPaisa = Math.round(order.totalNpr * 100);
  const verified = lookup.status === 'Completed' && lookup.totalAmountPaisa === expectedPaisa;

  await repos.orders.recordKhaltiPayment(order.id, lookup.pidx, verified);

  return (
    <div className="brutal-container py-8 sm:py-12 max-w-2xl space-y-6">
      <PaymentStepper currentStep={verified ? 4 : 3} />

      <div
        className={`border-2 border-foreground p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3 ${
          verified ? 'bg-accent' : 'bg-muted'
        }`}
      >
        <div className="flex items-center gap-2.5 font-display font-bold text-2xl sm:text-3xl uppercase">
          {verified ? (
            <CheckCircle2 className="w-7 h-7 shrink-0" />
          ) : (
            <AlertTriangle className="w-7 h-7 text-danger shrink-0" />
          )}
          <span>{verified ? 'Payment Confirmed' : `Payment ${lookup.status}`}</span>
        </div>
        <Badge variant="dark">
          {lookup.mode === 'sandbox_simulation' ? 'KHALTI SANDBOX' : 'KHALTI VERIFIED'}
        </Badge>
      </div>

      {/* Pseudo Automated Confirmation Email */}
      <EmailReceiptPreview
        toEmail={company?.email ?? 'buyer@retrokit-b2b.example'}
        companyName={order.companyName}
        orderNumber={order.orderNumber}
        paymentMethod="Khalti ePayment v2"
        paymentRef={lookup.transactionId ?? lookup.pidx}
        paymentStatusLabel={verified ? 'PAID — VERIFIED' : lookup.status.toUpperCase()}
        subtotalNpr={order.subtotalNpr}
        shippingNpr={order.shippingNpr}
        vatNpr={order.vatNpr}
        totalNpr={order.totalNpr}
        shippingCity={order.shippingCity}
        shippingAddress={order.shippingAddress}
        timestampIso={new Date().toISOString()}
      />

      <div className="flex flex-wrap gap-3 no-print">
        <Link href={`/account/orders/${order.id}`}>
          <Button variant="primary">Open Full VAT Invoice</Button>
        </Link>
        <Link href="/shop">
          <Button variant="secondary">Continue Ordering</Button>
        </Link>
      </div>
    </div>
  );
}
