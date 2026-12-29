'use client';

import { Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PrintInvoiceButton() {
  return (
    <Button variant="primary" size="sm" onClick={() => window.print()} className="no-print">
      <Printer className="w-4 h-4" />
      Print / Save PDF
    </Button>
  );
}
