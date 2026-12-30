export type UserRole = 'buyer' | 'admin';

export type CompanyStatus = 'pending' | 'approved' | 'suspended';

export type QuoteStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'quoted'
  | 'accepted'
  | 'rejected'
  | 'expired'
  | 'converted';

export type OrderStatus =
  | 'pending_payment'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

// NET_30 kept only as legacy read-only type for historical DB rows; disallowed on new orders.
export type PaymentMethod = 'BANK_TRANSFER' | 'COD' | 'ESEWA' | 'KHALTI' | 'NET_30';

export type PaymentStatus = 'unpaid' | 'pending' | 'paid' | 'failed';

export type CurrencyCode = 'NPR' | 'USD' | 'INR';

export interface PriceTier {
  id: string;
  label: string;
  minQty: number;
  maxQty: number | null;
  unitPriceNpr: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  size: string;
  colorway: string;
  stockQty: number;
  reorderLevel: number;
  weightGrams: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  collection: string;
  era: string;
  kitType: string;
  fabricSpec: string;
  msrpNpr: number;
  baseWholesaleNpr: number;
  moq: number;
  leadTimeDays: number;
  badges: string[];
  accentColor: string;
  monogram: string;
  imageUrl?: string | null;
  isFeatured: boolean;
  isActive: boolean;
  variants: ProductVariant[];
  priceTiers: PriceTier[];
}

export interface Company {
  id: string;
  legalName: string;
  tradeName: string | null;
  taxId: string;
  email: string;
  phone: string;
  city: string;
  addressLine: string;
  status: CompanyStatus;
  creditLimitNpr: number;
  paymentTermsDays: number;
  createdAt: string;
}

export interface CartLineInput {
  productId: string;
  variantId: string;
  sku: string;
  title: string;
  size: string;
  quantity: number;
}

export interface PricedOrderLine {
  productId: string;
  variantId: string;
  sku: string;
  title: string;
  size: string;
  quantity: number;
  totalProductQty: number;
  tierLabel: string;
  unitPriceNpr: number;
  lineTotalNpr: number;
  msrpSavingsNpr: number;
}

export interface MoqViolation {
  productId: string;
  title: string;
  requiredMoq: number;
  currentQty: number;
  shortfall: number;
}

export interface CartPricingSummary {
  lines: PricedOrderLine[];
  totalUnits: number;
  subtotalNpr: number;
  shippingNpr: number;
  vatNpr: number;
  totalNpr: number;
  totalMsrpSavingsNpr: number;
  freeShippingRemainingNpr: number;
  moqViolations: MoqViolation[];
  isOrderable: boolean;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  companyId: string;
  companyName: string;
  poNumber: string | null;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus?: PaymentStatus;
  khaltiPidx?: string | null;
  shippingAddress: string;
  shippingCity: string;
  notes: string | null;
  subtotalNpr: number;
  shippingNpr: number;
  vatNpr: number;
  totalNpr: number;
  items: Array<{
    productId: string;
    variantId: string;
    sku: string;
    title: string;
    size: string;
    quantity: number;
    unitPriceNpr: number;
    lineTotalNpr: number;
  }>;
  createdAt: string;
}

export interface QuoteRecord {
  id: string;
  quoteNumber: string;
  companyId: string;
  companyName: string;
  status: QuoteStatus;
  poReference: string | null;
  buyerNotes: string | null;
  adminNotes: string | null;
  validUntil: string | null;
  subtotalNpr: number;
  shippingNpr: number;
  vatNpr: number;
  totalNpr: number;
  items: Array<{
    productId: string;
    variantId: string;
    sku: string;
    title: string;
    size: string;
    quantity: number;
    unitPriceNpr: number;
    lineTotalNpr: number;
  }>;
  createdAt: string;
}

export interface CatalogFilter {
  q?: string;
  category?: string;
  collection?: string;
  era?: string;
  kitType?: string;
  size?: string;
  sort?: 'featured' | 'price_asc' | 'price_desc' | 'moq_asc';
}

export type ApiResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      error: {
        code: 'VALIDATION_ERROR' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'NOT_FOUND' | 'CONFLICT' | 'INTERNAL_ERROR';
        message: string;
        details?: string[];
      };
    };
