import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type BadgeVariant = 'dark' | 'accent' | 'outline' | 'muted' | 'danger' | 'success';

const badgeVariants: Record<BadgeVariant, string> = {
  dark: 'bg-foreground text-background border-foreground',
  accent: 'bg-accent text-accent-foreground border-foreground',
  outline: 'bg-background text-foreground border-foreground',
  muted: 'bg-muted text-foreground border-foreground',
  danger: 'bg-danger text-white border-foreground',
  success: 'bg-success text-white border-foreground',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ variant = 'dark', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 border-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] rounded-none whitespace-nowrap',
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
