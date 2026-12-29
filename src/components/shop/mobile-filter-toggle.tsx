'use client';

import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/cn';

export function MobileFilterWrapper({
  activeCount,
  children,
}: {
  activeCount: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:col-span-3 space-y-4">
      {/* Mobile / Tablet Filter Toggle (keeps products above the fold on Samsung/Redmi/iPhone) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="lg:hidden w-full min-h-[44px] border-2 border-foreground bg-background hover:bg-accent px-4 py-2.5 flex items-center justify-between font-display font-bold text-xs uppercase tracking-[0.14em]"
      >
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" />
          {open ? 'Hide Filters' : `Filters${activeCount > 0 ? ` (${activeCount})` : ''}`}
        </span>
        {open && <X className="w-4 h-4" />}
      </button>

      <div className={cn('space-y-5', open ? 'block' : 'hidden lg:block')}>{children}</div>
    </div>
  );
}
