import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { PrintInvoiceButton } from '@/components/account/print-invoice-button';
import { BRAND_CONFIG } from '@/config/brand';
import { formatCurrency, formatShortDate } from '@/lib/format';
import { getRepositories } from '@/repositories';

export default async function OrderInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const repos = getRepositories();
  const order = await repos.orders.getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="brutal-container py-10 max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <Link href="/account/orders" className="text-xs font-bold underline">
          ← Back to Orders
        </Link>
        <PrintInvoiceButton />
      </div>

      {/* Printable Proforma / Tax Invoice */}
      <article className="border-2 border-foreground p-8 bg-background space-y-8">
        <div className="flex flex-wrap justify-between gap-6 border-b-2 border-foreground pb-6">
          <div>
            <h1 className="font-display font-bold text-4xl uppercase tracking-[0.04em]">
              {BRAND_CONFIG.name}
            </h1>
            <p className="text-xs text-muted-foreground mt-1">{BRAND_CONFIG.headquarters}</p>
            <p className="text-xs text-muted-foreground">{BRAND_CONFIG.supportEmail}</p>
          </div>
          <div className="text-right space-y-1">
            <Badge variant="accent">PROFORMA / TAX INVOICE</Badge>
            <p className="font-display font-bold text-2xl tabular-nums">{order.orderNumber}</p>
            <p className="text-xs">Date: {formatShortDate(order.createdAt)}</p>
            {order.poNumber && <p className="text-xs">Buyer PO: {order.poNumber}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="border-2 border-foreground p-4">
            <p className="font-display font-bold uppercase tracking-[0.14em] mb-1">Bill To</p>
            <p className="font-bold">{order.companyName}</p>
            <p>{order.shippingAddress}</p>
            <p>{order.shippingCity}</p>
          </div>
          <div className="border-2 border-foreground p-4 space-y-1">
            <p className="font-display font-bold uppercase tracking-[0.14em] mb-1">
              Settlement Terms
            </p>
            <p>
              Status: <strong className="uppercase">{order.status.replace('_', ' ')}</strong>
            </p>
            <p>
              Method: <strong>{order.paymentMethod.replace('_', ' ')}</strong>
            </p>
            {order.notes && <p className="text-muted-foreground">Notes: {order.notes}</p>}
          </div>
        </div>

        <table className="w-full border-2 border-foreground text-left border-collapse text-xs">
          <thead>
            <tr className="bg-muted border-b-2 border-foreground font-display uppercase tracking-[0.12em]">
              <th className="p-3">SKU</th>
              <th className="p-3">Description</th>
              <th className="p-3">Size</th>
              <th className="p-3 text-right">Qty</th>
              <th className="p-3 text-right">Unit Price</th>
              <th className="p-3 text-right">Line Total</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-foreground/15">
            {order.items.map((item) => (
              <tr key={item.variantId}>
                <td className="p-3 font-bold tabular-nums">{item.sku}</td>
                <td className="p-3">{item.title}</td>
                <td className="p-3">{item.size}</td>
                <td className="p-3 text-right tabular-nums">{item.quantity}</td>
                <td className="p-3 text-right tabular-nums">
                  {formatCurrency(item.unitPriceNpr)}
                </td>
                <td className="p-3 text-right font-bold tabular-nums">
                  {formatCurrency(item.lineTotalNpr)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-full max-w-xs border-2 border-foreground divide-y-2 divide-foreground text-xs">
            <div className="flex justify-between p-3">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatCurrency(order.subtotalNpr)}</span>
            </div>
            <div className="flex justify-between p-3">
              <span>Freight</span>
              <span className="tabular-nums">
                {order.shippingNpr === 0 ? 'FREE' : formatCurrency(order.shippingNpr)}
              </span>
            </div>
            <div className="flex justify-between p-3">
              <span>VAT (13%)</span>
              <span className="tabular-nums">{formatCurrency(order.vatNpr)}</span>
            </div>
            <div className="flex justify-between p-3 bg-accent font-display font-bold text-lg">
              <span>TOTAL DUE</span>
              <span className="tabular-nums">{formatCurrency(order.totalNpr)}</span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
