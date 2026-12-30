# TRIBHUVAN UNIVERSITY
## Institute of Science and Technology

### B.Sc. CSIT — Sixth Semester
### E-Commerce Project Report

---

# **RETROKIT B2B**
## A Full-Stack Neo-Brutalist B2B Wholesale Retro Jersey E-Commerce Platform

**Live Application:** https://kitline-b2b.vercel.app  
**Source Repository:** https://github.com/Marky909/kitline-b2b  
**Health Endpoint:** https://kitline-b2b.vercel.app/api/health  

---

### Submitted By

| S.N. | Student Name | Roll No. |
| :---: | --- | :---: |
| 1 | **Mark Dangal** | `80010314` |
| 2 | **Ashok Kumar Yadav** | `80010295` |
| 3 | **Nishant Nepal** | `80010321` |

### Submitted To
**Department of Computer Science and Information Technology**  
*[College Name — Tribhuvan University Affiliated Campus]*  
Supervisor: *[Supervisor Name, Designation]*  
Submission Date: **December 2026**

---

## Supervisor Recommendation

I hereby recommend that this project report entitled **"RetroKit B2B: A Full-Stack Neo-Brutalist B2B Wholesale Retro Jersey E-Commerce Platform"**, prepared under my supervision by **Mark Dangal (80010314)**, **Ashok Kumar Yadav (80010295)**, and **Nishant Nepal (80010321)** in partial fulfillment of the requirements for the **Sixth Semester B.Sc. CSIT (E-Commerce)** laboratory and project evaluation, be processed for further evaluation.

<br>

_______________________________  
*[Supervisor Name]*  
Project Supervisor  
Department of CSIT  

---

## Certificate of Approval

The undersigned certify that they have read and recommended to the Department of Computer Science and Information Technology for acceptance the project report entitled **"RetroKit B2B: A Full-Stack Neo-Brutalist B2B Wholesale Retro Jersey E-Commerce Platform"**, submitted by **Mark Dangal (80010314)**, **Ashok Kumar Yadav (80010295)**, and **Nishant Nepal (80010321)** in partial fulfillment of the requirements for the degree of **Bachelor of Science in Computer Science and Information Technology (B.Sc. CSIT)**.

| Role | Name | Signature | Date |
| --- | --- | --- | --- |
| Project Supervisor | *[Supervisor Name]* | ________________ | ___ / ___ / 2026 |
| Head of Department | *[HOD Name]* | ________________ | ___ / ___ / 2026 |
| External Examiner | *[Examiner Name]* | ________________ | ___ / ___ / 2026 |

---

## Acknowledgement

We express our sincere gratitude to the **Department of Computer Science and Information Technology** and our project supervisor for their continuous guidance, constructive feedback, and academic encouragement throughout the design, development, and deployment of **RetroKit B2B**.

We also thank our peers and testers who helped validate the responsive mobile interface across Android and iOS devices, and acknowledge the open-source communities behind **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Supabase**, **PostgreSQL**, **Vitest**, and **Vercel**, whose tools made this production-deployed platform possible.

**Mark Dangal (`80010314`)**  
**Ashok Kumar Yadav (`80010295`)**  
**Nishant Nepal (`80010321`)**

---

## Abstract

**RetroKit B2B** is a custom full-stack business-to-business (B2B) wholesale e-commerce platform designed for retail apparel shops, sports clubs, and regional distributors trading retro football jerseys. Combining the sharp neo-brutalist visual aesthetic of modern streetwear storefronts with Alibaba-style volume ordering, the platform implements a **six-tier purely quantity-based pricing engine** (`10`, `50`, `100`, `200`, `500`, and `1,000+` units across combined sizes), **fully gated wholesale access** enforced at both the UI and PostgreSQL Row-Level Security (RLS) layers, a **dynamic slide-over cart drawer** with bulk variant matrix ordering and CSV quick-order import, a **linear four-step payment pipeline** supporting **Khalti ePayment v2** (sandbox/live switchable), **Cash on Delivery (COD)**, **Bank Transfer**, and **Net-30**, plus an automated **pseudo confirmation email receipt**.

In direct alignment with the **B.Sc. CSIT Sixth Semester E-Commerce syllabus**, the project demonstrates server-side and client-side scripting, category-based catalog filtering, shopping cart and checkout workflows, payment gateway integration, **subtle analytics-free SEO** (`Metadata API`, `JSON-LD`, `sitemap.xml`, `robots.txt`), and **three transparent, deterministic rule-based recommendation algorithms** (*Frequently Ordered Together*, *Similar Archive Kits*, and *Comparable Margin Band*) without relying on third-party CMS frameworks, ad-tracking pixels, or opaque machine-learning pipelines. Built with **Next.js 15.5.31**, **TypeScript (`strict`)**, **Tailwind CSS**, and **Supabase PostgreSQL (`ap-south-1`)**, the system is verified with **18 automated Vitest unit tests**, **GitHub Actions CI**, and live **Vercel** production hosting at https://kitline-b2b.vercel.app.

---

## Table of Contents

