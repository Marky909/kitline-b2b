'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Building2, ShieldCheck, ChevronDown } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { useCart } from '@/components/cart/cart-context';
import type { CurrencyCode } from '@/domain/types';
import { cn } from '@/lib/cn';

const CURRENCIES: CurrencyCode[] = ['NPR', 'USD', 'INR'];

const BASE_NAV_ITEMS = [
  { href: '/shop', label: 'CATALOG' },
  { href: '/wholesale', label: 'WHOLESALE' },
  { href: '/account', label: 'PORTAL' },
];

export function SiteHeader({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const { totalUnits, currency, setCurrency, openDrawer } = useCart();
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const currencyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!currencyOpen) return;
    function handleOutside(e: MouseEvent) {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setCurrencyOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [currencyOpen]);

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
          <div ref={currencyRef} className="relative hidden sm:block shrink-0">
            <button
              id="currency-select"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={currencyOpen}
              aria-label={`Display currency: ${currency}`}
              onClick={() => setCurrencyOpen((v) => !v)}
              className="inline-flex h-9 items-center justify-between gap-1.5 min-w-[72px] border-2 border-foreground bg-background px-2.5 font-display font-bold text-xs uppercase tracking-[0.1em] hover:bg-accent transition-colors whitespace-nowrap"
            >
              <span>{currency}</span>
              <ChevronDown
                className={cn('w-3.5 h-3.5 shrink-0 transition-transform', currencyOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>
            {currencyOpen && (
              <ul
                role="listbox"
                aria-label="Select display currency"
                className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-[72px] w-full border-2 border-foreground bg-background divide-y-2 divide-foreground/15"
              >
                {CURRENCIES.map((code) => (
                  <li key={code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={currency === code}
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyOpen(false);
                      }}
                      className={cn(
                        'w-full text-left px-2.5 py-2 font-display font-bold text-xs uppercase tracking-[0.1em] transition-colors',
                        currency === code
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-background hover:bg-foreground hover:text-background'
                      )}
                    >
                      {code}
                    </button>
                  </li>
                ))}
              </ul>
            )}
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
