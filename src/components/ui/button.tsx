import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-foreground text-background border-2 border-foreground hover:bg-accent hover:text-accent-foreground',
  secondary:
    'bg-background text-foreground border-2 border-foreground hover:bg-accent hover:text-accent-foreground',
  accent:
    'bg-accent text-accent-foreground border-2 border-foreground hover:bg-foreground hover:text-background',
  danger:
    'bg-danger text-white border-2 border-foreground hover:bg-foreground hover:text-background',
  ghost: 'bg-transparent text-foreground border-2 border-transparent hover:border-foreground',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs tracking-[0.14em]',
  md: 'px-5 py-2.5 text-xs tracking-[0.15em]',
  lg: 'px-7 py-3.5 text-sm tracking-[0.16em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-display font-bold uppercase rounded-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
