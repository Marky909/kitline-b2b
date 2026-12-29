'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, ClipboardList, ShoppingBag, Building2 } from 'lucide-react';
import { useCart } from '@/components/cart/cart-context';
import { cn } from '@/lib/cn';

const ITEMS = [
  { href: '/', label: 'HOME', icon: Home },
  { href: '/shop', label: 'SHOP', icon: LayoutGrid },
  { href: '/wholesale', label: 'TIERS', icon: ClipboardList },
  { href: '/cart', label: 'CART', icon: ShoppingBag },
  { href: '/account', label: 'PORTAL', icon: Building2 },
];

export function MobileBottomBar() {
  const pathname = usePathname();
  const { totalUnits, openDrawer } = useCart();

  return (
    <nav
      aria-label="Mobile"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden grid grid-cols-5 border-t-2 border-foreground bg-background pb-[env(safe-area-inset-bottom)] no-print"
    >
      {ITEMS.map((item, idx) => {
        const Icon = item.icon;
        const active =
          item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

        if (item.href === '/cart') {
          return (
            <button
              key={item.href}
              type="button"
              onClick={openDrawer}
              className={cn(
                'min-h-[52px] flex flex-col items-center justify-center py-2 gap-0.5 font-display font-bold text-[10px] tracking-[0.08em] transition-colors border-l-2 border-foreground',
                totalUnits > 0
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-background text-foreground'
              )}
              aria-label={`Open cart drawer (${totalUnits} units)`}
            >
              <Icon className="w-4 h-4" />
              <span className="tabular-nums">
                {totalUnits > 0 ? `(${totalUnits})` : 'CART'}
              </span>
            </button>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'min-h-[52px] flex flex-col items-center justify-center py-2 gap-0.5 font-display font-bold text-[10px] tracking-[0.08em] transition-colors',
              idx > 0 && 'border-l-2 border-foreground',
              active ? 'bg-accent text-accent-foreground' : 'bg-background text-foreground'
            )}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
