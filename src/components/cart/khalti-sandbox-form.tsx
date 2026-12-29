'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatCurrency } from '@/lib/format';

export function KhaltiSandboxForm({
  pidx,
  orderId,
  orderNumber,
  amountNpr,
}: {
  pidx: string;
  orderId: string;
  orderNumber: string;
  amountNpr: number;
}) {
  const router = useRouter();
  const [phone, setPhone] = useState('9800000000');
  const [mpin, setMpin] = useState('1111');
  const [busy, setBusy] = useState(false);

  function proceed(status: 'Completed' | 'User canceled') {
    setBusy(true);
    const params = new URLSearchParams({
      pidx,
      purchase_order_id: orderId,
      status,
      amount: String(Math.round(amountNpr * 100)),
      simulated: '1',
    });
    router.push(`/payment/khalti/callback?${params.toString()}`);
  }

  return (
    <div className="border-2 border-foreground bg-background">
      <div className="bg-foreground text-background p-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-display font-bold text-sm uppercase tracking-[0.14em] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-accent" />
          Khalti Test Payment Authorization
        </span>
        <Badge variant="accent">PSEUDO / NO REAL CHARGE</Badge>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="border-2 border-foreground bg-muted p-4 text-xs flex flex-wrap justify-between gap-3">
          <div>
            <p className="text-muted-foreground uppercase">Order Reference</p>
            <p className="font-display font-bold text-lg tabular-nums">{orderNumber}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-muted-foreground uppercase">Payable Amount</p>
            <p className="font-display font-bold text-2xl tabular-nums">
              {formatCurrency(amountNpr)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.12em] mb-1">
              Demo Khalti Mobile (Fake)
            </label>
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9800000000"
            />
          </div>
          <div>
            <label className="block font-display text-xs uppercase tracking-[0.12em] mb-1">
              Demo MPIN (Fake)
            </label>
            <Input
              type="password"
              value={mpin}
              onChange={(e) => setMpin(e.target.value)}
              placeholder="1111"
            />
          </div>
        </div>

        <p className="text-[11px] text-muted-foreground border-l-4 border-foreground pl-3 bg-muted py-2">
          Step 3 of 4 — Authorizing sends a simulated callback to{' '}
          <code>/payment/khalti/callback</code>, runs server-side verification, updates order
          status, and generates your <strong>pseudo confirmation email receipt</strong>.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="accent"
            size="lg"
            className="flex-1"
            disabled={busy}
            onClick={() => proceed('Completed')}
          >
            {busy ? 'Authorizing...' : 'Authorize Test Payment'}
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            disabled={busy}
            onClick={() => proceed('User canceled')}
          >
            <XCircle className="w-4 h-4" />
            Cancel Payment
          </Button>
        </div>
      </div>
    </div>
  );
}
