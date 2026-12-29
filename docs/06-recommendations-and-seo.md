# 06 — Recommendation System, Khalti Payment Flow & Subtle SEO

This document explains the three simple, deterministic recommendation algorithms, our **Khalti ePayment v2 + COD** checkout flow, and our built-in (non-invasive, analytics-free) **SEO** implementation — all aligned with the B2B requirements and coursework syllabus.

---

## 1. Simple, Explainable Recommendation System

**Design Goal:** Zero black-box machine learning, zero third-party behavioral tracking, zero cold-start failures. Every recommendation can be explained in one sentence right in the UI and verified with deterministic unit tests in [tests/recommendations.test.ts](../tests/recommendations.test.ts).

Implemented as pure functions in [`src/domain/recommendations.ts`](../src/domain/recommendations.ts):

### Algorithm 1 — Similar Archive Kits (Weighted Attribute Scoring)
- **What it solves:** Helps buyers browsing a specific league or retro era find matching jerseys to build a cohesive rack.
- **How it works:** Scores every other active jersey against the current product using fixed weights:
  - `+3` — Same `category` (league, e.g., `Serie A`, `Premier League`)
  - `+2` — Same `collection` (e.g., `Legends Vault`)
  - `+2` — Same `era` (e.g., `1990s`, `2000s`)
  - `+1` — Same `kitType` (`Home`, `Away`, `Special`)
- **Ranking:** Descending score, tie-broken alphabetically by title. Returns top 3.
- **Complexity:** `O(N log N)` where `N` = active products.

### Algorithm 2 — Comparable Margin Band (Price-Distance Matcher)
- **What it solves:** Wholesale buyers budget by *unit cost* and *retail margin %*. This recommender surfaces jerseys offering nearly identical margin economics.
- **How it works:**
  1. Computes estimated retail margin % for both target and candidate:
     `margin = ((msrp - baseWholesale) / msrp) * 100`
  2. Computes normalized distance:
     `distance = |candidateMargin - targetMargin| * 0.6 + (|candidatePrice - targetPrice| / targetPrice) * 100 * 0.4`
  3. Converts to a similarity score: `100 - distance`, returning the closest 3 jerseys.
- **Complexity:** `O(N log N)`.

### Algorithm 3 — Frequently Ordered Together (Order Co-Occurrence)
- **What it solves:** Market-basket pairing without ML training pipelines — literally counts which jerseys appear together inside past completed/confirmed orders.
- **How it works:**
  1. Iterates non-cancelled `orders` and extracts the distinct set of `productId` values per order.
  2. For every order containing `target.id`, increments `coCounts[otherProductId] += 1`.
  3. Sorts descending by co-occurrence count.
  4. **Cold-start fallback:** If fewer than 3 pairings exist in order history, fills remaining slots with featured jerseys from the same category (then other featured active SKUs).
- **Equivalent SQL Query (for PostgreSQL reporting):**
  ```sql
  select oi2.product_id, count(distinct oi1.order_id) as co_orders
  from public.order_items oi1
  join public.order_items oi2
    on oi1.order_id = oi2.order_id
   and oi2.product_id <> oi1.product_id
  join public.orders o on o.id = oi1.order_id
  where oi1.product_id = $1
    and o.status <> 'cancelled'
  group by oi2.product_id
  order by co_orders desc
  limit 3;
  ```
- **Complexity:** `O(O * K + N log N)` where `O` = orders and `K` = distinct SKUs per order.

---

## 2. Payment Integration — Khalti ePayment v2 + Cash on Delivery (COD)

Implemented in [`src/lib/payments/khalti.ts`](../src/lib/payments/khalti.ts) and API routes:
- `POST /api/payments/khalti/initiate` — Validates approved session & order ownership, converts `NPR → paisa` (`amountNpr * 100`), requests a Khalti `pidx` and `payment_url`.
- `GET /payment/khalti/callback` & `POST /api/payments/khalti/verify` — Performs **server-side lookup verification** (`POST /api/v2/epayment/lookup/`) and verifies BOTH `status === 'Completed'` AND exact paisa amount match before marking `orders.payment_status = 'paid'` and transitioning status to `confirmed`.

> **Safe Local Simulation Mode:** If `KHALTI_SECRET_KEY` is blank in `.env.local`, the service runs an explicit `sandbox_simulation` flow so you can test the full redirect → verify → paid VAT invoice lifecycle locally without merchant credentials. Set `KHALTI_SECRET_KEY` from your Khalti Merchant Dashboard (`dev.khalti.com`) to switch immediately to the real Khalti sandbox/live API.

**Cash on Delivery (COD):** First-class payment option on checkout — creates the order atomically with `payment_status = 'unpaid'` and `status = 'pending_payment'`, ready for courier settlement upon delivery.

---

## 3. Subtle, Analytics-Free SEO Architecture

As required, there are **no Google Analytics, Facebook Pixel, or Twitter tracking scripts** and **no third-party CMS**. Instead, search ranking fundamentals are built directly into Next.js App Router:

1. **Dynamic Metadata API** ([`src/app/product/[slug]/page.tsx`](../src/app/product/%5Bslug%5D/page.tsx)) — Unique `<title>`, `<meta name="description">`, canonical URLs, and OpenGraph tags per jersey.
2. **Structured Data (JSON-LD `Product`)** — Clean machine-readable schema for search engines that **intentionally omits gated wholesale prices** so unauthenticated crawlers index catalog availability/specs without exposing trade rates.
3. **Dynamic XML Sitemap** ([`src/app/sitemap.ts`](../src/app/sitemap.ts)) — Auto-lists `/`, `/shop`, `/wholesale`, `/register`, and every active jersey URL.
4. **Crawler Policy** ([`src/app/robots.ts`](../src/app/robots.ts)) — Allows public storefront pages while disallowing `/admin`, `/account`, `/api`, `/cart`, `/checkout`, and `/payment`.
5. **Semantic HTML & Clean Slugs** — Single `<h1>` per page, clean slug URLs (`/product/ac-milan-2007-athens-retro-home`), and fast Server-Side Rendering (SSR).
