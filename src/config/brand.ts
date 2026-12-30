export const BRAND_CONFIG = {
  name: 'RETROKIT B2B',
  slug: 'retrokit-b2b',
  tagline: 'WHOLESALE RETRO JERSEY SUPPLY',
  heroBadge: 'VERIFIED B2B JERSEY WHOLESALE',
  heroHeadline: ['STOCK THE', 'GLORY', 'DAYS.'],
  heroCopy:
    'Built for retail shops, clubs, and regional distributors. Register your business to unlock 6-tier bulk pricing (10 to 1,000+ pcs), instant size-run ordering, Khalti & COD settlement, and official VAT invoices.',
  marqueeItems: [
    '6-TIER BULK PRICING: 10 TO 1,000+ PCS',
    'VERIFIED WHOLESALE ACCOUNTS ONLY',
    'KHALTI & CASH ON DELIVERY',
    'BULK SIZE-RUN MATRIX',
    'OFFICIAL VAT INVOICES',
    'FREE FREIGHT OVER NPR 50,000',
  ],
  headquarters: 'Kathmandu, Nepal',
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? 'markdangal5858@gmail.com',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '9779845675657',
  whatsappDisplay: '+977 9845675657',
} as const;
