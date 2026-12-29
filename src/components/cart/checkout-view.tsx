'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { PaymentStepper } from '@/components/cart/payment-stepper';
import { EmailReceiptPreview } from '@/components/cart/email-receipt-preview';
import { useCart } from '@/components/cart/cart-context';
import { PAYMENT_METHODS } from '@/config/commerce';
import { calculateCartPricing } from '@/domain/pricing';
import type { PaymentMethod, Product } from '@/domain/types';
import { formatCurrency } from '@/lib/format';

export function CheckoutView({
  products,
  initialMode,
  khaltiLive = false,
  buyerEmail = 'buyer@retrokit-b2b.example',
  companyName = 'Wholesale Partner',
}: {
  products: Product[];
  initialMode: 'order' | 'quote';
  khaltiLive?: boolean;
  buyerEmail?: string;
  companyName?: string;
}) {
  const router = useRouter();
  const { items, currency, clearCart } = useCart();
  const [mode, setMode] = useState<'order' | 'quote'>(initialMode);
  const [poNumber, setPoNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('KHALTI');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('Kathmandu');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    kind: 'order' | 'quote';
    docNumber: string;
    paymentMethod: string;
    paymentStatusLabel: string;
    subtotalNpr: number;
    shippingNpr: number;
    vatNpr: number;
    totalNpr: number;
    shippingCity: string;
    shippingAddress: string;
    timestampIso: string;
    id: string;
  } | null>(null);

  const catalogById = new Map(products.map((p) => [p.id, p]));
  const pricing = calculateCartPricing(items, catalogById);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const endpoint = mode === 'order' ? '/api/orders' : '/api/quotes';
      const payload =
        mode === 'order'
          ? {
              items,
              poNumber: poNumber || undefined,
              paymentMethod,
              shippingAddress,
              shippingCity,
              notes: notes || undefined,
            }
          : {
              items,
              poReference: poNumber || undefined,
              buyerNotes: notes || undefined,
            };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = (await res.json()) as {
        ok: boolean;
        data?: { id: string; orderNumber?: string; quoteNumber?: string; totalNpr: number };
        error?: { message: string };
      };

      if (!res.ok || !body.ok || !body.data) {
        setErrorMessage(body.error?.message ?? 'Submission failed. Please check your inputs.');
        return;
      }

      // If buyer selected Khalti, initiate server-side Khalti ePayment v2 session & redirect
      if (mode === 'order' && paymentMethod === 'KHALTI') {
        const payRes = await fetch('/api/payments/khalti/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: body.data.id }),
        });
        const payBody = (await payRes.json()) as {
          ok: boolean;
          data?: { paymentUrl: string };
          error?: { message: string };
        };
        if (!payRes.ok || !payBody.ok || !payBody.data?.paymentUrl) {
          setErrorMessage(
            payBody.error?.message ??
              'Order created, but failed to start Khalti checkout. Pay from your Order History.'
          );
          return;
        }
        clearCart();
        window.location.href = payBody.data.paymentUrl;
        return;
      }

      clearCart();
      setConfirmation({
        kind: mode,
        id: body.data.id,
        docNumber: body.data.orderNumber ?? body.data.quoteNumber ?? body.data.id,
        paymentMethod: mode === 'quote' ? 'RFQ Quote Request' : paymentMethod.replace('_', ' '),
        paymentStatusLabel:
          mode === 'quote'
            ? 'SUBMITTED FOR QUOTE'
            : paymentMethod === 'COD'
              ? 'CONFIRMED — PAY ON DELIVERY'
              : 'PENDING SETTLEMENT',
        subtotalNpr: pricing.subtotalNpr,
        shippingNpr: pricing.shippingNpr,
        vatNpr: pricing.vatNpr,
        totalNpr: body.data.totalNpr,
        shippingCity: shippingCity || 'Kathmandu',
        shippingAddress: shippingAddress || 'Warehouse / Store Address',
        timestampIso: new Date().toISOString(),
      });
    } catch {
      setErrorMessage('Network error submitting your request.');
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="space-y-6 max-w-2xl">
        <PaymentStepper currentStep={4} />

        <div className="border-2 border-foreground bg-accent p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-display font-bold text-2xl sm:text-3xl uppercase">
            <CheckCircle2 className="w-7 h-7 shrink-0" />
            {confirmation.kind === 'order' ? 'Order Confirmed' : 'RFQ Submitted'}
          </div>
          <span className="font-display font-bold text-lg tabular-nums">
            {confirmation.docNumber}
          </span>
        </div>

        <EmailReceiptPreview
          toEmail={buyerEmail}
          companyName={companyName}
          orderNumber={confirmation.docNumber}
          paymentMethod={confirmation.paymentMethod}
          paymentRef={confirmation.id}
          paymentStatusLabel={confirmation.paymentStatusLabel}
          subtotalNpr={confirmation.subtotalNpr}
          shippingNpr={confirmation.shippingNpr}
          vatNpr={confirmation.vatNpr}
          totalNpr={confirmation.totalNpr}
          shippingCity={confirmation.shippingCity}
          shippingAddress={confirmation.shippingAddress}
          timestampIso={confirmation.timestampIso}
        />

        <div className="flex flex-wrap gap-3 no-print">
          {confirmation.kind === 'order' ? (
            <Link href={`/account/orders/${confirmation.id}`}>
              <Button variant="primary">Open Full VAT Invoice</Button>
            </Link>
          ) : (
            <Link href="/account/quotes">
              <Button variant="primary">Track Quote Status</Button>
            </Link>
          )}
          <Button variant="secondary" onClick={() => router.push('/shop')}>
            Continue Ordering
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border-2 border-foreground p-10 text-center space-y-4">
        <p className="font-display font-bold text-2xl uppercase">No Items To Checkout</p>
        <Link href="/shop" className="inline-block">
          <Button variant="primary">
            Return to Catalog
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PaymentStepper currentStep={submitting ? 3 : 2} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
        {/* Dual Mode Switch */}
        <div className="grid grid-cols-2 border-2 border-foreground">
          <button
            type="button"
            onClick={() => setMode('order')}
            className={`py-3 font-display font-bold text-xs uppercase tracking-[0.15em] ${
              mode === 'order' ? 'bg-accent text-accent-foreground' : 'bg-background'
            }`}
          >
            Instant PO Order
          </button>
          <button
            type="button"
            onClick={() => setMode('quote')}
            className={`py-3 border-l-2 border-foreground font-display font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-1.5 ${
              mode === 'quote' ? 'bg-accent text-accent-foreground' : 'bg-background'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Request Quote (RFQ)
          </button>
        </div>

        <div className="border-2 border-foreground p-6 space-y-4">
          <h2 className="font-display font-bold text-xl uppercase">
            {mode === 'order' ? 'Fulfillment & Payment Details' : 'Quote Request Details'}
          </h2>

          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              Buyer PO Number / Reference (Optional)
            </label>
            <Input
              value={poNumber}
              onChange={(e) => setPoNumber(e.target.value)}
              placeholder="e.g. PO-2026-041"
            />
          </div>

          {mode === 'order' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
                    City *
                  </label>
                  <Input
                    required
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    placeholder="Kathmandu"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
                    Delivery Address *
                  </label>
                  <Input
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Street, Ward, Warehouse / Shop"
                  />
                </div>
              </div>

              <div>
                <p className="font-display text-xs uppercase tracking-[0.14em] mb-2">
                  Payment Method
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((pm) => (
                    <label
                      key={pm.value}
                      className={`border-2 border-foreground p-3 cursor-pointer flex items-start gap-2 ${
                        paymentMethod === pm.value ? 'bg-accent' : 'bg-background'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.value}
                        checked={paymentMethod === pm.value}
                        onChange={() => setPaymentMethod(pm.value)}
                        className="mt-1"
                      />
                      <div>
                        <p className="font-display font-bold text-xs uppercase flex flex-wrap items-center gap-1.5">
                          <span>{pm.label}</span>
                          {pm.value === 'KHALTI' && (
                            <span className="border border-foreground px-1.5 py-0.5 text-[9px] bg-background">
                              {khaltiLive ? 'LIVE GATEWAY' : 'SANDBOX MODE'}
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-muted-foreground">{pm.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block font-display text-xs uppercase tracking-[0.14em] mb-1">
              {mode === 'order' ? 'Dispatch Notes' : 'Target Pricing / Customization Notes'}
            </label>
            <Textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                mode === 'order'
                  ? 'Packaging instructions, delivery window, barcode stickers...'
                  : 'Mention target deadline, custom name/number printing, or container volume...'
              }
            />
          </div>

          {errorMessage && (
            <p className="border-2 border-foreground bg-danger text-white p-3 text-xs font-bold">
              {errorMessage}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={submitting || (mode === 'order' && !pricing.isOrderable)}
          >
            {submitting
              ? 'Processing...'
              : mode === 'order'
                ? `Submit Wholesale Order (${formatCurrency(pricing.totalNpr, currency)})`
                : 'Submit Formal RFQ'}
          </Button>
        </div>
      </form>

      <aside className="border-2 border-foreground bg-muted p-6 space-y-3">
        <h3 className="font-display font-bold text-lg uppercase border-b-2 border-foreground pb-2">
          Server-Verified Summary
        </h3>
        <div className="space-y-2 text-xs max-h-60 overflow-y-auto pr-1">
          {pricing.lines.map((line) => (
            <div key={line.variantId} className="flex justify-between gap-2">
              <span>
                {line.sku} × {line.quantity}
              </span>
              <span className="font-bold tabular-nums">
                {formatCurrency(line.lineTotalNpr, currency)}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-foreground pt-3 space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatCurrency(pricing.subtotalNpr, currency)}</span>
          </div>
          <div className="flex justify-between">
            <span>Freight</span>
            <span className="tabular-nums">
              {pricing.shippingNpr === 0 ? 'FREE' : formatCurrency(pricing.shippingNpr, currency)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>VAT (13%)</span>
            <span className="tabular-nums">{formatCurrency(pricing.vatNpr, currency)}</span>
          </div>
          <div className="flex justify-between font-display font-bold text-lg pt-2 border-t border-foreground">
            <span>TOTAL</span>
            <span className="tabular-nums">{formatCurrency(pricing.totalNpr, currency)}</span>
          </div>
        </div>
      </aside>
      </div>
    </div>
  );
}
