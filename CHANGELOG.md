# Changelog

All notable changes to **Kitline B2B Commerce Platform** are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Real eSewa v2 & Khalti server-side payment verification webhooks
- PDF server rendering for tax invoices (`@react-pdf/renderer` or Playwright print route)
- Multi-currency FX rate sync cron & regional tax profiles
- Playwright end-to-end tests in CI against ephemeral Supabase stack
- Multi-warehouse inventory allocation and partial shipment tracking

## [0.4.0] - 2026-12-30

### Changed
- **Removed `NET-30` Payment Gateway** from checkout, config (`src/config/commerce.ts`), footer pills, wholesale terms, buyer portal summary, and order validation (`src/domain/validation.ts`). Historical PostgreSQL enum value remains read-only so past orders stay intact.
- **Updated Trade Support Contact Info** across `src/config/brand.ts`, clickable footer links, `.env.example`, and Vercel production env vars:
  - Email: `markdangal5858@gmail.com`
  - WhatsApp: `+977 9845675657` (`https://wa.me/9779845675657`)
  - Location: `Kathmandu, Nepal`
- **Hidden Suspended Accounts**: `/admin` automatically hides suspended wholesale accounts from the active partner table (keeping records in PostgreSQL for historical order integrity) and requires confirmation before suspending.
- **Checkout Payment Grid**: Updated 3-option payment selector (`Khalti`, `COD`, `Bank Transfer`) to a balanced 3-column desktop grid.

### Added
- **Full Admin Product CRUD** via `/admin`:
  - `GET /api/admin/products/[id]` — Fetch full jersey record with all 6 tiers & variants.
  - `PATCH /api/admin/products/[id]` — Edit title, slug, subtitle, description, fabric spec, category, collection, era, kit type, MOQ, lead time, MSRP, base wholesale rate, active/featured flags, all 6 `price_tiers` (with 1-click recalculation), and per-size `product_variants` stock & reorder levels.
  - `DELETE /api/admin/products/[id]` — Permanently delete unreferenced jerseys; automatically archive (`is_active = false`) jerseys linked to historical orders/quotes to preserve VAT invoices.
  - New UI components: `ProductEditorModal` (scrollable 3-tab modal) and `ProductDeleteButton`.

### Security
- **Strict Admin RBAC UI & Route Gating**: `src/app/layout.tsx` resolves session role server-side and hides the `ADMIN` nav tab from wholesale (`buyer`) accounts and guests. `src/app/admin/page.tsx` enforces server-side `actor.role === 'admin'` and renders an Access Denied panel with zero product management buttons or admin tables for non-admins.

### Fixed
- Fixed desktop header currency `<select>` chevron wrapping using `appearance-none` and a positioned `ChevronDown` icon.
- Added mobile scroll constraint (`max-h-[90vh] overflow-y-auto`) to `ProductImageEditor` and `ProductEditorModal`.
- Fixed stale closure state reset in `AdminAddProductForm`.
- Updated `tests/validation.test.ts` to assert `NET_30` is rejected on new orders while `KHALTI`, `COD`, and `BANK_TRANSFER` pass.

## [0.3.0] - 2026-12-29

### Added
- Live production deployment on Vercel: **https://kitline-b2b.vercel.app** linked to `Marky909/kitline-b2b`.
- Live Supabase Auth onboarding (`0005_onboarding_trigger.sql`), login/signup flows, and sign-out button.
- Catalog expanded to **12 jerseys (60 SKUs, 72 bulk price tiers)** across 6 leagues with **9 studio flat-lay jersey photos** (`0006_product_images_and_catalog.sql`).
- Collection & Kit Type filters on `/shop` and active catalog media table on `/admin`.
- Merged overlapping `public.profiles` UPDATE RLS policies (`0004_merge_profiles_update_policy.sql`).

### Security
- Upgraded Next.js to **`15.5.31`** (resolving `CVE-2025-66478`).
- Locked down RLS helper functions inside non-exposed `private` schema with publishable API keys & `getClaims()` middleware.

## [0.2.0] - 2026-12-29

### Changed
- Rebranded platform to **RetroKit B2B** (`src/config/brand.ts`).
- Expanded Alibaba-style variable bulk pricing to **6 purely quantity-based tiers**: `10 / 50 / 100 / 200 / 500 / 1,000+` pcs.
- Enforced **fully gated wholesale pricing**: guests browse catalog specs & MOQ while tier prices and Bulk Matrix unlock only for admin-approved trade accounts.

### Added
- **Khalti ePayment v2** integration (`src/lib/payments/khalti.ts`, `/api/payments/khalti/initiate`, `/api/payments/khalti/verify`, `/payment/khalti/callback`) alongside required **Cash on Delivery (COD)**.
- **3 Explainable Rule-Based Recommenders** (`src/domain/recommendations.ts`): *Similar Archive Kits*, *Comparable Margin Band*, and *Frequently Ordered Together* (with unit tests and cold-start fallback).
- **Subtle, Analytics-Free SEO**: Dynamic Next.js `metadata`, JSON-LD `Product` structured data (omitting gated prices), `src/app/sitemap.ts`, and `src/app/robots.ts`.
- **Documentation**: Added [docs/06-recommendations-and-seo.md](./docs/06-recommendations-and-seo.md) and expanded README with coursework syllabus alignment.

## [0.1.0] - 2026-12-28

### Added
- **SDLC Documentation Suite** (`docs/00-index.md` through `docs/05-sdlc-and-testing.md`) and Architecture Decision Records (`ADR-0001` to `ADR-0004`).
- **Governance Files**: `CONTRIBUTING.md`, `SECURITY.md`, `.github/workflows/ci.yml`, `.github/pull_request_template.md`, `.editorconfig`.
- **Database & RLS**: PostgreSQL schema migration (`0001_initial_schema.sql`), strict Row-Level Security policies (`0002_rls_policies.sql`), atomic RPCs (`0003_functions.sql`), and realistic B2B seed data (`seed.sql`).
- **Domain Engine** (`src/domain/`): Pure TypeScript modules for tiered volume pricing, MOQ validation, order/quote finite state machines, CSV quick-order parsing, and Zod validation schemas.
- **Repository Layer** (`src/repositories/`): Typed port interfaces with both Supabase SSR and explicit in-memory demo adapters.
- **Neo-Brutalist B2B Design System**: `#FFFFFF` / `#000000` / `#D4FF00` palette, `0px` radii, `2px` solid borders, `Oswald` + `Space Mono` fonts, connected nav tabs, marquee banner, sticky mobile tab bar.
- **Core Pages & API Routes**: Storefront (`/`), Filterable Catalog (`/shop`), Bulk Variant Matrix PDP (`/product/[slug]`), Wholesale Guide (`/wholesale`), Auth/Onboarding (`/login`, `/register`), Cart & RFQ Checkout (`/cart`, `/checkout`), Buyer Portal (`/account`, `/account/orders`, `/account/orders/[id]`, `/account/quotes`), Admin Console (`/admin`), and REST API endpoints (`/api/health`, `/api/products`, `/api/products/[slug]`, `/api/quotes`, `/api/orders`, `/api/admin/companies/[id]/status`).
- **Automated Tests**: Vitest unit tests covering pricing tiers, MOQ rules, state machine transitions, CSV parser, and Zod validation.
