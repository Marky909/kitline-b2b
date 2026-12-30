# 01 — Product Requirements Document (PRD)

**Document Version:** 1.0  
**Last Updated:** 2026-12-28  
**Target Release:** v0.1.0 (MVP Foundation)

## 1. Vision & Problem Statement

Wholesale buyers (retail boutiques, sports clubs, regional resellers, institutional buyers) often suffer through slow, spreadsheet-driven ordering or clunky legacy B2B portals. Meanwhile, standout retail brands like [retrokitnepal.com](https://www.retrokitnepal.com/) demonstrate how bold, fast, editorial UI improves browsing confidence and mobile conversion.

**Kitline B2B** combines that sharp neo-brutalist streetwear aesthetic with serious B2B commerce engineering: tiered volume pricing, MOQ enforcement, bulk size-run ordering, RFQ negotiations, company approval workflows, and auditable server-side order integrity.

## 2. Target Personas

| Persona | Goals | Pain Points |
| --- | --- | --- |
| **Retail Shop Owner (Buyer)** | Order full size runs quickly at best unit cost; repeat past orders; download VAT invoices | Adding one size at a time; waiting on WhatsApp for wholesale price sheets |
| **Team / Corporate Buyer** | Request custom bulk quotes (RFQ), attach PO numbers, pay via Khalti / COD / bank transfer | No formal quote trail or proforma invoice PDF |
| **Merchandising Admin** | Approve verified businesses, adjust stock/pricing tiers, process orders and quotes | Unverified accounts viewing wholesale rates; stock overselling |

## 3. Functional Requirements

| ID | Priority | Requirement | Acceptance Criteria |
| --- | --- | --- | --- |
| `FR-01` | Must | **Catalog & Faceted Search** | Users can filter products by category/league, era/collection, kit type, size availability, price range, and sort order with URL-synced query parameters. |
| `FR-02` | Must | **Tiered Volume Pricing** | Every product defines quantity breaks (`minQty`..`maxQty` → `unitPrice`). The active tier updates live as total product quantity changes across variants. |
| `FR-03` | Must | **MOQ Enforcement** | Each product specifies a Minimum Order Quantity (`moq`). Checkout rejects line items below MOQ with clear unit deficit messaging. |
| `FR-04` | Must | **Bulk Variant Matrix** | Product detail pages render a matrix of all variants/SKUs (`S`, `M`, `L`, `XL`, `XXL`, etc.) with live stock caps and one-click `Add Run to Order`. |
| `FR-05` | Should | **CSV Quick-Order Import** | Pure parser converts `SKU,QTY` CSV lines into validated order items, aggregating duplicate SKUs and reporting line-level errors. |
| `FR-06` | Must | **Wholesale Onboarding & Approval** | Businesses register with legal name, PAN/VAT ID, contact person, city, and address. New accounts default to `pending` until approved by an admin. |
| `FR-07` | Must | **Cart & Quote (RFQ) Dual Flow** | Buyers can either place an instant PO order or submit their cart as a formal **Request a Quote (RFQ)** with requested target price and notes. |
| `FR-08` | Must | **Atomic Order Creation** | Orders store server-computed unit prices, VAT (13%), freight fee, and immutable line-item snapshots while verifying and decrementing variant stock atomically. |
| `FR-09` | Must | **Buyer Portal & Reorder** | Approved buyers view order history, quote status, printable Proforma/Tax invoices, and can re-add prior order items to their cart. |
| `FR-10` | Must | **Admin Operations Console** | Admins review pending wholesale applications, update company status (`approved`/`suspended`), monitor low-stock SKUs, and transition order/quote states. |
| `FR-11` | Should | **Payment Terms Support** | Supports `KHALTI` (ePayment v2 / sandbox), `COD`, and `BANK_TRANSFER` plus optional buyer PO reference (`NET-30` removed in `v0.4.0`). |
| `FR-12` | Could | **Multi-Currency Display** | Display formatting supports `NPR` (`Rs.`), `USD` (`$`), and `INR` (`₹`). Base ledger remains single-currency (`NPR`). |

## 4. Non-Functional Requirements

| ID | Category | Target |
| --- | --- | --- |
| `NFR-01` | **Security / Isolation** | Zero cross-tenant data leakage; enforced by PostgreSQL RLS policies scoped by `company_id`. |
| `NFR-02` | **Integrity** | All monetary totals & stock checks execute server-side; client prices are ignored. |
| `NFR-03` | **Performance** | Initial storefront LCP `< 2.5s` on 4G; pure Server Components for catalog reads. |
| `NFR-04` | **Responsiveness** | Full usability from `360px` mobile (sticky bottom tab bar) through `1440px+` desktop. |
| `NFR-05` | **Accessibility** | Semantic HTML, keyboard-navigable menus/dialogs (Radix UI), visible focus outlines, WCAG AA text contrast on white/black/lime surfaces. |
| `NFR-06` | **Maintainability** | TypeScript `strict: true`, separated `domain/` logic with unit tests, documented ADRs. |
| `NFR-07` | **Observability** | Structured JSON logging helper (`src/lib/logger.ts`) and `/api/health` readiness endpoint. |
| `NFR-08` | **Portability** | Explicit repository adapter (`DATA_ADAPTER=memory|supabase`) allows local review without external infra. |

## 5. Out of Scope (v0.1.0)

- Live payment gateway redirects/webhooks (stubbed cleanly with payment instruction states pending merchant keys).
- Third-party ERP/accounting sync (QuickBooks, Tally, Zoho Inventory).
- Automated courier label generation (Pathao/Daraz/FedEx API).
- Native iOS/Android binary builds (mobile experience delivered as responsive Web App + PWA manifest).
