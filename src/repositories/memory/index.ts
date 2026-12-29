import { calculateCartPricing } from '@/domain/pricing';
import type {
  CatalogFilter,
  Company,
  CompanyStatus,
  OrderRecord,
  Product,
  QuoteRecord,
} from '@/domain/types';
import { assertTransition, COMPANY_STATUS_TRANSITIONS } from '@/domain/workflow';
import type { CreateOrderInput, CreateQuoteInput } from '@/domain/validation';
import type { CommerceRepositories } from '../ports';
import { SEED_COMPANIES, SEED_ORDERS, SEED_PRODUCTS, SEED_QUOTES } from './seed-data';

interface MemoryStoreState {
  products: Product[];
  companies: Company[];
  orders: OrderRecord[];
  quotes: QuoteRecord[];
  orderSeq: number;
  quoteSeq: number;
}

const globalForStore = globalThis as unknown as {
  __kitlineMemoryStore?: MemoryStoreState;
};

function getStore(): MemoryStoreState {
  if (!globalForStore.__kitlineMemoryStore) {
    globalForStore.__kitlineMemoryStore = {
      products: structuredClone(SEED_PRODUCTS),
      companies: structuredClone(SEED_COMPANIES),
      orders: structuredClone(SEED_ORDERS),
      quotes: structuredClone(SEED_QUOTES),
      orderSeq: 1003,
      quoteSeq: 5002,
    };
  }
  return globalForStore.__kitlineMemoryStore;
}

function applyFilter(products: Product[], filter?: CatalogFilter): Product[] {
  let result = products.filter((p) => p.isActive);

  if (filter?.q) {
    const query = filter.q.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.collection.toLowerCase().includes(query) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(query))
    );
  }

  if (filter?.category && filter.category !== 'all') {
    result = result.filter((p) => p.category.toLowerCase() === filter.category?.toLowerCase());
  }

  if (filter?.collection && filter.collection !== 'all') {
    result = result.filter(
      (p) => p.collection.toLowerCase() === filter.collection?.toLowerCase()
    );
  }

  if (filter?.era && filter.era !== 'all') {
    result = result.filter((p) => p.era === filter.era);
  }

  if (filter?.kitType && filter.kitType !== 'all') {
    result = result.filter((p) => p.kitType.toLowerCase() === filter.kitType?.toLowerCase());
  }

  if (filter?.size && filter.size !== 'all') {
    result = result.filter((p) =>
      p.variants.some((v) => v.size === filter.size && v.stockQty > 0)
    );
  }

  switch (filter?.sort) {
    case 'price_asc':
      return [...result].sort((a, b) => a.baseWholesaleNpr - b.baseWholesaleNpr);
    case 'price_desc':
      return [...result].sort((a, b) => b.baseWholesaleNpr - a.baseWholesaleNpr);
    case 'moq_asc':
      return [...result].sort((a, b) => a.moq - b.moq);
    default:
      return [...result].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }
}

