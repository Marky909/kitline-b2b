import { createSupabaseServerClient } from '@/lib/supabase/server';
import type {
  CatalogFilter,
  Company,
  CompanyStatus,
  OrderRecord,
  PriceTier,
  Product,
  ProductVariant,
  QuoteRecord,
} from '@/domain/types';
import { calculateCartPricing } from '@/domain/pricing';
import type { CreateOrderInput, CreateQuoteInput } from '@/domain/validation';
import type { CommerceRepositories } from '../ports';

interface DbVariantRow {
  id: string;
  product_id: string;
  sku: string;
  size: string;
  colorway: string;
  stock_qty: number;
  reorder_level: number;
  weight_grams: number;
}

interface DbTierRow {
  id: string;
  label: string;
  min_qty: number;
  max_qty: number | null;
  unit_price_npr: number | string;
}

interface DbProductRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  collection: string;
  era: string;
  kit_type: string;
  fabric_spec: string;
  msrp_npr: number | string;
  base_wholesale_npr: number | string;
  moq: number;
  lead_time_days: number;
  badges: string[];
  image_url: string | null;
  is_featured: boolean;
  is_active: boolean;
  product_variants?: DbVariantRow[];
  price_tiers?: DbTierRow[];
}

function mapProduct(row: DbProductRow): Product {
  const variants: ProductVariant[] = (row.product_variants ?? []).map((v) => ({
    id: v.id,
    productId: v.product_id,
    sku: v.sku,
    size: v.size,
    colorway: v.colorway,
    stockQty: v.stock_qty,
    reorderLevel: v.reorder_level,
    weightGrams: v.weight_grams,
  }));

  const priceTiers: PriceTier[] = (row.price_tiers ?? [])
    .map((t) => ({
      id: t.id,
      label: t.label,
      minQty: t.min_qty,
      maxQty: t.max_qty,
      unitPriceNpr: Number(t.unit_price_npr),
    }))
    .sort((a, b) => a.minQty - b.minQty);

  const initials = row.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase();

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    category: row.category,
    collection: row.collection,
    era: row.era,
    kitType: row.kit_type,
    fabricSpec: row.fabric_spec,
    msrpNpr: Number(row.msrp_npr),
    baseWholesaleNpr: Number(row.base_wholesale_npr),
    moq: row.moq,
    leadTimeDays: row.lead_time_days,
    badges: row.badges ?? [],
    accentColor: '#0A0A0A',
    monogram: initials || 'KIT',
    imageUrl: row.image_url ?? null,
    isFeatured: row.is_featured,
    isActive: row.is_active,
    variants,
    priceTiers,
  };
}

