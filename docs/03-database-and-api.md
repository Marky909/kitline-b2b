# 03 — Database Schema, RLS & API Specification

**Related Migrations:**
- [0001_initial_schema.sql](../supabase/migrations/0001_initial_schema.sql)
- [0002_rls_policies.sql](../supabase/migrations/0002_rls_policies.sql)
- [0003_functions.sql](../supabase/migrations/0003_functions.sql)
- [seed.sql](../supabase/seed.sql)

## 1. Entity-Relationship Diagram

```mermaid
erDiagram
    COMPANIES ||--o{ PROFILES : employs
    COMPANIES ||--o{ ORDERS : places
    COMPANIES ||--o{ QUOTES : requests
    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRICE_TIERS : defines
    ORDERS ||--o{ ORDER_ITEMS : contains
    QUOTES ||--o{ QUOTE_ITEMS : contains
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : references
    PRODUCT_VARIANTS ||--o{ QUOTE_ITEMS : references

    COMPANIES {
        uuid id PK
        text legal_name
        text tax_id
        text city
        company_status status
        int credit_limit_npr
    }
    PROFILES {
        uuid id PK
        uuid company_id FK
        text full_name
        user_role role
    }
    PRODUCTS {
        uuid id PK
        text slug UK
        text title
        text category
        int moq
        numeric base_wholesale_price
        boolean is_active
    }
    PRODUCT_VARIANTS {
        uuid id PK
        uuid product_id FK
        text sku UK
        text size
        int stock_qty
    }
    PRICE_TIERS {
        uuid id PK
        uuid product_id FK
        int min_qty
        int max_qty
        numeric unit_price
    }
    QUOTES {
        uuid id PK
        text quote_number UK
        uuid company_id FK
        quote_status status
        numeric total_amount
    }
    ORDERS {
        uuid id PK
        text order_number UK
        uuid company_id FK
        text po_number
        order_status status
        payment_method payment_method
        numeric total_amount
    }
```

## 2. Core Status Enums

- `user_role`: `buyer` | `admin`
- `company_status`: `pending` | `approved` | `suspended`
- `quote_status`: `draft` | `submitted` | `under_review` | `quoted` | `accepted` | `rejected` | `expired` | `converted`
- `order_status`: `pending_payment` | `confirmed` | `processing` | `shipped` | `delivered` | `cancelled`
- `payment_method` (active on new orders): `KHALTI` | `COD` | `BANK_TRANSFER` *(legacy enum retains `ESEWA` / `NET_30` for historical DB compatibility only; `NET_30` removed from app checkout & validation in `v0.4.0`)*

## 3. Row-Level Security (RLS) Policy Matrix

| Table | Guest | Buyer (Own Company) | Buyer (Other Company) | Admin |
| --- | --- | --- | --- | --- |
| `products` (active) | SELECT | SELECT | SELECT | ALL |
| `product_variants` | SELECT | SELECT | SELECT | ALL |
| `price_tiers` | Deny (or gated) | SELECT (if approved) | — | ALL |
| `companies` | Deny | SELECT / UPDATE limited | Deny | ALL |
| `profiles` | Deny | SELECT own | Deny | ALL |
| `quotes` & `quote_items` | Deny | SELECT / INSERT own | Deny | ALL |
| `orders` & `order_items` | Deny | SELECT own | Deny | ALL |
| `audit_logs` | Deny | Deny | Deny | SELECT only |

*Note: Orders are created via atomic `SECURITY DEFINER` RPC `submit_order_from_cart` so stock decrement and server-side price recalculation cannot be tampered with by clients.*

## 4. REST API Contract Summary

All JSON responses follow a uniform envelope:
```json
// Success
{ "ok": true, "data": { ... } }

// Error
{ "ok": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [...] } }
```

| Method & Path | Auth | Purpose |
| --- | --- | --- |
| `GET /api/health` | Public | Liveness/readiness probe including active `DATA_ADAPTER` |
| `GET /api/products` | Public | Filtered/sorted catalog (`category`, `era`, `kitType`, `size`, `q`, `sort`) |
| `GET /api/products/[slug]` | Public | Full product detail with variants and volume price tiers |
| `POST /api/quotes` | Approved Buyer | Submit an RFQ from validated SKU quantities & target notes |
| `POST /api/orders` | Approved Buyer | Submit PO order; recomputes tier prices, MOQ, VAT (13%), freight |
| `POST /api/admin/companies/[id]/status` | Admin | Transition buyer company status (`approved` / `suspended`) + audit log |
| `POST /api/admin/products` | Admin | Create new jersey with auto-generated 6 bulk price tiers & S–XXL variants |
| `GET /api/admin/products/[id]` | Admin | Fetch single jersey record with all price tiers & variant stock |
| `PATCH /api/admin/products/[id]` | Admin | Update jersey fields, price tiers, variant stock, reorder levels & flags |
| `DELETE /api/admin/products/[id]` | Admin | Hard-delete unreferenced jersey or auto-archive (`is_active=false`) if ordered |
| `POST /api/admin/products/[id]/image` | Admin | Upload jersey photo (`JPG`/`PNG`/`WEBP`, ≤ 5 MB) to Supabase Storage `product-images` |

## 5. Pricing Calculation Formula

For each distinct `productId` in a cart:
1. Sum quantities across **all variants (sizes)** of that product: `Q_product = sum(variantQty)`.
2. Enforce `Q_product >= product.moq`.
3. Select the highest `price_tiers` row where `min_qty <= Q_product` (and `max_qty IS NULL OR Q_product <= max_qty`).
4. `lineSubtotal = Q_product * activeUnitPrice`.
5. `subtotal = sum(lineSubtotal)`.
6. `shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD_NPR ? 0 : STANDARD_SHIPPING_NPR`.
7. `vatAmount = roundCurrency(subtotal * 0.13)` (configurable Nepal VAT rate).
8. `grandTotal = subtotal + shippingFee + vatAmount`.
