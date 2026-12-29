import type { CompanyStatus, OrderStatus, QuoteStatus } from './types';

export const COMPANY_STATUS_TRANSITIONS: Readonly<Record<CompanyStatus, readonly CompanyStatus[]>> = {
  pending: ['approved', 'suspended'],
  approved: ['suspended'],
  suspended: ['approved'],
};

export const ORDER_STATUS_TRANSITIONS: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  pending_payment: ['confirmed', 'cancelled'],
  confirmed: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

export const QUOTE_STATUS_TRANSITIONS: Readonly<Record<QuoteStatus, readonly QuoteStatus[]>> = {
  draft: ['submitted'],
  submitted: ['under_review', 'quoted', 'rejected', 'expired'],
  under_review: ['quoted', 'rejected', 'expired'],
  quoted: ['accepted', 'rejected', 'expired'],
  accepted: ['converted', 'expired'],
  rejected: [],
  expired: [],
  converted: [],
};

export function canTransitionCompanyStatus(from: CompanyStatus, to: CompanyStatus): boolean {
  return COMPANY_STATUS_TRANSITIONS[from].includes(to);
}

export function canTransitionOrderStatus(from: OrderStatus, to: OrderStatus): boolean {
  return ORDER_STATUS_TRANSITIONS[from].includes(to);
}

export function canTransitionQuoteStatus(from: QuoteStatus, to: QuoteStatus): boolean {
  return QUOTE_STATUS_TRANSITIONS[from].includes(to);
}

export function assertTransition<T extends string>(
  entityLabel: string,
  from: T,
  to: T,
  allowed: readonly T[]
): void {
  if (!allowed.includes(to)) {
    throw new Error(`Invalid ${entityLabel} transition: "${from}" -> "${to}"`);
  }
}
