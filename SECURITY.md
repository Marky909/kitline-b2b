# Security Policy

## Architectural Security Controls

1. **Server-Side Authority for Money & Inventory**
   - Client-submitted unit prices, discounts, and totals are **never trusted**. Order and quote totals are recomputed server-side and atomically inside PostgreSQL RPCs (`0003_functions.sql`).
2. **Row-Level Security (RLS)**
   - Every tenant-scoped table enables PostgreSQL RLS (`0002_rls_policies.sql`). Buyers can only read/write rows scoped to their own `company_id`.
3. **Role-Based Access Control (RBAC)**
   - Roles (`buyer`, `admin`) live in `public.profiles` and are checked in both Next.js server routes and PostgreSQL RLS policies via `public.is_admin()`.
4. **Input Validation & Injection Protection**
   - All API route inputs are validated strictly with `zod` schemas in `src/domain/validation.ts`.
   - Parameterized queries only via Supabase client / RPCs. No raw SQL interpolation.
5. **Secret Hygiene**
   - `SUPABASE_SERVICE_ROLE_KEY` is strictly server-only and validated via `src/config/env.ts` (never prefixed with `NEXT_PUBLIC_`).
6. **HTTP Security Headers**
   - Baseline security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `next.config.ts`.
7. **Audit Logging**
   - Privileged actions (company approval/suspension, quote pricing overrides, order status transitions) write append-only records to `public.audit_logs`.

## Known Hardening Checklist Before Production Launch

- [ ] Replace placeholder auth session checks in `src/repositories/memory/` (memory mode is for local dev only — enforce `DATA_ADAPTER=supabase` in production).
- [ ] Configure Upstash Redis or edge rate limiting on `/api/auth`, `/api/orders`, `/api/quotes`.
- [ ] Enable Supabase Auth email verification, CAPTCHA (Turnstile), and strong password policies.
- [ ] Implement webhook HMAC verification for payment gateways (eSewa / Khalti / Stripe).
- [ ] Set up automated daily PostgreSQL backups and secret rotation schedule.

## Reporting a Vulnerability

Do not open public issues for security vulnerabilities. Report privately to `security@kitline-b2b.example` with reproduction steps and impact assessment. Target acknowledgment: **48 hours**.
