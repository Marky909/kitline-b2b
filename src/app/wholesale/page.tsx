import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function WholesaleProgramPage() {
  const tiers = [
    { tier: '01 — Starter', qty: '10–49 pcs / style', discount: 'Base Rate', terms: 'Khalti / COD / Bank Transfer' },
    { tier: '02 — Retail', qty: '50–99 pcs / style', discount: '8% Off Base', terms: 'Khalti / COD / Bank Transfer' },
    { tier: '03 — Bulk', qty: '100–199 pcs / style', discount: '15% Off Base', terms: 'Khalti / COD / Bank Transfer' },
    { tier: '04 — Wholesale', qty: '200–499 pcs / style', discount: '22% Off Base', terms: 'Khalti / Bank Transfer' },
    { tier: '05 — Distributor', qty: '500–999 pcs / style', discount: '30% Off Base', terms: 'Bank Transfer / Priority Dispatch' },
    { tier: '06 — Factory', qty: '1,000+ pcs / style', discount: '38% Off Base', terms: 'Bank Transfer / Priority Freight' },
  ];

  return (
    <div className="brutal-container py-12 space-y-12">
      <div className="space-y-4 max-w-3xl">
        <Badge variant="accent">B2B TRADE PROGRAM</Badge>
        <h1 className="font-display font-bold uppercase text-5xl md:text-6xl leading-[0.92]">
          6-Tier Variable Bulk Pricing
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Unit pricing scales purely with combined quantity across sizes (S–XXL) — simple,
          transparent, and built for everyone from local boutiques to 1,000+ piece regional
          distributors. Exact tier prices unlock once your business account is approved.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-2 border-foreground">
        {tiers.map((card, i) => (
          <div
            key={card.tier}
            className={`p-6 space-y-2 border-b-2 border-foreground ${
              i % 2 === 1 ? 'sm:border-l-2 lg:border-l-0' : ''
            } ${i % 3 !== 0 ? 'lg:border-l-2' : ''} ${
              i === 2 || i === 5 ? 'bg-accent' : 'bg-background'
            }`}
          >
            <h2 className="font-display font-bold text-xl uppercase">{card.tier}</h2>
            <p className="text-xs font-bold tabular-nums">{card.qty}</p>
            <p className="font-display font-bold text-3xl pt-1">{card.discount}</p>
            <p className="text-[11px] border-t border-foreground pt-2 mt-2">{card.terms}</p>
          </div>
        ))}
      </div>

      <div className="border-2 border-foreground bg-foreground text-background p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="font-display font-bold text-3xl uppercase">
            Open Your Wholesale Account
          </h3>
          <p className="text-xs text-neutral-300 mt-1">
            Approval unlocks live 6-tier pricing, Bulk Variant Matrix ordering, Khalti v2
            checkout, and official VAT invoices.
          </p>
        </div>
        <Link href="/register">
          <Button variant="accent" size="lg">
            Apply Now
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
