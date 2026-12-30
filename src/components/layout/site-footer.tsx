import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { Badge } from '@/components/ui/badge';

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background border-t-2 border-foreground no-print">
      <div className="brutal-container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant="accent">B2B</Badge>
            <span className="font-display font-bold text-2xl tracking-[0.06em]">
              {BRAND_CONFIG.name}
            </span>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed">
            Wholesale supply infrastructure for retail boutiques, clubs, and regional
            resellers. Engineered with strict pricing integrity and auditable fulfillment.
          </p>
          <p className="text-xs text-neutral-400">{BRAND_CONFIG.headquarters}</p>
        </div>

        <div>
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.16em] text-accent mb-3">
            Catalog
          </h3>
          <ul className="space-y-2 text-xs text-neutral-300">
            <li><Link href="/shop" className="hover:text-accent">All Wholesale SKUs</Link></li>
            <li><Link href="/shop?category=Premier%20League" className="hover:text-accent">Premier League</Link></li>
            <li><Link href="/shop?category=La%20Liga" className="hover:text-accent">La Liga</Link></li>
            <li><Link href="/shop?category=Serie%20A" className="hover:text-accent">Serie A</Link></li>
            <li><Link href="/shop?category=International" className="hover:text-accent">International</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.16em] text-accent mb-3">
            Wholesale Portal
          </h3>
          <ul className="space-y-2 text-xs text-neutral-300">
            <li><Link href="/wholesale" className="hover:text-accent">Tier Pricing & MOQ</Link></li>
            <li><Link href="/register" className="hover:text-accent">Apply for Account</Link></li>
            <li><Link href="/login" className="hover:text-accent">Buyer Sign In</Link></li>
            <li><Link href="/account/orders" className="hover:text-accent">Orders & VAT Invoices</Link></li>
            <li><Link href="/account/quotes" className="hover:text-accent">RFQ Quotes</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.16em] text-accent mb-3">
            Trade Support
          </h3>
          <p className="text-xs text-neutral-300 mb-2">
            <a
              href={`mailto:${BRAND_CONFIG.supportEmail}`}
              className="hover:text-accent underline-offset-4 hover:underline break-all"
            >
              {BRAND_CONFIG.supportEmail}
            </a>
          </p>
          <p className="text-xs text-neutral-300 mb-4">
            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent underline-offset-4 hover:underline"
            >
              WhatsApp: {BRAND_CONFIG.whatsappDisplay}
            </a>
          </p>
          <div className="flex flex-wrap gap-2">
            {['BANK TRANSFER', 'KHALTI', 'COD'].map((pill) => (
              <span
                key={pill}
                className="border border-neutral-500 px-2 py-1 font-display text-[10px] tracking-[0.14em]"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 py-4">
        <div className="brutal-container flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-neutral-400">
          <span>© 2026 {BRAND_CONFIG.name}. All rights reserved.</span>
          <span>Architecture: Next.js App Router + TypeScript + Supabase RLS</span>
        </div>
      </div>
    </footer>
  );
}
