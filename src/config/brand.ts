export const BRAND_CONFIG = {
  name: 'KITLINE B2B',
  tagline: 'WHOLESALE ARCHIVE & TEAMWEAR SUPPLY',
  heroBadge: 'VERIFIED B2B WHOLESALE PORTAL',
  heroHeadline: ['STOCK THE', 'GLORY', 'DAYS.'],
  heroCopy:
    'Built for retail boutiques, clubs, and regional distributors. Live volume pricing tiers, instant size-run ordering, VAT invoices, and nationwide dispatch.',
  marqueeItems: [
    'MOQ FROM 10 UNITS',
    'TIERED MARGINS UP TO 45%',
    'BULK SIZE-RUN MATRIX',
    'OFFICIAL VAT INVOICES',
    'NET-30 FOR VERIFIED PARTNERS',
    'FREE FREIGHT OVER NPR 50,000',
  ],
  headquarters: 'Kathmandu & Chitwan, Nepal',
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? 'wholesale@kitline-b2b.example',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '9779800000000',
} as const;
