# 04 — Design System Specification

**Inspiration:** Sharp, high-contrast neo-brutalist streetwear aesthetic of [retrokitnepal.com](https://www.retrokitnepal.com/), elevated for high-density B2B clarity and scan speed.

## 1. Visual Principles

1. **Zero Ambiguity, Zero Softness** — Every primary container, card, input, and button uses `0px` border-radius (`rounded-none`) and crisp `2px solid #000000` borders. No blur drop shadows.
2. **Editorial Contrast** — Vast `#FFFFFF` workspace framed by stark `#000000` typography and structural gridlines; `#D4FF00` neon lime reserved strictly for high-signal callouts (active pricing tier, MOQ met, discounts, hover inversions, community band).
3. **Industrial Readability for B2B** — Dense tabular figures (`tabular-nums`) in `Space Mono` for SKUs, stock counts, tier breakpoints, and totals so buyers scan price breaks effortlessly.

## 2. Color Tokens

| Token | Hex | Tailwind Class | Usage |
| --- | --- | --- | --- |
| `--background` | `#FFFFFF` | `bg-background` | Primary canvas, cards, inputs |
| `--foreground` | `#0A0A0A` | `text-foreground` / `bg-foreground` | Primary ink, borders, dark hero/promo bands |
| `--accent` | `#D4FF00` | `bg-accent` | Neon volt accent (badges, active tier, hovers) |
| `--accent-foreground` | `#0A0A0A` | `text-accent-foreground` | Text over neon lime (WCAG AAA contrast ~17:1) |
| `--muted` | `#F4F4F5` | `bg-muted` | Secondary panels, zebra matrix headers, placeholders |
| `--muted-foreground` | `#52525B` | `text-muted-foreground` | Metadata, helper text, secondary descriptions |
| `--border` | `#0A0A0A` | `border-border` | Structural `2px` hairline/box borders |
| `--danger` | `#DC2626` | `text-danger` / `bg-danger` | MOQ deficit, suspended status, out of stock |
| `--success` | `#15803D` | `text-success` | Approved account, MOQ satisfied, delivered |

## 3. Typography Scale

Loaded cleanly via `next/font/google`:
- **Display (`font-display`)**: **Oswald** (`600`, `700`), uppercase, tight leading (`0.9`–`1.05`), wide tracking (`0.04em`–`0.16em`). Used for Hero titles, Section headers, Nav tabs, Buttons, Price callouts, Badges.
- **Mono / Body (`font-mono`)**: **Space Mono** (`400`, `700`). Used for body copy, SKUs, price tables, specs, forms, invoices, and metadata.

| Role | Font | Size | Weight | Tracking |
| --- | --- | --- | --- | --- |
| Hero H1 | Oswald | `clamp(3rem, 7vw, 6.25rem)` | 700 | `-0.01em` |
| Section H2 | Oswald | `clamp(2rem, 4vw, 3.25rem)` | 700 | `0.02em` |
| Card Title | Oswald | `1.125rem` (`18px`) | 700 | `0.04em` |
| Nav Tab / CTA | Oswald | `0.8125rem` (`13px`) | 700 | `0.15em` |
| Body / Table | Space Mono | `0.8125rem`–`0.875rem` | 400 | `0` |
| Micro Badge | Oswald | `0.6875rem` (`11px`) | 700 | `0.14em` |

## 4. Layout & Structural Patterns

- **Announcement Marquee**: Full-width black ribbon (`bg-foreground text-background`) scrolling B2B promos (`6-TIER BULK PRICING: 10 TO 1,000+ PCS`, `VERIFIED WHOLESALE ACCOUNTS ONLY`, `KHALTI & CASH ON DELIVERY`, `OFFICIAL VAT INVOICES`).
- **Connected Bordered Nav**: Desktop header links share `2px` borders using `-ml-[2px]` so tabs form a sharp continuous grid. Hovering flips background to `#D4FF00`.
- **Sticky Mobile Bottom Bar**: Shown below `md` (`<768px`) with 5 thumb-friendly targets: `HOME`, `CATALOG`, `BULK`, `CART`, `PORTAL`.
- **Print Stylesheet (`@media print`)**: Proforma and VAT invoice views hide nav/footer/marquee and print crisp black-and-white grid tables cleanly on A4.

## 5. Accessibility Checklist
- All interactive controls have explicit focus rings (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground`).
- Icon-only buttons include `aria-label`.
- Color is never the sole indicator of state (e.g., MOQ warning shows icon + explicit text `ADD X MORE UNITS`).
