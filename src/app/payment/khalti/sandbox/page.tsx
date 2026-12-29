import Link from 'next/link';
import { PaymentStepper } from '@/components/cart/payment-stepper';
import { KhaltiSandboxForm } from '@/components/cart/khalti-sandbox-form';
import { Button } from '@/components/ui/button';
import { getRepositories } from '@/repositories';

export default async function KhaltiSandboxPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const pidx = typeof sp.pidx === 'string' ? sp.pidx : '';
  const orderId = typeof sp.orderId === 'string' ? sp.orderId : '';

  const repos = getRepositories();
  const order = orderId ? await repos.orders.getOrderById(orderId) : null;

  if (!order || !pidx) {
    return (
      <div className="brutal-container py-12 max-w-xl space-y-4">
        <PaymentStepper currentStep={3} />
        <div className="border-2 border-foreground p-8 text-center space-y-3">
          <p className="font-display font-bold text-2xl uppercase">Session Missing</p>
          <Link href="/cart">
            <Button variant="primary">Return to Cart</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="brutal-container py-8 sm:py-12 max-w-2xl space-y-6">
      <PaymentStepper currentStep={3} />
      <KhaltiSandboxForm
        pidx={pidx}
        orderId={order.id}
        orderNumber={order.orderNumber}
        amountNpr={order.totalNpr}
      />
    </div>
  );
}