export function createMemoryRepositories(): CommerceRepositories {
  const catalog = {
    async listProducts(filter?: CatalogFilter): Promise<Product[]> {
      return applyFilter(getStore().products, filter);
    },
    async getProductBySlug(slug: string): Promise<Product | null> {
      return getStore().products.find((p) => p.slug === slug && p.isActive) ?? null;
    },
    async getProductMap(): Promise<Map<string, Product>> {
      return new Map(getStore().products.map((p) => [p.id, p]));
    },
  };

  const companies = {
    async listCompanies(): Promise<Company[]> {
      return [...getStore().companies].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async getCompanyById(id: string): Promise<Company | null> {
      return getStore().companies.find((c) => c.id === id) ?? null;
    },
    async updateCompanyStatus(id: string, nextStatus: CompanyStatus): Promise<Company> {
      const store = getStore();
      const target = store.companies.find((c) => c.id === id);
      if (!target) {
        throw new Error(`Company not found: ${id}`);
      }
      assertTransition(
        'company status',
        target.status,
        nextStatus,
        COMPANY_STATUS_TRANSITIONS[target.status]
      );
      target.status = nextStatus;
      if (nextStatus === 'approved' && target.creditLimitNpr === 0) {
        target.creditLimitNpr = 100000;
        target.paymentTermsDays = 15;
      }
      return { ...target };
    },
  };

  const orders = {
    async listOrders(companyId?: string): Promise<OrderRecord[]> {
      const list = getStore().orders;
      const filtered = companyId ? list.filter((o) => o.companyId === companyId) : list;
      return [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async getOrderById(id: string): Promise<OrderRecord | null> {
      return getStore().orders.find((o) => o.id === id) ?? null;
    },
    async createOrder(
      input: CreateOrderInput,
      actor: { companyId: string; companyName: string }
    ): Promise<OrderRecord> {
      const store = getStore();
      const productMap = new Map(store.products.map((p) => [p.id, p]));
      const pricing = calculateCartPricing(input.items, productMap);

      if (!pricing.isOrderable) {
        const msg = pricing.moqViolations
          .map((v) => `${v.title} requires MOQ ${v.requiredMoq} (short ${v.shortfall})`)
          .join('; ');
        throw new Error(msg || 'Order validation failed.');
      }

      const seq = store.orderSeq++;
      const order: OrderRecord = {
        id: `ord-${seq}`,
        orderNumber: `ORD-2026-0${seq}`,
        companyId: actor.companyId,
        companyName: actor.companyName,
        poNumber: input.poNumber?.trim() || null,
        status: 'pending_payment',
        paymentMethod: input.paymentMethod,
        paymentStatus: input.paymentMethod === 'KHALTI' ? 'pending' : 'unpaid',
        khaltiPidx: null,
        shippingAddress: input.shippingAddress,
        shippingCity: input.shippingCity,
        notes: input.notes?.trim() || null,
        subtotalNpr: pricing.subtotalNpr,
        shippingNpr: pricing.shippingNpr,
        vatNpr: pricing.vatNpr,
        totalNpr: pricing.totalNpr,
        items: pricing.lines.map((line) => ({
          productId: line.productId,
          variantId: line.variantId,
          sku: line.sku,
          title: line.title,
          size: line.size,
          quantity: line.quantity,
          unitPriceNpr: line.unitPriceNpr,
          lineTotalNpr: line.lineTotalNpr,
        })),
        createdAt: new Date().toISOString(),
      };

      store.orders.unshift(order);
      return order;
    },
    async recordKhaltiPayment(
      orderId: string,
      pidx: string,
      paid: boolean
    ): Promise<OrderRecord | null> {
      const target = getStore().orders.find((o) => o.id === orderId);
      if (!target) return null;
      target.khaltiPidx = pidx;
      target.paymentStatus = paid ? 'paid' : 'failed';
      if (paid && target.status === 'pending_payment') {
        target.status = 'confirmed';
      }
      return { ...target };
    },
  };

  const quotes = {
    async listQuotes(companyId?: string): Promise<QuoteRecord[]> {
      const list = getStore().quotes;
      const filtered = companyId ? list.filter((q) => q.companyId === companyId) : list;
      return [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async createQuote(
      input: CreateQuoteInput,
      actor: { companyId: string; companyName: string }
    ): Promise<QuoteRecord> {
      const store = getStore();
      const productMap = new Map(store.products.map((p) => [p.id, p]));
      const pricing = calculateCartPricing(input.items, productMap);
      const seq = store.quoteSeq++;
      const validUntilDate = new Date(Date.now() + 14 * 86_400_000).toISOString().slice(0, 10);

      const quote: QuoteRecord = {
        id: `rfq-${seq}`,
        quoteNumber: `RFQ-2026-0${seq}`,
        companyId: actor.companyId,
        companyName: actor.companyName,
        status: 'submitted',
        poReference: input.poReference?.trim() || null,
        buyerNotes: input.buyerNotes?.trim() || null,
        adminNotes: null,
        validUntil: validUntilDate,
        subtotalNpr: pricing.subtotalNpr,
        shippingNpr: pricing.shippingNpr,
        vatNpr: pricing.vatNpr,
        totalNpr: pricing.totalNpr,
        items: pricing.lines.map((line) => ({
          productId: line.productId,
          variantId: line.variantId,
          sku: line.sku,
          title: line.title,
          size: line.size,
          quantity: line.quantity,
          unitPriceNpr: line.unitPriceNpr,
          lineTotalNpr: line.lineTotalNpr,
        })),
        createdAt: new Date().toISOString(),
      };

      store.quotes.unshift(quote);
      return quote;
    },
  };

  return {
    adapter: 'memory',
    catalog,
    companies,
    orders,
    quotes,
  };
}
