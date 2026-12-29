import Link from 'next/link';
import { ArrowRight, Layers, FileSpreadsheet, ShieldCheck, Truck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product/product-card';
import { BRAND_CONFIG } from '@/config/brand';
import { getSessionActor } from '@/lib/auth/session';
import { getRepositories } from '@/repositories';

const CATEGORIES = [
  { name: 'Premier League', count: 'High-Turn Classics', href: '/shop?category=Premier%20League' },
  { name: 'La Liga', count: 'Collector Drops', href: '/shop?category=La%20Liga' },
  { name: 'Serie A', count: 'Heritage Cuts', href: '/shop?category=Serie%20A' },
  { name: 'Bundesliga', count: 'German Icons', href: '/shop?category=Bundesliga' },
  { name: 'Ligue 1', count: 'Streetwear Staples', href: '/shop?category=Ligue%201' },
  { name: 'International', count: 'Tournament Stock', href: '/shop?category=International' },
];

export default async function HomePage() {
  const repos = getRepositories();
  const [featured, actor] = await Promise.all([
    repos.catalog.listProducts({ sort: 'featured' }),
    getSessionActor(),
  ]);
  const canViewPrices = Boolean(actor && (actor.role === 'admin' || actor.companyStatus === 'approved'));

  return (
    <div>
      {/* Split Neo-Brutalist Hero */}
      <section className="border-b-2 border-foreground">
        <div className="brutal-container grid grid-cols-1 lg:grid-cols-12 min-h-[72vh]">
          <div className="lg:col-span-7 py-12 lg:py-20 pr-0 lg:pr-10 flex flex-col justify-center gap-6">
            <div>
              <Badge variant="accent">{BRAND_CONFIG.heroBadge}</Badge>
            </div>

            <h1 className="font-display font-bold uppercase leading-[0.9] tracking-[-0.01em] text-[clamp(3.25rem,7.5vw,6.25rem)]">
              {BRAND_CONFIG.heroHeadline[0]}
              <br />
              <span className="outline-display">{BRAND_CONFIG.heroHeadline[1]}</span>{' '}
              {BRAND_CONFIG.heroHeadline[2]}
            </h1>

            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
              {BRAND_CONFIG.heroCopy}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/shop">
                <Button variant="primary" size="lg">
                  Explore Wholesale Catalog
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="secondary" size="lg">
                  Apply for Trade Account
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 border-2 border-foreground mt-4 max-w-xl divide-x-2 divide-foreground">
              <div className="p-3">
                <p className="font-display font-bold text-2xl tabular-nums">6 TIERS</p>
                <p className="text-[10px] uppercase text-muted-foreground">10 → 1,000+ pcs</p>
              </div>
              <div className="p-3 bg-muted">
                <p className="font-display font-bold text-2xl tabular-nums">KHALTI</p>
                <p className="text-[10px] uppercase text-muted-foreground">+ Cash on Delivery</p>
              </div>
              <div className="p-3">
                <p className="font-display font-bold text-2xl tabular-nums">GATED</p>
                <p className="text-[10px] uppercase text-muted-foreground">Verified Buyers Only</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 border-l-2 border-foreground bg-accent/25 relative overflow-hidden items-center justify-center p-10">
            <span className="absolute font-display font-bold text-[10rem] leading-none uppercase text-foreground/10 -rotate-12 select-none whitespace-nowrap">
              WHOLESALE
            </span>
            <div className="relative border-2 border-foreground bg-background p-6 w-full max-w-sm space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="dark">BULK TIER LADDER</Badge>
                <Badge variant="accent">NPR</Badge>
              </div>
              <h2 className="font-display font-bold text-2xl uppercase">
                Quantity-Driven Rates
              </h2>
              <div className="border-2 border-foreground divide-y-2 divide-foreground text-xs">
                {[
                  ['10–49 pcs (Starter)', canViewPrices ? 'Base Rate' : 'Trade Login'],
                  ['50–99 pcs (Retail)', canViewPrices ? '-8% Off Base' : 'Trade Login'],
                  ['100–199 pcs (Bulk)', canViewPrices ? '-15% Off Base' : 'Trade Login'],
                  ['200–499 pcs (Wholesale)', canViewPrices ? '-22% Off Base' : 'Trade Login'],
                  ['500–999 pcs (Distributor)', canViewPrices ? '-30% Off Base' : 'Trade Login'],
                  ['1,000+ pcs (Factory)', canViewPrices ? '-38% Off Base' : 'Trade Login'],
                ].map(([label, value], i) => (
                  <div
                    key={label}
                    className={`flex justify-between p-2 ${i === 2 ? 'bg-accent' : ''}`}
                  >
                    <span>{label}</span>
                    <strong className="tabular-nums">{value}</strong>
                  </div>
                ))}
              </div>
              <Link
                href={canViewPrices ? '/product/ac-milan-2007-athens-retro-home' : '/register'}
                className="block"
              >
                <Button variant="primary" size="md" className="w-full">
                  {canViewPrices ? 'Open Bulk Size Matrix' : 'Unlock Trade Prices'}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars Bar */}
      <section className="border-b-2 border-foreground bg-muted">
        <div className="brutal-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-foreground">
          {[
            { icon: Layers, title: 'Bulk Variant Matrix', text: 'Order S–XXL in one unified grid.' },
            { icon: FileSpreadsheet, title: 'CSV Quick Import', text: 'Paste SKU,QTY lists straight to cart.' },
            { icon: ShieldCheck, title: 'Khalti & COD Ready', text: 'Server-verified Khalti v2 + COD.' },
            { icon: Truck, title: 'Nationwide Dispatch', text: 'Free freight over Rs. 50,000.' },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="p-5 flex items-start gap-3">
                <Icon className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-sm uppercase tracking-[0.08em]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{pillar.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Shop By League */}
      <section className="brutal-container py-14 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-foreground pb-4">
          <h2 className="font-display font-bold italic uppercase text-4xl tracking-[0.02em]">
            Shop By <span className="outline-display">Category</span>
          </h2>
          <Link
            href="/shop"
            className="font-display font-bold text-xs uppercase tracking-[0.16em] underline underline-offset-4 hover:bg-accent px-1"
          >
            View All SKUs →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="border-2 border-foreground p-6 bg-background hover:bg-accent transition-colors flex flex-col justify-between min-h-[140px]"
            >
              <span className="text-[11px] uppercase text-muted-foreground">{cat.count}</span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-2xl uppercase">{cat.name}</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Wholesale Drops */}
      <section className="border-t-2 border-foreground bg-muted/50 py-14">
        <div className="brutal-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-foreground pb-4">
            <h2 className="font-display font-bold uppercase text-4xl tracking-[0.02em]">
              Featured <span className="outline-display">Drops</span>
            </h2>
            <Badge variant="dark">{repos.adapter.toUpperCase()} ADAPTER</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                canViewPrices={canViewPrices}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Neon-Lime CTA Band */}
      <section className="border-t-2 border-foreground bg-accent py-14">
        <div className="brutal-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="dark">PARTNER ONBOARDING</Badge>
            <h2 className="font-display font-bold uppercase text-4xl md:text-5xl leading-[0.95]">
              Ready to Unlock 6-Tier Rates?
            </h2>
            <p className="text-sm">
              Register your business PAN/VAT ID to view wholesale pricing across 10 to 1,000+
              pcs, request formal RFQs, and check out via Khalti or COD.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/register">
              <Button variant="primary" size="lg">
                Start Application
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/wholesale">
              <Button variant="secondary" size="lg">
                Read Trade Terms
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
