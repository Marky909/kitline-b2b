import { COMMERCE_CONFIG } from '@/config/commerce';
import type { CurrencyCode } from '@/domain/types';

export function formatCurrency(amountNpr: number, currency: CurrencyCode = 'NPR'): string {
  const rate = COMMERCE_CONFIG.currencyRatesFromNpr[currency];
  const converted = amountNpr * rate;

  if (currency === 'NPR') {
    return `Rs. ${Math.round(converted).toLocaleString('en-US')}`;
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: converted % 1 === 0 ? 0 : 2,
  }).format(converted);
}

export function formatShortDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(new Date(isoDate));
}
