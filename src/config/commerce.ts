import type { PaymentMethod } from '@/domain/types';

export const COMMERCE_CONFIG = {
  vatRate: 0.13,
  freeShippingThresholdNpr: 50_000,
  standardShippingNpr: 650,
  quoteValidityDays: 14,
  currencyRatesFromNpr: {
    NPR: 1,
    USD: 0.0074,
    INR: 0.625,
  },
} as const;

export const PAYMENT_METHODS: ReadonlyArray<{
  value: PaymentMethod;
  label: string;
  description: string;
}> = [
  {
    value: 'BANK_TRANSFER',
    label: 'Bank Transfer / RTGS',
    description: 'Settle against Proforma Invoice before dispatch.',
  },
  {
    value: 'COD',
    label: 'Cash on Delivery',
    description: 'Pay courier on delivery (available inside major cities).',
  },
  {
    value: 'ESEWA',
    label: 'eSewa Business',
    description: 'Instant digital settlement via eSewa merchant code.',
  },
  {
    value: 'KHALTI',
    label: 'Khalti Merchant',
    description: 'Instant wallet or mobile banking transfer.',
  },
  {
    value: 'NET_30',
    label: 'Net-30 Credit Terms',
    description: 'Approved partners only. Subject to remaining credit limit.',
  },
];
