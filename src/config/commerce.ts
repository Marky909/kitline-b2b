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
    value: 'KHALTI',
    label: 'Khalti ePayment',
    description: 'Pay online via Khalti wallet, mobile banking, or card (sandbox supported).',
  },
  {
    value: 'COD',
    label: 'Cash on Delivery (COD)',
    description: 'Settle in cash directly to our courier when your bulk parcel arrives.',
  },
  {
    value: 'BANK_TRANSFER',
    label: 'Bank Transfer / RTGS',
    description: 'Transfer against your Proforma Invoice prior to dispatch.',
  },
  {
    value: 'NET_30',
    label: 'Net-30 Credit Terms',
    description: 'Verified high-volume partners only. Subject to credit limit.',
  },
];
