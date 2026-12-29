import { describe, expect, it } from 'vitest';
import {
  assertTransition,
  canTransitionCompanyStatus,
  canTransitionOrderStatus,
  canTransitionQuoteStatus,
  ORDER_STATUS_TRANSITIONS,
} from '@/domain/workflow';

describe('domain/workflow', () => {
  it('enforces valid company onboarding transitions', () => {
    expect(canTransitionCompanyStatus('pending', 'approved')).toBe(true);
    expect(canTransitionCompanyStatus('pending', 'suspended')).toBe(true);
    expect(canTransitionCompanyStatus('approved', 'pending')).toBe(false);
    expect(canTransitionCompanyStatus('suspended', 'approved')).toBe(true);
  });

  it('enforces valid order lifecycle transitions', () => {
    expect(canTransitionOrderStatus('pending_payment', 'confirmed')).toBe(true);
    expect(canTransitionOrderStatus('shipped', 'cancelled')).toBe(false);
    expect(canTransitionOrderStatus('delivered', 'processing')).toBe(false);
    expect(() =>
      assertTransition('order', 'delivered', 'confirmed', ORDER_STATUS_TRANSITIONS.delivered)
    ).toThrow(/Invalid order transition/);
  });

  it('enforces valid RFQ quote transitions', () => {
    expect(canTransitionQuoteStatus('submitted', 'quoted')).toBe(true);
    expect(canTransitionQuoteStatus('quoted', 'accepted')).toBe(true);
    expect(canTransitionQuoteStatus('accepted', 'converted')).toBe(true);
    expect(canTransitionQuoteStatus('rejected', 'accepted')).toBe(false);
  });
});
