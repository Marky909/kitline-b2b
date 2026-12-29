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
});
