import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full bg-background text-foreground border-2 border-foreground rounded-none px-3 py-2.5 text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:bg-accent/15',
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full bg-background text-foreground border-2 border-foreground rounded-none px-3 py-2.5 text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:bg-accent/15',
        className
      )}
      {...props}
    />
  );
}
