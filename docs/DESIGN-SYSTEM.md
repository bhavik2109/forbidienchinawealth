# Design System

Source of truth: `app/globals.css` (`@theme` tokens and CSS variables), `app/layout.tsx` (fonts), `components/`. Measured vendor values are in [VENDOR-DESIGN-ANALYSIS.md](VENDOR-DESIGN-ANALYSIS.md). `[M]` = measured on the vendor, `[D]` = our deliberate deviation.

## Tokens

| Token | Value | Origin |
|---|---|---|
| `--color-ink` | `#1A120B` | [M] |
| `--color-ink-2` | `#3A2B14` | [M] |
| `--color-muted` | `#5A4E3E` | [M] |
| `--color-cream` | `#FAF4E6` | [M] |
| `--color-cream-2` | `#FDF8ED` | [M] |
| `--color-cream-3` | `#F5F1E6` | [M] |
| `--color-line` | `#E6DCC4` | [D] derived border |
| `--color-gold` / `-mid` / `-deep` | `#D4A843` / `#B8892E` / `#8B6914` | [M] |
| `--color-hero-text` / `-sub` | `#F5E6C8` / `#D4BE8E` | [M] |
| `--color-dark` | `#0A0705` | [M] |
| `--color-footer` / `-text` | `#0F0A06` / `#8B7D6A` | [M] |
| CTA gradient | `#16A34A` to `#15803D` | [D] vendor goes `#4ADE40` to `#15803D`; the lighter stops give white text under 3:1 contrast, so the top is darkened (white on `#16A34A` is about 3.3:1, accepted for the 17-20px bold button text; the small header button is solid `#15803D`, about 5:1) |
| Fonts | Lora (headings, body), Inter (buttons, UI) | [M]; loaded with `next/font/google` (self-hosted at build, `display: swap`) |

## Scale

| Token | Rule | Check |
|---|---|---|
| `--fs-body` | `clamp(1rem, .9rem + .45vw, 1.25rem)` | 16.2px @390 [M 16], 17.9px @768 [M 18.4], 20px @1440 (vendor 22px; capped because our pages are information-dense, not a sales letter) |
| `--fs-h1` | `clamp(1.65rem, 1.1rem + 2.2vw, 2.75rem)` | 26.4px @390 (vendor 24px; raised so long review headlines read well), 34.5px @768 (32.3), 44px @1440 (44, exact) |
| `--fs-h2` | `clamp(1.4rem, 1.2rem + .9vw, 1.875rem)` | 22.7px @390 (22), 26.1px @768 (22), 30px @1440 (30, exact) |
| `--fs-h3` | `clamp(1.2rem, 1.05rem + .6vw, 1.5rem)` | |
| Line height | 1.55 body [M], 1.27 headings | |
| Gutters | 18px mobile, 22px from 640px [M] | |
| Prose width | 780px [M] | text width equals vendor: 736 / 724 / 354 / 324 px |
| Section padding | `clamp(36px, 5vw, 56px)` | [D] within the 36-52px mobile range requested |
| Header height | 56px | [D] compact |
| Radii | 6px buttons, 10px images/cards | [M] |

## Components

| Component | File | Notes |
|---|---|---|
| Disclosure bar | `components/Chrome.tsx` | Top of every page; `<p>` so the inline link needs no 44px target |
| Header | `Chrome.tsx`, `MobileMenu.tsx` | Compact; desktop nav from 1024px; header CTA hidden below 360px (brand would truncate) |
| Mobile menu | `MobileMenu.tsx` | Button with `aria-expanded`/`aria-controls`; closes on Escape (focus returns), outside tap and link tap; links 48px high |
| Hero | `PageView.tsx`, `.hero` | Dark band with the measured gold glow; centred cream H1; breadcrumb inside; home gets a two-column variant (the illustration is a CSS background shown from 900px, so phones do not download it) |
| Sections | `PageView.tsx` | Body is split at each `<h2>` into alternating white/cream sections [M] |
| Tables | `PageView.tsx` (`labelTables`), `.prose table` | Real tables from 640px; stacked cards below, with a data-label on each cell |
| Callout (`.note`) | `globals.css` | Cream gradient, gold left border [D] |
| CTA button | `Cta.tsx`, `.btn-cta` | Inter 900 uppercase, 6px radius, vendor shadow; `.sm` variant for header/sticky |
| CTA box | `Cta.tsx`, `.cta-box` | Dark gold-glow band like the vendor's offer band; disclosure inside |
| Sticky mobile CTA | `StickyCta.tsx` | Phones only; after scrolling ~1 screen; hides when the footer is visible; dismissible; safe-area padding |
| FAQ | `.faq details` | Native `<details>`; 48px summary |
| Footer | `Chrome.tsx` | Measured colours and 50/30 padding; links 44px |

## What is deliberately not copied

Vendor logos, product artwork, photographs, copy, the exit pop-up, the "As seen on" strip, fake-urgency elements, and the VSL. Our header, brand name, disclosure bar and trust pages stay distinct so the two sites cannot be confused.