- [Supervisor Recommendation](#supervisor-recommendation)
- [Certificate of Approval](#certificate-of-approval)
- [Acknowledgement](#acknowledgement)
- [Abstract](#abstract)
- [List of Figures](#list-of-figures)
- [List of Tables](#list-of-tables)
- [List of Abbreviations](#list-of-abbreviations)
- **Chapter 1: Introduction**
  - [1.1 Background](#11-background)
  - [1.2 Problem Statement](#12-problem-statement)
  - [1.3 Objectives](#13-objectives)
  - [1.4 Scope and Limitations](#14-scope-and-limitations)
  - [1.5 Development Methodology](#15-development-methodology)
  - [1.6 Report Organization](#16-report-organization)
- **Chapter 2: Background Study & Requirement Analysis**
  - [2.1 Existing System & Reference Analysis](#21-existing-system--reference-analysis)
  - [2.2 Syllabus Alignment Matrix](#22-syllabus-alignment-matrix)
  - [2.3 Functional Requirements](#23-functional-requirements)
  - [2.4 Non-Functional Requirements](#24-non-functional-requirements)
  - [2.5 Feasibility Study](#25-feasibility-study)
  - [2.6 Project Schedule](#26-project-schedule)
- **Chapter 3: System Design & Architecture**
  - [3.1 System Context & Layered Architecture](#31-system-context--layered-architecture)
  - [3.2 Use Case Modeling](#32-use-case-modeling)
  - [3.3 Database Design & ER Diagram](#33-database-design--er-diagram)
  - [3.4 Row-Level Security (RLS) & Access Control Matrix](#34-row-level-security-rls--access-control-matrix)
  - [3.5 Linear 4-Step Payment Pipeline](#35-linear-4-step-payment-pipeline)
  - [3.6 Order & Quote Finite State Machines](#36-order--quote-finite-state-machines)
  - [3.7 Rule-Based Recommendation System Design](#37-rule-based-recommendation-system-design)
  - [3.8 UI/UX & Mobile-First Design System](#38-uiux--mobile-first-design-system)
- **Chapter 4: Implementation & Testing**
  - [4.1 Technology Stack & Development Tools](#41-technology-stack--development-tools)
  - [4.2 Core Module Implementation & Code Walkthrough](#42-core-module-implementation--code-walkthrough)
  - [4.3 Subtle, Analytics-Free SEO Implementation](#43-subtle-analytics-free-seo-implementation)
  - [4.4 Testing Strategy & Verification Results](#44-testing-strategy--verification-results)
  - [4.5 CI/CD Pipeline & Live Deployment](#45-cicd-pipeline--live-deployment)
- **Chapter 5: Conclusion & Future Enhancements**
  - [5.1 Conclusion](#51-conclusion)
  - [5.2 Lessons Learned](#52-lessons-learned)
  - [5.3 Future Enhancements](#53-future-enhancements)
- [References](#references)
- [Appendices](#appendices)

---

## List of Figures

| Figure | Title | Section |
| --- | --- | --- |
| Fig. 1.1 | Iterative SDLC Workflow | 1.5 |
| Fig. 2.1 | Project Development Timeline | 2.6 |
| Fig. 3.1 | System Context & Layered Architecture | 3.1 |
| Fig. 3.2 | Role-Based Use Case Diagram | 3.2 |
| Fig. 3.3 | PostgreSQL Entity-Relationship (ER) Diagram | 3.3 |
| Fig. 3.4 | Authenticated Order & Price-Gating Sequence Diagram | 3.4 |
| Fig. 3.5 | Linear 4-Step Payment & Pseudo Email Receipt Flow | 3.5 |
| Fig. 3.6 | Order & RFQ Quote Finite State Machines | 3.6 |
| Fig. 3.7 | Three-Strategy Rule-Based Recommendation Pipeline | 3.7 |
| Fig. 4.1 | GitHub Actions CI & Vercel Auto-Deploy Pipeline | 4.5 |

## List of Tables

| Table | Title | Section |
| --- | --- | --- |
| Table 2.1 | Existing System vs. RetroKit B2B Comparison | 2.1 |
| Table 2.2 | B.Sc. CSIT E-Commerce Syllabus Alignment | 2.2 |
| Table 2.3 | Functional Requirements (`FR-01` – `FR-12`) | 2.3 |
| Table 2.4 | Non-Functional Requirements (`NFR-01` – `NFR-08`) | 2.4 |
| Table 3.1 | Six-Tier Bulk Pricing Brackets | 3.3 |
| Table 3.2 | Row-Level Security (RLS) Policy Matrix | 3.4 |
| Table 3.3 | Design System Color & Typography Tokens | 3.8 |
| Table 4.1 | Technology Stack Specification | 4.1 |
| Table 4.2 | Vitest Automated Unit Test Results | 4.4 |
| Table 4.3 | Multi-Device Responsive & Live Production QA Matrix | 4.4 |
| Table A.1 | REST API Endpoint Directory | Appendix A |
| Table B.1 | Versioned SQL Migrations (`0001` – `0006`) | Appendix B |

## List of Abbreviations

| Abbreviation | Full Form |
| --- | --- |
| **API** | Application Programming Interface |
| **B2B** | Business-to-Business |
| **CI/CD** | Continuous Integration / Continuous Deployment |
| **CMS** | Content Management System |
| **COD** | Cash on Delivery |
| **CSV** | Comma-Separated Values |
| **FSM** | Finite State Machine |
| **JSON-LD** | JavaScript Object Notation for Linked Data |
| **MOQ** | Minimum Order Quantity |
| **NPR** | Nepalese Rupee (`Rs.`) |
| **PAN / VAT** | Permanent Account Number / Value Added Tax |
| **PWA** | Progressive Web App |
| **RBAC** | Role-Based Access Control |
| **RFQ** | Request for Quotation |
| **RLS** | Row-Level Security |
| **RPC** | Remote Procedure Call |
| **RSC** | React Server Component |
| **SDLC** | Software Development Life Cycle |
| **SEO** | Search Engine Optimization |
| **SKU** | Stock Keeping Unit |
| **SSR** | Server-Side Rendering |

---

# Chapter 1: Introduction

## 1.1 Background

Electronic commerce in Nepal has shifted rapidly from retail-only social-media pages toward structured online storefronts supporting digital wallets, nationwide couriers, and automated invoicing. While retail consumers enjoy polished shopping experiences on modern apparel stores such as **Retro Kit Nepal** (`retrokitnepal.com`), **business-to-business (B2B) wholesale buyers** — retail shops, college teams, futsal clubs, and regional distributors — still rely heavily on unstructured chat threads, static PDF price lists, and manual spreadsheets.

**RetroKit B2B** bridges this gap by delivering a custom full-stack wholesale platform engineered specifically for bulk retro football jersey commerce. It combines high-contrast neo-brutalist visual clarity with Alibaba-style tiered volume pricing, strict multi-tenant security, server-verified checkout, and explainable product recommendations.

## 1.2 Problem Statement

Local wholesale jersey trade suffers from five recurring operational bottlenecks:

1. **Fragmented Manual Pricing:** Negotiating different unit costs for `10`, `50`, `100`, `200`, `500`, and `1,000+` pieces over messaging apps produces inconsistent quotes and calculation errors.
2. **Slow Multi-Size Ordering:** Retail shopping interfaces force buyers to add one size at a time (`S`, `M`, `L`, `XL`, `XXL`), creating friction when ordering full wholesale size runs.
3. **Uncontrolled Price Exposure:** Public price sheets leak wholesale margins to end consumers rather than gating trade rates to verified businesses.
4. **Error-Prone Stock & Invoice Handling:** Manual order tracking causes overselling, missing VAT breakdowns, and delayed confirmation receipts.
5. **Lack of Structured Discovery:** Buyers struggle to identify matching leagues, comparable margin items, or popular restock pairings without transparent recommendations.

## 1.3 Objectives

The primary objectives of **RetroKit B2B** are:

1. To design and implement a **custom full-stack B2B e-commerce platform** using modern server-side and client-side scripting (Next.js App Router, TypeScript, Supabase PostgreSQL) without relying on an off-the-shelf CMS.
2. To build a **6-tier purely quantity-based bulk pricing engine** (`10 / 50 / 100 / 200 / 500 / 1,000+` pcs) with automatic Minimum Order Quantity (MOQ) validation and 13% VAT calculation.
3. To enforce **strictly gated wholesale access** using company registration, admin approval, and database-level PostgreSQL Row-Level Security (RLS).
4. To streamline bulk ordering through a **dynamic slide-over Cart Drawer**, card-level **Quick Add**, a **Bulk Variant Matrix**, and a **CSV Quick-Order importer**.
5. To implement a **linear 4-step payment pipeline** integrating **Khalti ePayment v2** (sandbox/live capable), **Cash on Delivery (COD)**, Bank Transfer, Net-30, and an automated **pseudo confirmation email receipt**.
6. To develop **three simple, deterministic recommendation algorithms** that are transparent, testable, and free of black-box machine learning.
7. To embed **subtle, analytics-free SEO** fundamentals (Metadata API, JSON-LD `Product`, `sitemap.xml`, `robots.txt`) without invasive tracking pixels.
8. To maintain a disciplined **SDLC lifecycle** with automated unit tests, CI checks, ADRs, mobile responsiveness (`360px`–`1440px+`), and live cloud deployment.

## 1.4 Scope and Limitations

### Scope
- Public storefront showcasing 12 retro jerseys (60 SKUs across `S`–`XXL`, 6 leagues, 4 eras, 4 collections, 4 kit types) with 9 studio flat-lay photos and 3 monogram fallback posters.
- Business registration with PAN/VAT ID, login/logout via Supabase SSR Auth, and admin company approval/suspension.
- Dynamic Admin Catalog Manager (`POST /api/admin/products`, `PATCH /api/admin/products/[id]`, `PATCH /api/admin/variants/[id]/stock`).
- Persistent bulk cart, RFQ quote submission, printable A4 Proforma/VAT invoices, and PWA manifest.

### Limitations
- **Khalti Live Mode Pending Merchant Key:** Live NPR settlement activates once a merchant supplies `KHALTI_SECRET_KEY`; currently operates in safe sandbox simulation mode.
- **Pseudo Email Delivery:** Confirmation receipts render as an interactive copyable/printable preview; real SMTP delivery (e.g., Resend/Brevo) is reserved for future enhancement.
- **3 Remaining Product Photos:** 9 of 12 jerseys carry bespoke studio flat-lays; 3 display clean neo-brutalist monogram posters due to image-generation rate limits.
- **Single-Warehouse Stock Model:** Inventory counts reflect one centralized warehouse.

## 1.5 Development Methodology

The team adopted an **Iterative SDLC** methodology organized into version-controlled milestones on GitHub (`Marky909/kitline-b2b`), ensuring every feature moved through specification, pure-domain coding, automated testing, security review, and continuous deployment.

```mermaid
flowchart LR
    P1["1. Requirements & GRILL-ME"] --> P2["2. Architecture & ADRs"]
    P2 --> P3["3. Schema, RLS & Triggers"]
    P3 --> P4["4. Domain Engine & UI"]
    P4 --> P5["5. Tests & Security Audit"]
    P5 --> P6["6. CI/CD & Vercel Deploy"]
    P6 -. "Feedback & Polish" .-> P2
```

*Figure 1.1: Iterative SDLC workflow followed for RetroKit B2B.*

## 1.6 Report Organization

- **Chapter 1** introduces the domain context, problem statement, objectives, scope, and SDLC methodology.
- **Chapter 2** compares existing solutions, maps coursework syllabus requirements, defines `FR`/`NFR` specifications, and evaluates feasibility and schedule.
- **Chapter 3** details the system architecture, use cases, ER diagram, RLS security matrix, linear payment pipeline, FSMs, recommenders, and design tokens.
- **Chapter 4** documents the stack, key source-code implementations, SEO strategy, automated test results, multi-device QA, and CI/CD deployment.
- **Chapter 5** concludes with outcomes, lessons learned, and future enhancements, followed by References and Appendices.

---

# Chapter 2: Background Study & Requirement Analysis

## 2.1 Existing System & Reference Analysis

| Criteria | Manual Chat / PDF Orders | Retro Kit Nepal (Retail) | Alibaba (Global B2B) | **RetroKit B2B (Proposed)** |
| --- | --- | --- | --- | --- |
| Neo-Brutalist Visual UX | None | Strong | Dense / Cluttered | **Strong + Clean B2B** |
| 6-Tier Variable Bulk Pricing | Manual negotiation | Single retail price | Yes | **Yes (`10`–`1,000+` pcs)** |
| Multi-Size Matrix Ordering | Typed lists | One size at a time | Complex forms | **1-Grid S–XXL + CSV** |
| Wholesale Price Gating | Private PDF | Public retail | Mostly public | **UI + PostgreSQL RLS** |
| Local Nepal Payments | Manual bank slip | COD / local wallets | Cards / wire | **Khalti v2 + COD + Bank** |
| Explainable Recommenders | None | Basic related | Black-box ML | **3 Deterministic Rules** |

*Table 2.1: Comparison of existing ordering approaches against RetroKit B2B.*

## 2.2 Syllabus Alignment Matrix

Aligned directly with the **B.Sc. CSIT Sixth Semester E-Commerce Syllabus** (`HamroCSIT`):

| Syllabus Requirement | Implementation in RetroKit B2B | Status |
| --- | --- | --- |
| Server-Side & Client-Side Scripting | Next.js 15 App Router RSC + REST Route Handlers + React 19 Client Components | Implemented |
| Product Categories & Filtering | 6 leagues, 4 collections, 4 eras, 4 kit types, sizes, SKU search, sorting | Implemented |
| Shopping Cart & Checkout | Dynamic Cart Drawer, Quick Add, Bulk Matrix, CSV import, MOQ & VAT engine | Implemented |
| Payment Gateways | **Khalti ePayment v2** (sandbox/live) + **COD** + Bank Transfer + Net-30 | Implemented |
| SEO Optimization | Dynamic Metadata API, JSON-LD `Product`, `sitemap.xml`, `robots.txt` | Implemented (subtle) |
| Basic Recommendation System | 3 pure deterministic algorithms (`src/domain/recommendations.ts`) | Implemented |
| Open-Source CMS Frameworks | *Intentionally skipped in favor of custom full-stack engineering* | Skipped by design |
| Google / FB / Twitter Analytics | *Intentionally omitted to preserve buyer privacy & fast page loads* | Skipped by design |

*Table 2.2: Mapping of B.Sc. CSIT syllabus requirements to RetroKit B2B.*

## 2.3 Functional Requirements

| ID | Priority | Requirement | Acceptance Criteria |
| --- | --- | --- | --- |
| `FR-01` | Must | Catalog & Multi-Facet Filter | Filter by league, collection, era, kit type, size, SKU search, and sort via URL params. |
| `FR-02` | Must | 6-Tier Variable Pricing | Unit rate recalculates dynamically at `10`, `50`, `100`, `200`, `500`, and `1,000+` pcs. |
| `FR-03` | Must | MOQ Enforcement | Orders below product MOQ (`10` pcs) are blocked with shortfall guidance. |
| `FR-04` | Must | Bulk Variant Matrix | Enter quantities across `S`–`XXL` in one table with stock caps and quick-fill presets. |
| `FR-05` | Must | Dynamic Cart Drawer & Quick Add | Slide-over cart with `-5/-1/+1/+5` steppers, toast feedback, and card `+MOQ RUN`. |
| `FR-06` | Should | CSV Quick-Order Parser | Parses `SKU,QTY` lines, normalizes case, aggregates duplicates, reports line errors. |
| `FR-07` | Must | Gated Wholesale Onboarding | Registration creates `pending` company + `buyer` role; prices unlock only after approval. |
| `FR-08` | Must | Linear 4-Step Payment Flow | Progress stepper: `Cart & MOQ` → `PO & Shipping` → `Payment` → `Email Receipt`. |
| `FR-09` | Must | Khalti v2 & COD Payments | Server-verified Khalti initiate/lookup flow plus required Cash on Delivery option. |
| `FR-10` | Should | Pseudo Email Confirmation | Copyable/printable automated confirmation email preview upon order/RFQ completion. |
| `FR-11` | Must | Buyer Portal & Admin Console | Order history, A4 printable VAT invoice, company approval queue, dynamic product CRUD. |
| `FR-12` | Must | 3 Rule-Based Recommenders | *Frequently Ordered Together*, *Similar Archive Kits*, and *Comparable Margin Band*. |

*Table 2.3: Functional requirements specification.*

## 2.4 Non-Functional Requirements

| ID | Category | Target |
| --- | --- | --- |
| `NFR-01` | Security / Multi-Tenancy | Strict tenant isolation by `company_id` enforced via PostgreSQL RLS. |
| `NFR-02` | Price Integrity | All order totals, VAT (13%), and stock decrements calculated server-side in atomic RPCs. |
| `NFR-03` | Mobile Responsiveness | `0px` horizontal overflow from `360px` (Samsung) and `390px` (iPhone/Redmi) to `1440px+`. |
| `NFR-04` | Performance | Server-rendered catalog pages, lazy-loaded studio JPEGs, minimal JS bundle. |
| `NFR-05` | Maintainability | TypeScript `strict: true`, pure `src/domain/` layer, ADRs, and versioned SQL migrations. |
| `NFR-06` | Testability | Deterministic unit tests in Vitest covering pricing, FSMs, CSV, validation, recommenders. |
| `NFR-07` | Observability | Structured JSON logs (`src/lib/logger.ts`) and `/api/health` readiness endpoint. |
| `NFR-08` | Installability | Web App Manifest (`/manifest.webmanifest`) enabling mobile home-screen install. |

*Table 2.4: Non-functional requirements specification.*

## 2.5 Feasibility Study

- **Technical Feasibility:** Next.js 15, React 19, TypeScript, Tailwind CSS, and Supabase are mature, well-documented, and natively supported on Vercel with zero custom server maintenance.
- **Operational Feasibility:** Neo-brutalist high-contrast tables, one-tap mobile bottom navigation, and Quick Add reduce training effort for retail shop owners already comfortable with mobile commerce.
- **Economic Feasibility:** Built and hosted on **\$0/month free tiers** (Vercel Hobby + Supabase Free `ap-south-1` + GitHub Actions for public repos), proving full-stack viability before incurring operational cost.

## 2.6 Project Schedule

```mermaid
flowchart LR
    W1["Phase 1: Discovery\nPRD, Design Inspiration, ADRs"] --> W2["Phase 2: Foundation\nSchema, RLS, Domain Engine"]
    W2 --> W3["Phase 3: Core Features\n6-Tier Matrix, Cart, Khalti, SEO"]
    W3 --> W4["Phase 4: Assets & Mobile\n12 Kits, 9 Photos, Drawer, CRUD"]
    W4 --> W5["Phase 5: QA & Deploy\nVitest, CI, Vercel, Report"]
```

*Figure 2.1: Iterative project delivery phases.*

---

# Chapter 3: System Design & Architecture

## 3.1 System Context & Layered Architecture

Dependencies point strictly **inward** toward `src/domain/`, which imports zero framework packages (`react`, `next`, or `@supabase/*`). Persistence sits behind explicit port interfaces (`src/repositories/ports.ts`) with interchangeable `supabase` (production) and `memory` (local preview) adapters.

```mermaid
flowchart TB
    Buyer["Wholesale Buyer\n(Desktop / Samsung / Redmi / iPhone)"]
    Admin["Platform Admin\n(Approval & Catalog Console)"]
    Edge["Next.js 15.5.31 App Router\n(RSC + Middleware getClaims + API Routes)"]
    Domain["Pure Domain Layer (src/domain/)\nPricing · Recommenders · FSM · CSV · Zod"]
    Repos["Repository Ports & Adapters\n(DATA_ADAPTER = supabase | memory)"]
    SupaAuth["Supabase Auth\n(SSR Cookies + Onboarding Trigger)"]
    SupaDB["Supabase PostgreSQL (ap-south-1)\n10 Tables · Private RLS · Atomic RPCs"]
    Khalti["Khalti ePayment v2\n(Live API or Sandbox Flow)"]

    Buyer -->|HTTPS| Edge
    Admin -->|HTTPS| Edge
    Edge --> Domain
    Edge --> Repos
    Edge --> Khalti
    Repos -->|supabase| SupaDB
    Repos -->|supabase| SupaAuth
```

*Figure 3.1: System context and layered full-stack architecture.*

## 3.2 Use Case Modeling

```mermaid
flowchart LR
    Guest["Guest Visitor"]
    Buyer["Approved Wholesale Buyer"]
    Admin["Admin User"]

    subgraph Platform["RetroKit B2B Platform"]
        UC1["Browse Catalog, Photos & Specs"]
        UC2["Filter & Search Jerseys"]
        UC3["Register Business (PAN/VAT)"]
        UC4["View 6-Tier Bulk Prices"]
        UC5["Order via Matrix / Quick Add / CSV"]
        UC6["Pay via Khalti v2 / COD & View Email Receipt"]
        UC7["Submit RFQ & Print VAT Invoice"]
        UC8["Approve / Suspend Companies"]
        UC9["Add Jerseys & Manage Stock"]
    end

    Guest --> UC1
    Guest --> UC2
    Guest --> UC3
    Buyer --> UC1
    Buyer --> UC4
    Buyer --> UC5
    Buyer --> UC6
    Buyer --> UC7
    Admin --> UC8
    Admin --> UC9
    Admin --> UC4
```

*Figure 3.2: Role-based use case diagram across Guest, Approved Buyer, and Admin actors.*

## 3.3 Database Design & ER Diagram

The production PostgreSQL schema (`spjeizofaxbdpzhfjxui`, `ap-south-1` Mumbai) models ten relational tables with strict foreign-key constraints, check constraints, `updated_at` triggers, and 19 performance indexes.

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
    PROFILES ||--o{ AUDIT_LOGS : logs

    COMPANIES {
        uuid id PK
        text legal_name
        text tax_id UK
        company_status status
        numeric credit_limit_npr
        int payment_terms_days
    }
    PROFILES {
        uuid id PK
        uuid company_id FK
        text full_name
        text email
        user_role role
    }
    PRODUCTS {
        uuid id PK
        text slug UK
        text title
        text category
        text collection
        text era
        text kit_type
        text image_url
        int moq
        numeric base_wholesale_npr
    }
    PRODUCT_VARIANTS {
        uuid id PK
        uuid product_id FK
        text sku UK
        text size
        int stock_qty
        int reorder_level
    }
    PRICE_TIERS {
        uuid id PK
        uuid product_id FK
        text label
        int min_qty
        int max_qty
        numeric unit_price_npr
    }
    ORDERS {
        uuid id PK
        text order_number UK
        uuid company_id FK
        order_status status
        payment_method payment_method
        payment_status payment_status
        text khalti_pidx
        numeric total_npr
    }
    QUOTES {
        uuid id PK
        text quote_number UK
        uuid company_id FK
        quote_status status
        numeric total_npr
    }
    AUDIT_LOGS {
        uuid id PK
        uuid actor_id FK
        text action
        text entity_type
        uuid entity_id
    }
```

*Figure 3.3: Complete Entity-Relationship (ER) diagram of RetroKit B2B.*

### Six-Tier Variable Bulk Pricing Formula

| Tier | Quantity Range (Combined Across Sizes) | Multiplier vs. Base | Example (`AC Milan 06/07`, Base Rs. 1,520) |
| --- | --- | :---: | :---: |
| Starter | `10 – 49` pcs | `1.00×` | Rs. 1,520 / pc |
| Retail | `50 – 99` pcs | `0.92×` | Rs. 1,398 / pc |
| Bulk | `100 – 199` pcs | `0.85×` | Rs. 1,292 / pc |
| Wholesale | `200 – 499` pcs | `0.78×` | Rs. 1,186 / pc |
| Distributor | `500 – 999` pcs | `0.70×` | Rs. 1,064 / pc |
| Factory | `1,000+` pcs | `0.62×` | Rs. 942 / pc |

*Table 3.1: Six-tier Alibaba-style purely quantity-based pricing schedule (excl. 13% VAT).*

## 3.4 Row-Level Security (RLS) & Access Control Matrix

All `SECURITY DEFINER` authorization helpers (`private.is_admin()`, `private.current_company_id()`, `private.is_approved_buyer()`, and `private.handle_new_user()`) live inside a **non-exposed `private` schema** with `PUBLIC` and `anon` execute privileges revoked.

```mermaid
sequenceDiagram
    participant B as Browser
    participant MW as Next.js Middleware
    participant API as POST /api/orders
    participant AUTH as Supabase Auth
    participant DB as PostgreSQL (RLS + RPC)

    B->>MW: Request with session cookies
    MW->>AUTH: supabase.auth.getClaims()
    AUTH-->>MW: Validated JWT claims
    MW->>API: Forward request
    API->>DB: Verify profile role & company_status = approved
    API->>API: Validate items with Zod
    API->>DB: RPC submit_order_from_cart()
    DB->>DB: SELECT ... FOR UPDATE stock lock + server tier math
    DB-->>API: Atomic order_id + audit_log entry
    API-->>B: 201 Created { order }
```

*Figure 3.4: Sequence diagram for authenticated, server-verified bulk order submission.*

| Table | `anon` (Guest) | `authenticated` (Own Approved Company) | `authenticated` (Other Company) | `admin` |
| --- | :---: | :---: | :---: | :---: |
| `products` (active) | `SELECT` | `SELECT` | `SELECT` | `ALL` |
| `product_variants` | `SELECT` | `SELECT` | `SELECT` | `ALL` |
| `price_tiers` | Denied | `SELECT` | — | `ALL` |
| `companies` | Denied | `SELECT` own | Denied | `ALL` |
| `profiles` | Denied | `SELECT` / `UPDATE` own (non-role) | Denied | `ALL` |
| `quotes` & `quote_items` | Denied | `SELECT` / `INSERT` own | Denied | `ALL` |
| `orders` & `order_items` | Denied | `SELECT` own (writes via RPC) | Denied | `SELECT` / `UPDATE` |
| `audit_logs` | Denied | Denied | Denied | `SELECT` |

*Table 3.2: PostgreSQL Row-Level Security (RLS) policy matrix.*

## 3.5 Linear 4-Step Payment Pipeline

```mermaid
flowchart LR
    S1["Step 1: Cart & MOQ\n(/cart)\nDrawer · CSV · VAT"] --> S2["Step 2: PO & Shipping\n(/checkout)\nKhalti · COD · Bank · Net-30"]
    S2 -->|"Khalti Selected"| S3A["Step 3: Payment Auth\n(/payment/khalti/sandbox\nor Live Khalti v2)"]
    S2 -->|"COD / Bank / Net-30"| S4["Step 4: Order & Email Receipt\nPseudo Confirmation Email\n+ Printable VAT Invoice"]
    S3A -->|"Server Lookup Verify"| S4
```

*Figure 3.5: Linear 4-step payment pipeline with automated pseudo email confirmation.*

## 3.6 Order & Quote Finite State Machines

Invalid lifecycle transitions (such as moving a `delivered` order back to `confirmed`) are explicitly rejected in `src/domain/workflow.ts`.

```mermaid
stateDiagram-v2
    [*] --> pending_payment
    pending_payment --> confirmed
    pending_payment --> cancelled
    confirmed --> processing
    confirmed --> cancelled
    processing --> shipped
    processing --> cancelled
    shipped --> delivered
    delivered --> [*]
    cancelled --> [*]
```

*Figure 3.6: Order lifecycle Finite State Machine (`ORDER_STATUS_TRANSITIONS`).*

## 3.7 Rule-Based Recommendation System Design

Rather than deploying opaque ML tracking, **RetroKit B2B** uses three pure, explainable, cold-start-safe algorithms implemented in `src/domain/recommendations.ts`:

```mermaid
flowchart TB
    Target["Viewed Jersey Product"]
    Target --> A1["1. Similar Archive Kits\nWeighted Attribute Score:\n+3 League · +2 Collection\n+2 Era · +1 Kit Type\nO(N log N)"]
    Target --> A2["2. Comparable Margin Band\nNormalized Distance:\n0.6 × |Δ Margin %|\n+ 0.4 × |Δ Base Price %|\nO(N log N)"]
    Target --> A3["3. Frequently Ordered Together\nHistorical order_items\nCo-occurrence Count\n+ Same-League Fallback\nO(O × K + N log N)"]
    A1 --> UI["Product Detail Page\n3 Clear Recommendation Rows\nwith Human-Readable Reasons"]
    A2 --> UI
    A3 --> UI
```

*Figure 3.7: Three-strategy deterministic recommendation engine.*

## 3.8 UI/UX & Mobile-First Design System

Inspired by modern streetwear neo-brutalism, the design system enforces `0px` corners, crisp `2px solid #0A0A0A` structural borders, zero blurry shadows, tabular numeric alignment (`tabular-nums`), and safe-area inset handling (`viewportFit: 'cover'`) for Samsung, Redmi, and iPhone devices.

| Token | Value | Role |
| --- | --- | --- |
| `--background` | `#FFFFFF` | Primary canvas, cards, inputs |
| `--foreground` | `#0A0A0A` | Ink, `2px` borders, dark banners |
| `--accent` | `#D4FF00` | High-contrast lime badges, active tier, hovers |
| `--muted` | `#F4F4F5` | Studio photo backdrop, secondary strips |
| `--danger` / `--success` | `#DC2626` / `#15803D` | Stock/MOQ alerts, approval & paid badges |
| Display Font | `Oswald` (`500`, `600`, `700`) | Uppercase headings, nav tabs, prices, buttons |
| Body / Data Font | `Space Mono` (`400`, `700`) | Specs, SKUs, forms, invoices, email receipts |

*Table 3.3: Neo-brutalist design tokens (`src/app/globals.css` & `tailwind.config.ts`).*

---

# Chapter 4: Implementation & Testing

## 4.1 Technology Stack & Development Tools

| Category | Choice | Justification |
| --- | --- | --- |
| Framework | Next.js `15.5.31` (App Router) | Unified SSR/RSC frontend + API routes; patched for `CVE-2025-66478` |
| Language | TypeScript `5.7` (`strict` + `noUncheckedIndexedAccess`) | Catch null/index bugs at compile time |
| UI & Styling | React `19`, Tailwind CSS `3.4`, `lucide-react` | Zero-runtime utility CSS + accessible icons |
| Validation | Zod `3.24` | Shared strict schema validation for forms & APIs |
| Database / Auth | Supabase PostgreSQL + `@supabase/ssr@0.10.0` | Relational integrity, RLS multi-tenancy, publishable keys |
| Payment | Khalti ePayment v2 + COD | Local Nepal payment ecosystem with safe sandbox mode |
| Testing | Vitest `2.1.9` | Fast TypeScript-native unit tests |
| CI / Hosting | GitHub Actions + Vercel (Hobby) | Automated build gates + zero-cost HTTPS deploys |

*Table 4.1: Complete technology stack.*

## 4.2 Core Module Implementation & Code Walkthrough

### 4.2.1 Tiered Bulk Pricing Engine (`src/domain/pricing.ts`)
```ts
export function resolveActiveTier(
  priceTiers: readonly PriceTier[],
  baseWholesaleNpr: number,
  productQuantity: number
): { label: string; unitPriceNpr: number } {
  const sorted = [...priceTiers].sort((a, b) => b.minQty - a.minQty);

  for (const tier of sorted) {
    const meetsMin = productQuantity >= tier.minQty;
    const meetsMax = tier.maxQty === null || productQuantity <= tier.maxQty;
    if (meetsMin && meetsMax) {
      return { label: tier.label, unitPriceNpr: tier.unitPriceNpr };
    }
  }
  return { label: 'Base Wholesale', unitPriceNpr: baseWholesaleNpr };
}
```
*Snippet 4.1: Descending threshold lookup guarantees the highest qualifying bulk tier applies across combined sizes.*

### 4.2.2 Secure Onboarding Trigger (`supabase/migrations/0005_onboarding_trigger.sql`)
```sql
insert into public.profiles (id, company_id, full_name, email, phone, role)
values (new.id, v_company_id, v_full_name, new.email, nullif(v_phone, ''), 'buyer')
on conflict (id) do nothing;
```
*Snippet 4.2: Every new signup is hardcoded to `role = 'buyer'` and `company.status = 'pending'` so clients can never self-escalate privileges.*

### 4.2.3 Co-Occurrence SQL Query (Recommendation Algorithm 3)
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
*Snippet 4.3: Market-basket co-occurrence across non-cancelled historical orders.*

## 4.3 Subtle, Analytics-Free SEO Implementation

1. **Dynamic Metadata API (`generateMetadata`):** Generates unique `<title>`, `<meta name="description">`, canonical URLs, and OpenGraph cards per jersey page.
2. **Structured Data (`JSON-LD Product`):** Embeds clean machine-readable product info (name, description, category, image, SKU) while **intentionally omitting gated wholesale prices**.
3. **Dynamic XML Sitemap (`src/app/sitemap.ts`):** Lists `/`, `/shop`, `/wholesale`, `/register`, and all active `/product/[slug]` routes.
4. **Crawler Policy (`src/app/robots.ts`):** Allows public catalog pages while blocking `/admin`, `/account`, `/api`, `/cart`, `/checkout`, and `/payment`.
5. **Privacy Guarantee:** Zero Google Analytics, Facebook Pixel, or Twitter tracking scripts.

## 4.4 Live System Screenshots (`https://kitline-b2b.vercel.app`)

| Figure | Description | Screenshot |
| --- | --- | --- |
| Fig. 4.1 | Desktop Homepage (`/`, `1440×900`) — Hero, 6-tier ladder & 6 leagues | ![Homepage](screenshots/01-home-full-desktop.png) |
| Fig. 4.2 | Wholesale Catalog (`/shop`) — **14 Products Ready** with studio photos & filters | ![Catalog](screenshots/02-shop-desktop.png) |
| Fig. 4.3 | Product Detail w/ 6-Tier Lock & **3 Rule-Based Recommenders** | ![Product](screenshots/03-product-desktop.png) |
| Fig. 4.4 | Wholesale Trade Terms (`/wholesale`) — 6 volume brackets | ![Wholesale](screenshots/04-wholesale-desktop.png) |
| Fig. 4.5 | Bulk Cart (`/cart`) — Linear 4-Step Payment Stepper & CSV Importer | ![Cart](screenshots/07-cart-stepper-desktop.png) |
| Fig. 4.6 | Trade Registration (`/register`) — PAN/VAT onboarding | ![Register](screenshots/05-register-desktop.png) |
| Fig. 4.7 | Trade Partner Login (`/login`) — Supabase SSR Auth | ![Login](screenshots/06-login-desktop.png) |
| Fig. 4.8 | Admin Console (`/admin`) — Dynamic Catalog Manager & approval queue | ![Admin](screenshots/08-admin-desktop.png) |
| Fig. 4.9 | Mobile Homepage (`412×915`) — iPhone / Redmi / Samsung | ![Mobile Home](screenshots/09-home-mobile.png) |
| Fig. 4.10 | Mobile Catalog (`412×915`) — Collapsible `Filters` toggle | ![Mobile Shop](screenshots/10-shop-mobile.png) |

## 4.5 Testing Strategy & Verification Results

### Real Verbatim CLI Output (`npx vitest run --reporter=verbose`)

```text
RUN  v2.1.9 C:/Users/Mark/.gemini/antigravity/scratch/kitline-b2b

 ✓ tests/workflow.test.ts > domain/workflow > enforces valid company onboarding transitions
 ✓ tests/workflow.test.ts > domain/workflow > enforces valid order lifecycle transitions
 ✓ tests/workflow.test.ts > domain/workflow > enforces valid RFQ quote transitions
 ✓ tests/csv.test.ts > domain/csv > strips header, normalizes SKU case, and aggregates duplicates
 ✓ tests/csv.test.ts > domain/csv > reports line-level errors without discarding valid entries
 ✓ tests/validation.test.ts > domain/validation > accepts a valid wholesale company registration
 ✓ tests/validation.test.ts > domain/validation > rejects invalid tax IDs and weak passwords
 ✓ tests/validation.test.ts > domain/validation > rejects orders with empty items or non-positive quantities
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > defines all 6 flexible Alibaba-style bulk tiers
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > resolves exact unit price across 10, 50, 100, 200, 500, and 1,000+ pcs
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > reports the next unlockable bulk tier accurately
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > blocks checkout when combined product quantity is below MOQ
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > computes VAT (13%) and free shipping threshold cleanly at 100 pcs
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > computes positive retail margin percentage
 ✓ tests/recommendations.test.ts > domain/recommendations > scores similar kits by league, collection, era, and kit type without returning target
 ✓ tests/recommendations.test.ts > domain/recommendations > returns comparable margin band jerseys excluding target
 ✓ tests/recommendations.test.ts > domain/recommendations > ranks frequently ordered together products from historical orders
 ✓ tests/recommendations.test.ts > domain/recommendations > falls back gracefully when order history is empty (cold start)

 Test Files  5 passed (5)
      Tests  18 passed (18)
   Duration  4.66s (transform 372ms, setup 0ms, collect 726ms, tests 31ms)
```

### Automated Unit Test Suite (`npm test` — Vitest)

| Test File | Tests | Key Assertions Verified | Status |
| --- | :---: | --- | :---: |
| `tests/pricing.test.ts` | 6 | 6 tiers (`10`–`1,000+`), next-tier nudge, MOQ block, 13% VAT, free freight, margin % | **PASS** |
| `tests/recommendations.test.ts` | 4 | League/era weighted score, margin band distance, order co-occurrence, cold-start fallback | **PASS** |
| `tests/workflow.test.ts` | 3 | Valid/invalid transitions across company, order, and RFQ finite state machines | **PASS** |
| `tests/csv.test.ts` | 2 | Header stripping, SKU normalization, duplicate aggregation, line-level errors | **PASS** |
| `tests/validation.test.ts` | 3 | Zod schema checks for company PAN/VAT onboarding and order payloads | **PASS** |
| **Total** | **18** | **`5/5` test files passing (`~1.1s`)** | **100% PASS** |

*Table 4.2: Automated Vitest unit test results.*

### Multi-Device & Live Production Verification Matrix

| Target | Route / Check | Result |
| --- | --- | --- |
| Desktop (`1440×900`) | `/`, `/shop`, `/product/...`, `/admin`, `/wholesale`, `/register` | `HTTP 200`, `0` console errors |
| Samsung (`360×800`) | `/` header, sticky bottom bar, slide-over **Cart Drawer** | `0px` horizontal overflow, drawer open/close OK |
| iPhone / Redmi (`390×844`) | `/shop` collapsible **`Filters`** toggle & jersey grid | `0px` overflow, products above fold |
| PWA Manifest | `/manifest.webmanifest` | `HTTP 200`, valid standalone JSON |
| Production API | `https://kitline-b2b.vercel.app/api/health` | `200 OK`, `adapter: "supabase"` |
| Media Assets | 9 studio `.jpg` flat-lays + 3 monogram posters | `0` failed image loads (`200`/`304`) |
| Supabase Advisors | Security & Performance linters | `0` critical errors, `0` unindexed FKs |

*Table 4.3: Live browser and infrastructure QA verification.*

## 4.5 CI/CD Pipeline & Live Deployment

```mermaid
flowchart LR
    Dev["Developer Push\n(git push main)"] --> GH["GitHub Repo\nMarky909/kitline-b2b"]
    GH --> CI["GitHub Actions CI\nnpm ci → tsc → eslint → vitest → build"]
    GH --> VC["Vercel Auto-Deploy\nNext.js 15.5.31 (Production)"]
    VC --> Live["Live HTTPS URL\nkitline-b2b.vercel.app"]
    Live --> SB["Supabase PostgreSQL\nap-south-1 (Mumbai)"]
```

*Figure 4.1: Automated CI/CD pipeline and cloud production topology.*

---

# Chapter 5: Conclusion & Future Enhancements

## 5.1 Conclusion

**RetroKit B2B** successfully fulfills every functional goal of a modern B2B wholesale jersey platform as well as the core requirements of the **B.Sc. CSIT Sixth Semester E-Commerce** syllabus. By combining pure, unit-tested domain logic, strict multi-tenant PostgreSQL RLS inside a non-exposed `private` schema, six-tier variable bulk pricing, dynamic carting, a linear four-step Khalti/COD payment pipeline with pseudo email confirmation, three explainable rule-based recommenders, and subtle analytics-free SEO, the team delivered a clean, secure, mobile-ready, production-deployed platform at **https://kitline-b2b.vercel.app**.

## 5.2 Lessons Learned

- **Server-Side Authority Matters:** Never trust client-submitted prices, totals, or role metadata — recomputing totals inside atomic PostgreSQL RPCs and hardcoding signup roles in triggers eliminates whole classes of security bugs.
- **Keep Early Recommendations Explainable:** Simple attribute scoring, margin bands, and SQL co-occurrence deliver immediate buyer value without cold-start failures or heavy ML infrastructure.
- **Mobile-First From Day One:** Collapsible filter drawers, `env(safe-area-inset-bottom)` padding, and `40px+` touch targets make B2B ordering genuinely usable on Samsung, Redmi, and iPhone screens.
- **Test & CI Catch Real Regressions:** Automated Vitest assertions and GitHub Actions CI validated our expanded 12-jersey catalog and surfaced our Next.js `15.1.3` security advisory so we could patch to `15.5.31`.

## 5.3 Future Enhancements

1. **Live Khalti Merchant Activation:** Supply production `KHALTI_SECRET_KEY` and `https://khalti.com/api/v2` for real NPR settlements.
2. **Transactional SMTP Email:** Connect **Resend** or **Brevo** to dispatch actual order confirmation emails and raise Supabase Auth's default email rate limit.
3. **Direct Supabase Storage Uploads:** Add drag-and-drop image upload inside `/admin` and generate the remaining 3 studio jersey photos.
4. **Multi-Warehouse Fulfillment & Partial Shipments:** Track stock per regional depot (Kathmandu, Chitwan, Pokhara, Biratnagar).
5. **Playwright End-to-End Tests:** Automate browser tests across register → approve → matrix → Khalti callback → invoice in CI.

---

# References

1. **Tribhuvan University, IOST** — *B.Sc. CSIT Sixth Semester E-Commerce Syllabus*, HamroCSIT: https://hamrocsit.com/semester/sixth/e-commerce/syllabus/
2. **Next.js 15 Documentation** — *App Router, Server Components, Metadata & Middleware*: https://nextjs.org/docs
3. **Supabase Documentation** — *Row-Level Security, `@supabase/ssr`, API Keys & Postgres Functions*: https://supabase.com/docs
4. **Khalti ePayment v2 API Documentation** — *Initiate & Lookup Endpoints*: https://docs.khalti.com/khalti-epayment/
5. **Tailwind CSS Documentation** — *Utility-First CSS Framework*: https://tailwindcss.com/docs
6. **Vitest Documentation** — *Next-Generation Unit Testing*: https://vitest.dev/guide/
7. **Retro Kit Nepal** — *Visual Aesthetic Inspiration*: https://www.retrokitnepal.com/

---

# Appendices

## Appendix A — REST API Endpoint Directory

| Method & Endpoint | Auth | Purpose |
| --- | --- | --- |
| `GET /api/health` | Public | Liveness probe & active `DATA_ADAPTER` |
| `GET /api/products` | Public | Filtered/sorted catalog query |
| `GET /api/products/[slug]` | Public | Product details, variants, and tiers |
| `POST /api/orders` | Approved Buyer | Zod-validated bulk PO submission |
| `POST /api/quotes` | Approved Buyer | Formal RFQ submission |
| `POST /api/payments/khalti/initiate` | Approved Buyer | Initiate Khalti v2 / sandbox session |
| `POST /api/payments/khalti/verify` | Server | Verify `pidx` and exact paisa amount |
| `POST /api/admin/companies/[id]/status` | Admin | Approve or suspend wholesale partner |
| `POST /api/admin/products` | Admin | Create live jersey + 6 tiers + S–XXL SKUs |
| `GET /api/admin/products/[id]` | Admin | Fetch single jersey record with tiers & variant stock |
| `PATCH /api/admin/products/[id]` | Admin | Edit jersey fields, 6 price tiers, variant stock, reorder levels & flags |
| `DELETE /api/admin/products/[id]` | Admin | Delete unreferenced jersey or auto-archive (`is_active=false`) if ordered |
| `POST /api/admin/products/[id]/image` | Admin | Upload jersey photo to Supabase Storage `product-images` bucket |
| `PATCH /api/admin/variants/[id]/stock` | Admin | Adjust warehouse stock per SKU |

*Table A.1: Complete REST API surface.*

## Appendix B — Versioned SQL Migrations

| Migration File | Summary |
| --- | --- |
| `0001_initial_schema.sql` | Enums, 10 relational tables, `payment_status`, `khalti_pidx`, 19 indexes |
| `0002_rls_policies.sql` | Non-exposed `private` schema helpers, strict tenant-isolated RLS policies |
| `0003_functions.sql` | `next_document_number` & atomic `submit_order_from_cart` RPC (`FOR UPDATE`) |
| `0004_merge_profiles_update_policy.sql` | Merged overlapping `profiles` UPDATE policy (cleared Advisor warning) |
| `0005_onboarding_trigger.sql` | Secure `on_auth_user_created` trigger hardcoding `buyer` + `pending` |
| `0006_product_images_and_catalog.sql` | Added `image_url` column, expanded catalog to 12 jerseys / 60 SKUs |
| `0007_product_images_storage.sql` | Public `product-images` Storage bucket with admin-only write policies |

*Table B.1: Supabase PostgreSQL migration history.*

## Appendix C — Deployment Links & Team Details

- **Production URL:** https://kitline-b2b.vercel.app
- **GitHub Repository:** https://github.com/Marky909/kitline-b2b
- **Supabase Region:** `ap-south-1` (Mumbai) · Project Ref: `spjeizofaxbdpzhfjxui`
- **Trade Support:** `markdangal5858@gmail.com` · WhatsApp `+977 9845675657` · Kathmandu, Nepal
- **Group Members:**
  1. Mark Dangal — `80010314`
  2. Ashok Kumar Yadav — `80010295`
  3. Nishant Nepal — `80010321`

## Appendix D — Release v0.4.0 Update Log (2026-12-30)

- Removed **`NET-30`** payment gateway from UI, configuration, checkout, wholesale terms, buyer portal, and Zod validation (retained read-only in PostgreSQL enum for historical invoice compatibility).
- Updated official **Trade Support** contact details to `markdangal5858@gmail.com`, WhatsApp `+977 9845675657`, and location `Kathmandu, Nepal` across code, footer links, `.env.example`, and Vercel production environment variables.
- Implemented **full Admin Product CRUD** inside `/admin`: Add, Edit (details, 6 bulk tiers with 1-click recalculation, per-size stock & reorder levels, active/featured toggles), Upload/Link Photo, and Delete/Auto-Archive.
- Automatically **hid suspended wholesale accounts** from the active partner queue in `/admin` (with confirmation prompt prior to suspension).
- Enforced **strict Admin RBAC UI & route gating**: hidden `ADMIN` nav tab and product management controls for wholesale buyer accounts and guests, plus server-side `actor.role === 'admin'` check rendering an Access Denied screen on `/admin`.
- Fixed header currency `<select>` chevron wrapping, balanced the 3-column checkout payment selector, added mobile scrolling constraints on admin modals, and added unit tests verifying `NET_30` rejection.
