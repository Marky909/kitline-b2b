import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function WholesaleProgramPage() {
  return (
    <div className="brutal-container py-12 space-y-12">
      <div className="space-y-4 max-w-3xl">
        <Badge variant="accent">B2B TRADE PROGRAM</Badge>
        <h1 className="font-display font-bold uppercase text-5xl md:text-6xl leading-[0.92]">
          Built For High-Margin Retail Partners
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Transparent tiered pricing, low MOQ entry packs, official VAT invoicing, and
          predictable replenishment cycles across every archive drop.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-2 border-foreground divide-y-2 md:divide-y-0 md:divide-x-2 divide-foreground">
        {[
          {
            tier: 'Tier 01 — Starter Pack',
            qty: '10–29 pcs / style',
            discount: 'Base Wholesale',
            terms: 'Prepaid Bank / eSewa / Khalti / COD',
            perks: ['Mix any sizes S–XXL', 'Individual frosted polybags', 'Same-week dispatch'],
          },
          {
            tier: 'Tier 02 — Boutique Run',
            qty: '30–99 pcs / style',
            discount: '12% Extra Off',
            terms: 'Bank Transfer or Net-15 (verified)',
            perks: ['Priority restock hold', 'Dedicated WhatsApp rep', 'Barcode labeling included'],
          },
          {
            tier: 'Tier 03 — Distributor Carton',
            qty: '100+ pcs / style',
            discount: '22% Extra Off',
            terms: 'Net-30 Credit Terms (approved)',
            perks: ['Free nationwide freight', 'Custom name/number batches', 'Quarterly rebates'],
          },
        ].map((card, i) => (
          <div
            key={card.tier}
            className={`p-6 space-y-4 ${i === 1 ? 'bg-accent' : 'bg-background'}`}
          >
            <h2 className="font-display font-bold text-2xl uppercase">{card.tier}</h2>
            <p className="text-xs font-bold">{card.qty}</p>
            <p className="font-display font-bold text-3xl">{card.discount}</p>
            <p className="text-xs border-t-2 border-foreground pt-3">{card.terms}</p>
            <ul className="space-y-1.5 text-xs">
              {card.perks.map((perk) => (
                <li key={perk}>• {perk}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-2 border-foreground bg-foreground text-background p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="font-display font-bold text-3xl uppercase">
            Open Your Wholesale Account
          </h3>
          <p className="text-xs text-neutral-300 mt-1">
            Approval takes under 24 hours after submitting your PAN/VAT registration.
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
