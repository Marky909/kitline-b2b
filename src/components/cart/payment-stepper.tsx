import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';

const STEPS = [
  { num: 1, label: 'Cart & MOQ' },
  { num: 2, label: 'PO & Shipping' },
  { num: 3, label: 'Payment' },
  { num: 4, label: 'Email Receipt' },
] as const;

export function PaymentStepper({ currentStep }: { currentStep: 1 | 2 | 3 | 4 }) {
  return (
    <ol
      aria-label="Checkout progress"
      className="grid grid-cols-4 border-2 border-foreground bg-background no-print"
    >
      {STEPS.map((step, idx) => {
        const done = step.num < currentStep;
        const active = step.num === currentStep;
        return (
          <li
            key={step.num}
            className={cn(
              'p-2.5 sm:p-3 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 text-center sm:text-left',
              idx > 0 && 'border-l-2 border-foreground',
              active && 'bg-accent text-accent-foreground',
              done && 'bg-foreground text-background'
            )}
          >
            <span
              className={cn(
                'w-6 h-6 border-2 flex items-center justify-center font-display font-bold text-xs shrink-0',
                done ? 'border-accent text-accent' : 'border-foreground bg-background text-foreground'
              )}
            >
              {done ? <Check className="w-3.5 h-3.5" /> : step.num}
            </span>
            <span className="font-display font-bold text-[10px] sm:text-xs uppercase tracking-[0.08em] leading-tight">
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
