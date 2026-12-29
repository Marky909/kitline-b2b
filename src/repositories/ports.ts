import type {
  CatalogFilter,
  Company,
  CompanyStatus,
  OrderRecord,
  QuoteRecord,
  Product,
} from '@/domain/types';
import type { CreateOrderInput, CreateQuoteInput } from '@/domain/validation';

export interface CatalogRepository {
  listProducts(filter?: CatalogFilter): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getProductMap(): Promise<Map<string, Product>>;
}

export interface CompanyRepository {
  listCompanies(): Promise<Company[]>;
  getCompanyById(id: string): Promise<Company | null>;
  updateCompanyStatus(id: string, nextStatus: CompanyStatus): Promise<Company>;
}

export interface OrderRepository {
  listOrders(companyId?: string): Promise<OrderRecord[]>;
  getOrderById(id: string): Promise<OrderRecord | null>;
  createOrder(
    input: CreateOrderInput,
    actor: { companyId: string; companyName: string }
  ): Promise<OrderRecord>;
  recordKhaltiPayment(
    orderId: string,
    pidx: string,
    paid: boolean
  ): Promise<OrderRecord | null>;
}

export interface QuoteRepository {
  listQuotes(companyId?: string): Promise<QuoteRecord[]>;
  createQuote(
    input: CreateQuoteInput,
    actor: { companyId: string; companyName: string }
  ): Promise<QuoteRecord>;
}

export interface CommerceRepositories {
  adapter: 'memory' | 'supabase';
  catalog: CatalogRepository;
  companies: CompanyRepository;
  orders: OrderRepository;
  quotes: QuoteRepository;
}