export function createSupabaseRepositories(): CommerceRepositories {
  const catalog = {
    async listProducts(filter?: CatalogFilter): Promise<Product[]> {
      const supabase = await createSupabaseServerClient();
      let query = supabase
        .from('products')
        .select('*, product_variants(*), price_tiers(*)')
        .eq('is_active', true);

      if (filter?.category && filter.category !== 'all') {
        query = query.eq('category', filter.category);
      }
      if (filter?.collection && filter.collection !== 'all') {
        query = query.eq('collection', filter.collection);
      }
      if (filter?.era && filter.era !== 'all') {
        query = query.eq('era', filter.era);
      }
      if (filter?.kitType && filter.kitType !== 'all') {
        query = query.eq('kit_type', filter.kitType);
      }

      const { data, error } = await query;
      if (error) {
        throw new Error(`Failed to fetch products: ${error.message}`);
      }

      let products = ((data ?? []) as DbProductRow[]).map(mapProduct);
      if (filter?.q) {
        const needle = filter.q.toLowerCase();
        products = products.filter(
          (p) =>
            p.title.toLowerCase().includes(needle) ||
            p.category.toLowerCase().includes(needle) ||
            p.variants.some((v) => v.sku.toLowerCase().includes(needle))
        );
      }
      if (filter?.size && filter.size !== 'all') {
        products = products.filter((p) =>
          p.variants.some((v) => v.size === filter.size && v.stockQty > 0)
        );
      }
      return products;
    },

    async getProductBySlug(slug: string): Promise<Product | null> {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase
        .from('products')
        .select('*, product_variants(*), price_tiers(*)')
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle();

      if (error) {
        throw new Error(`Failed to fetch product "${slug}": ${error.message}`);
      }
      return data ? mapProduct(data as DbProductRow) : null;
    },

    async getProductMap(): Promise<Map<string, Product>> {
      const list = await catalog.listProducts();
      return new Map(list.map((p) => [p.id, p]));
    },
  };

  const companies = {
    async listCompanies(): Promise<Company[]> {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase
        .from('companies')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(`Failed to list companies: ${error.message}`);
      }

      return (data ?? []).map((row) => ({
        id: row.id as string,
        legalName: row.legal_name as string,
        tradeName: (row.trade_name as string | null) ?? null,
        taxId: row.tax_id as string,
        email: row.email as string,
        phone: row.phone as string,
        city: row.city as string,
        addressLine: row.address_line as string,
        status: row.status as CompanyStatus,
        creditLimitNpr: Number(row.credit_limit_npr),
        paymentTermsDays: Number(row.payment_terms_days),
        createdAt: row.created_at as string,
      }));
    },

    async getCompanyById(id: string): Promise<Company | null> {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase
        .from('companies')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (error) {
        throw new Error(`Failed to load company: ${error.message}`);
      }
      if (!data) return null;
      return {
        id: data.id as string,
        legalName: data.legal_name as string,
        tradeName: (data.trade_name as string | null) ?? null,
        taxId: data.tax_id as string,
        email: data.email as string,
        phone: data.phone as string,
        city: data.city as string,
        addressLine: data.address_line as string,
        status: data.status as CompanyStatus,
        creditLimitNpr: Number(data.credit_limit_npr),
        paymentTermsDays: Number(data.payment_terms_days),
        createdAt: data.created_at as string,
      };
    },

    async updateCompanyStatus(id: string, nextStatus: CompanyStatus): Promise<Company> {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase
        .from('companies')
        .update({ status: nextStatus })
        .eq('id', id)
        .select('*')
        .single();

      if (error) {
        throw new Error(`Failed to update company status: ${error.message}`);
      }

      return {
        id: data.id as string,
        legalName: data.legal_name as string,
        tradeName: (data.trade_name as string | null) ?? null,
        taxId: data.tax_id as string,
        email: data.email as string,
        phone: data.phone as string,
        city: data.city as string,
        addressLine: data.address_line as string,
        status: data.status as CompanyStatus,
        creditLimitNpr: Number(data.credit_limit_npr),
        paymentTermsDays: Number(data.payment_terms_days),
        createdAt: data.created_at as string,
      };
    },
  };

  const orders = {
    async listOrders(companyId?: string): Promise<OrderRecord[]> {
      const supabase = await createSupabaseServerClient();
      let query = supabase
        .from('orders')
        .select('*, companies(legal_name), order_items(*)')
        .order('created_at', { ascending: false });

      if (companyId) {
        query = query.eq('company_id', companyId);
      }

      const { data, error } = await query;
      if (error) {
        throw new Error(`Failed to list orders: ${error.message}`);
      }

      return (data ?? []).map((row) => ({
        id: row.id as string,
        orderNumber: row.order_number as string,
        companyId: row.company_id as string,
        companyName: ((row.companies as { legal_name?: string } | null)?.legal_name) ?? 'Wholesale Partner',
        poNumber: (row.po_number as string | null) ?? null,
        status: row.status as OrderRecord['status'],
        paymentMethod: row.payment_method as OrderRecord['paymentMethod'],
        paymentStatus: (row.payment_status as OrderRecord['paymentStatus']) ?? 'unpaid',
        khaltiPidx: (row.khalti_pidx as string | null) ?? null,
        shippingAddress: row.shipping_address as string,
        shippingCity: row.shipping_city as string,
        notes: (row.notes as string | null) ?? null,
        subtotalNpr: Number(row.subtotal_npr),
        shippingNpr: Number(row.shipping_npr),
        vatNpr: Number(row.vat_npr),
        totalNpr: Number(row.total_npr),
        createdAt: row.created_at as string,
        items: ((row.order_items as Array<Record<string, unknown>>) ?? []).map((item) => ({
          productId: item.product_id as string,
          variantId: item.variant_id as string,
          sku: item.sku_snapshot as string,
          title: item.title_snapshot as string,
          size: item.size_snapshot as string,
          quantity: Number(item.quantity),
          unitPriceNpr: Number(item.unit_price_npr),
          lineTotalNpr: Number(item.line_total_npr),
        })),
      }));
    },

    async getOrderById(id: string): Promise<OrderRecord | null> {
      const list = await orders.listOrders();
      return list.find((o) => o.id === id) ?? null;
    },

    async createOrder(input: CreateOrderInput): Promise<OrderRecord> {
      const supabase = await createSupabaseServerClient();
      const rpcItems = input.items.map((item) => ({
        variant_id: item.variantId,
        quantity: item.quantity,
      }));

      const { data: orderId, error } = await supabase.rpc('submit_order_from_cart', {
        p_items: rpcItems,
        p_po_number: input.poNumber ?? null,
        p_payment_method: input.paymentMethod,
        p_shipping_address: input.shippingAddress,
        p_shipping_city: input.shippingCity,
        p_notes: input.notes ?? null,
      });

      if (error) {
        throw new Error(error.message);
      }

      const created = await orders.getOrderById(orderId as string);
      if (!created) {
        throw new Error('Order created but could not be reloaded.');
      }
      return created;
    },

    async recordKhaltiPayment(
      orderId: string,
      pidx: string,
      paid: boolean
    ): Promise<OrderRecord | null> {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase
        .from('orders')
        .update({
          khalti_pidx: pidx,
          payment_status: paid ? 'paid' : 'failed',
          ...(paid ? { status: 'confirmed', paid_at: new Date().toISOString() } : {}),
        })
        .eq('id', orderId);

      if (error) {
        throw new Error(`Failed to record Khalti payment: ${error.message}`);
      }
      return orders.getOrderById(orderId);
    },
  };

  const quotes = {
    async listQuotes(companyId?: string): Promise<QuoteRecord[]> {
      const supabase = await createSupabaseServerClient();
      let query = supabase
        .from('quotes')
        .select('*, companies(legal_name), quote_items(*)')
        .order('created_at', { ascending: false });

      if (companyId) {
        query = query.eq('company_id', companyId);
      }

      const { data, error } = await query;
      if (error) {
        throw new Error(`Failed to list quotes: ${error.message}`);
      }

      return (data ?? []).map((row) => ({
        id: row.id as string,
        quoteNumber: row.quote_number as string,
        companyId: row.company_id as string,
        companyName: ((row.companies as { legal_name?: string } | null)?.legal_name) ?? 'Wholesale Partner',
        status: row.status as QuoteRecord['status'],
        poReference: (row.po_reference as string | null) ?? null,
        buyerNotes: (row.buyer_notes as string | null) ?? null,
        adminNotes: (row.admin_notes as string | null) ?? null,
        validUntil: (row.valid_until as string | null) ?? null,
        subtotalNpr: Number(row.subtotal_npr),
        shippingNpr: Number(row.shipping_npr),
        vatNpr: Number(row.vat_npr),
        totalNpr: Number(row.total_npr),
        createdAt: row.created_at as string,
        items: ((row.quote_items as Array<Record<string, unknown>>) ?? []).map((item) => ({
          productId: item.product_id as string,
          variantId: item.variant_id as string,
          sku: item.sku_snapshot as string,
          title: item.title_snapshot as string,
          size: item.size_snapshot as string,
          quantity: Number(item.quantity),
          unitPriceNpr: Number(item.unit_price_npr),
          lineTotalNpr: Number(item.line_total_npr),
        })),
      }));
    },

    async createQuote(
      input: CreateQuoteInput,
      actor: { companyId: string; companyName: string }
    ): Promise<QuoteRecord> {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('Authentication required to submit a quote.');
      }

      const productMap = await catalog.getProductMap();
      const pricing = calculateCartPricing(input.items, productMap);
      const { data: quoteNumber, error: seqError } = await supabase.rpc('next_document_number', {
        p_prefix: 'RFQ',
      });
      if (seqError) {
        throw new Error(seqError.message);
      }

      const { data: created, error } = await supabase
        .from('quotes')
        .insert({
          quote_number: quoteNumber as string,
          company_id: actor.companyId,
          requested_by: user.id,
          status: 'submitted',
          po_reference: input.poReference ?? null,
          buyer_notes: input.buyerNotes ?? null,
          subtotal_npr: pricing.subtotalNpr,
          shipping_npr: pricing.shippingNpr,
          vat_npr: pricing.vatNpr,
          total_npr: pricing.totalNpr,
        })
        .select('*')
        .single();

      if (error) {
        throw new Error(error.message);
      }

      const itemsPayload = pricing.lines.map((line) => ({
        quote_id: created.id as string,
        product_id: line.productId,
        variant_id: line.variantId,
        sku_snapshot: line.sku,
        title_snapshot: line.title,
        size_snapshot: line.size,
        quantity: line.quantity,
        unit_price_npr: line.unitPriceNpr,
        line_total_npr: line.lineTotalNpr,
      }));

      const { error: itemsError } = await supabase.from('quote_items').insert(itemsPayload);
      if (itemsError) {
        throw new Error(itemsError.message);
      }

      return {
        id: created.id as string,
        quoteNumber: created.quote_number as string,
        companyId: actor.companyId,
        companyName: actor.companyName,
        status: 'submitted',
        poReference: input.poReference ?? null,
        buyerNotes: input.buyerNotes ?? null,
        adminNotes: null,
        validUntil: null,
        subtotalNpr: pricing.subtotalNpr,
        shippingNpr: pricing.shippingNpr,
        vatNpr: pricing.vatNpr,
        totalNpr: pricing.totalNpr,
        createdAt: created.created_at as string,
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
      };
    },
  };

  return {
    adapter: 'supabase',
    catalog,
    companies,
    orders,
    quotes,
  };
}
