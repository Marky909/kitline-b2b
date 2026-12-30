'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Building2, ShieldCheck, ChevronDown } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { useCart } from '@/components/cart/cart-context';
import type { CurrencyCode } from '@/domain/types';
import { cn } from '@/lib/cn';

const BASE_NAV_ITEMS = [
  { href: '/shop', label: 'CATALOG' },
  { href: '/wholesale', label: 'WHOLESALE' },
  { href: '/account', label: 'PORTAL' },
];

export function SiteHeader({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const { totalUnits, currency, setCurrency, openDrawer } = useCart();

  const navItems = isAdmin
    ? [...BASE_NAV_ITEMS, { href: '/admin', label: 'ADMIN' }]
    : BASE_NAV_ITEMS;

  return (
    <header className="sticky top-0 z-40 bg-background border-b-2 border-foreground no-print">
      {/* Announcement Marquee */}
      <div className="bg-foreground text-background overflow-hidden border-b-2 border-foreground py-1.5">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...BRAND_CONFIG.marqueeItems, ...BRAND_CONFIG.marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-display font-bold uppercase text-[11px] tracking-[0.2em] mx-6"
            >
              {item} <span className="text-accent ml-6">+++</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="brutal-container h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="font-display font-bold text-lg sm:text-2xl tracking-[0.05em] uppercase flex items-center gap-1.5 sm:gap-2 shrink-0 whitespace-nowrap"
        >
          <span className="bg-accent border-2 border-foreground px-1.5 py-0.5 text-[10px] sm:text-xs tracking-[0.12em]">
            B2B
          </span>
          <span>{BRAND_CONFIG.name}</span>
        </Link>

        {/* Connected Bordered Tabs (Desktop) */}
        <nav aria-label="Primary" className="hidden md:flex items-center">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-4 py-2 border-2 border-foreground font-display font-bold text-xs uppercase tracking-[0.16em] transition-colors flex items-center gap-1.5 whitespace-nowrap',
                  index > 0 && '-ml-[2px]',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-background text-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                {item.href === '/admin' && <ShieldCheck className="w-3.5 h-3.5" />}
                {item.href === '/account' && <Building2 className="w-3.5 h-3.5" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Utilities */}
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="currency-select">
            Display Currency
          </label>
          <div className="relative hidden sm:block shrink-0">
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="appearance-none h-9 min-w-[74px] border-2 border-foreground bg-background pl-2.5 pr-7 font-display font-bold text-xs uppercase tracking-[0.1em] rounded-none cursor-pointer whitespace-nowrap focus:outline-none focus:bg-accent"
            >
              <option value="NPR">NPR</option>
              <option value="USD">USD</option>
              <option value="INR">INR</option>
            </select>
            <ChevronDown
              className="w-3.5 h-3.5 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>

          <Link
            href="/register"
            className="hidden lg:inline-flex h-9 items-center px-3.5 border-2 border-foreground font-display font-bold text-xs uppercase tracking-[0.14em] bg-background hover:bg-foreground hover:text-background transition-colors whitespace-nowrap shrink-0"
          >
            APPLY
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex h-9 items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 border-2 border-foreground bg-foreground text-background hover:bg-accent hover:text-accent-foreground font-display font-bold text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
            aria-label={`Open Order Cart with ${totalUnits} units`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">CART ({totalUnits})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
