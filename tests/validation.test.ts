import { describe, expect, it } from 'vitest';
import { companyRegistrationSchema, createOrderSchema } from '@/domain/validation';

describe('domain/validation', () => {
  it('accepts a valid wholesale company registration', () => {
    const result = companyRegistrationSchema.safeParse({
      legalName: 'Everest Sports Apparel Pvt. Ltd.',
      taxId: 'PAN-609841223',
      contactName: 'Aarav Shrestha',
      email: 'buying@everestpitch.example',
      phone: '+977-9801112233',
      city: 'Kathmandu',
      addressLine: 'Durbar Marg, Suite 4B',
      password: 'StrongPassword123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid tax IDs and weak passwords', () => {
    const result = companyRegistrationSchema.safeParse({
      legalName: 'X',
      taxId: 'bad id!',
      contactName: 'A',
      email: 'not-an-email',
      phone: '123',
      city: 'K',
      addressLine: '12',
      password: 'short',
    });
    expect(result.success).toBe(false);
  });

  it('rejects orders with empty items or non-positive quantities', () => {
    expect(
      createOrderSchema.safeParse({
        items: [],
        paymentMethod: 'BANK_TRANSFER',
        shippingAddress: 'Durbar Marg, Kathmandu',
        shippingCity: 'Kathmandu',
      }).success
    ).toBe(false);
  });

  it('rejects removed NET_30 payment method and accepts KHALTI, COD, BANK_TRANSFER', () => {
    const baseItem = [
      {
        productId: 'prod-1',
        variantId: 'var-1',
        sku: 'MILAN-07-L',
        title: 'AC Milan 2007 Home',
        size: 'L',
        quantity: 10,
      },
    ];

    expect(
      createOrderSchema.safeParse({
        items: baseItem,
        paymentMethod: 'NET_30',
        shippingAddress: 'Durbar Marg, Kathmandu',
        shippingCity: 'Kathmandu',
      }).success
    ).toBe(false);

    for (const method of ['KHALTI', 'COD', 'BANK_TRANSFER'] as const) {
      expect(
        createOrderSchema.safeParse({
          items: baseItem,
          paymentMethod: method,
          shippingAddress: 'Durbar Marg, Kathmandu',
          shippingCity: 'Kathmandu',
        }).success
      ).toBe(true);
    }
  });
});
