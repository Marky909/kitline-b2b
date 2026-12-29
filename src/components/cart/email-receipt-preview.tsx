'use client';

import { useState } from 'react';
import { Mail, Copy, Check, Printer } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BRAND_CONFIG } from '@/config/brand';
import { formatCurrency } from '@/lib/format';

export interface EmailReceiptProps {
  toEmail: string;
  companyName: string;
  orderNumber: string;
  paymentMethod: string;
  paymentRef: string;
  paymentStatusLabel: string;
  subtotalNpr: number;
  shippingNpr: number;
  vatNpr: number;
  totalNpr: number;
  shippingCity: string;
  shippingAddress: string;
  timestampIso: string;
}

export function EmailReceiptPreview(props: EmailReceiptProps) {
  const [copied, setCopied] = useState(false);

  const plainEmail = [
    `From: ${BRAND_CONFIG.name} Orders <${BRAND_CONFIG.supportEmail}>`,
    `To: ${props.toEmail}`,
    `Subject: Order Confirmed — ${props.orderNumber} (${props.paymentStatusLabel})`,
    `Date: ${new Date(props.timestampIso).toUTCString()}`,
    '',
    `Hi ${props.companyName},`,
    '',
    `Thank you for your wholesale order! Your order ${props.orderNumber} has been logged in our dispatch queue.`,
    '',
    `Payment Method : ${props.paymentMethod}`,
    `Payment Status : ${props.paymentStatusLabel}`,
    `Reference / ID : ${props.paymentRef}`,
    `Dispatch To    : ${props.shippingAddress}, ${props.shippingCity}`,
    '',
    `Subtotal       : ${formatCurrency(props.subtotalNpr)}`,
    `Freight        : ${props.shippingNpr === 0 ? 'FREE' : formatCurrency(props.shippingNpr)}`,
    `VAT (13%)      : ${formatCurrency(props.vatNpr)}`,
    `TOTAL          : ${formatCurrency(props.totalNpr)}`,
    '',
    `Best regards,`,
    `${BRAND_CONFIG.name} Fulfillment Desk`,
    `${BRAND_CONFIG.headquarters}`,
  ].join('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(plainEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
  }

  return (
    <section className="border-2 border-foreground bg-background">
      {/* Email Envelope Header */}
      <div className="bg-foreground text-background px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-display font-bold text-xs uppercase tracking-[0.14em]">
          <Mail className="w-4 h-4 text-accent" />
          <span>Automated Order Confirmation Email</span>
        </div>
        <Badge variant="accent">PSEUDO EMAIL PREVIEW</Badge>
      </div>

      {/* Email Headers */}
      <div className="p-4 sm:p-5 bg-muted border-b-2 border-foreground text-xs space-y-1.5">
        <p className="break-all">
          <span className="text-muted-foreground uppercase font-bold mr-2">From:</span>
          {BRAND_CONFIG.name} Orders &lt;{BRAND_CONFIG.supportEmail}&gt;
        </p>
        <p className="break-all">
          <span className="text-muted-foreground uppercase font-bold mr-2">To:</span>
          <strong>{props.toEmail}</strong>
        </p>
        <p>
          <span className="text-muted-foreground uppercase font-bold mr-2">Subject:</span>
          <strong>
            Order Confirmed — {props.orderNumber} ({props.paymentStatusLabel})
          </strong>
        </p>
        <p className="text-[11px] text-muted-foreground">
          Sent (simulated): {new Date(props.timestampIso).toUTCString()}
        </p>
      </div>

      {/* Email Body */}
      <div className="p-4 sm:p-6 space-y-4 text-xs leading-relaxed">
        <p>
          Hi <strong>{props.companyName}</strong>,
        </p>
        <p>
          We&apos;ve received your bulk jersey order{' '}
          <strong className="tabular-nums">{props.orderNumber}</strong>. Below is your
          official pseudo confirmation receipt for this transaction — no real email or money
          was charged in sandbox mode.
        </p>

        <div className="border-2 border-foreground divide-y-2 divide-foreground/15">
          <div className="p-3 flex justify-between gap-3">
            <span className="text-muted-foreground">Payment Method</span>
            <strong className="text-right">{props.paymentMethod}</strong>
          </div>
          <div className="p-3 flex justify-between gap-3">
            <span className="text-muted-foreground">Payment Status</span>
            <Badge variant={props.paymentStatusLabel.includes('PAID') ? 'success' : 'accent'}>
              {props.paymentStatusLabel}
            </Badge>
          </div>
          <div className="p-3 flex justify-between gap-3">
            <span className="text-muted-foreground">Reference / PIDX</span>
            <strong className="tabular-nums text-right break-all">{props.paymentRef}</strong>
          </div>
          <div className="p-3 flex justify-between gap-3">
            <span className="text-muted-foreground">Ship To</span>
            <strong className="text-right">
              {props.shippingAddress}, {props.shippingCity}
            </strong>
          </div>
          <div className="p-3 flex justify-between gap-3 bg-muted">
            <span className="text-muted-foreground">Subtotal (excl. VAT)</span>
            <strong className="tabular-nums">{formatCurrency(props.subtotalNpr)}</strong>
          </div>
          <div className="p-3 flex justify-between gap-3 bg-muted">
            <span className="text-muted-foreground">Freight</span>
            <strong className="tabular-nums">
              {props.shippingNpr === 0 ? 'FREE' : formatCurrency(props.shippingNpr)}
            </strong>
          </div>
          <div className="p-3 flex justify-between gap-3 bg-muted">
            <span className="text-muted-foreground">VAT (13%)</span>
            <strong className="tabular-nums">{formatCurrency(props.vatNpr)}</strong>
          </div>
          <div className="p-3 flex justify-between gap-3 bg-accent font-display font-bold text-base uppercase">
            <span>Total</span>
            <span className="tabular-nums">{formatCurrency(props.totalNpr)}</span>
          </div>
        </div>

        <p className="text-muted-foreground">
          Best regards,
          <br />
          <strong className="text-foreground">{BRAND_CONFIG.name} Fulfillment Desk</strong> —{' '}
          {BRAND_CONFIG.headquarters}
        </p>

        <div className="flex flex-wrap gap-2 pt-2 no-print">
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Email!' : 'Copy Email Text'}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => window.print()}>
            <Printer className="w-3.5 h-3.5" />
            Print Receipt
          </Button>
        </div>
      </div>
    </section>
  );
}
