import { z } from 'zod';

export const orderItemInputSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  sku: z.string().min(1),
  title: z.string().min(1),
  size: z.string().min(1),
  quantity: z.number().int().min(1).max(10_000),
});

export const createOrderSchema = z.object({
  items: z.array(orderItemInputSchema).min(1, 'Add at least one SKU to submit an order.'),
  poNumber: z.string().max(60).optional(),
  paymentMethod: z.enum(['BANK_TRANSFER', 'COD', 'ESEWA', 'KHALTI', 'NET_30']),
  shippingAddress: z.string().min(5, 'Shipping address is required.').max(250),
  shippingCity: z.string().min(2, 'City is required.').max(80),
  notes: z.string().max(500).optional(),
});

export const createQuoteSchema = z.object({
  items: z.array(orderItemInputSchema).min(1, 'Add at least one SKU to request a quote.'),
  poReference: z.string().max(60).optional(),
  buyerNotes: z.string().max(800).optional(),
});

export const companyRegistrationSchema = z.object({
  legalName: z.string().min(2, 'Legal business name is required.').max(150),
  tradeName: z.string().max(150).optional(),
  taxId: z
    .string()
    .min(5, 'PAN/VAT/Tax ID must be at least 5 characters.')
    .max(40)
    .regex(/^[A-Za-z0-9-]+$/, 'Tax ID may only contain letters, numbers, and hyphens.'),
  contactName: z.string().min(2, 'Contact person name is required.').max(100),
  email: z.string().email('Enter a valid business email address.'),
  phone: z.string().min(7, 'Enter a valid phone number.').max(25),
  city: z.string().min(2, 'City is required.').max(80),
  addressLine: z.string().min(5, 'Street address is required.').max(250),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(100),
});

export const companyStatusUpdateSchema = z.object({
  status: z.enum(['pending', 'approved', 'suspended']),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CreateQuoteInput = z.infer<typeof createQuoteSchema>;
export type CompanyRegistrationInput = z.infer<typeof companyRegistrationSchema>;
