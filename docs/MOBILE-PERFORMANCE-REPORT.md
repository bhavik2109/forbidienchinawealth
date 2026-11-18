# Mobile Performance Report

Measured **2026-11-18**. Lighthouse 13.6.0, mobile emulation, simulated throttling (Lighthouse default: slow 4G, 4x CPU), against the production export served locally with gzip (like Vercel's compression), plus Playwright timing at 390 px. Raw files: `test-artifacts/lighthouse/*.json`. The machine was running other work at the same time, so **lab numbers are noisy**: repeat runs moved TBT by several hundred milliseconds. These are lab results, not field data (no CrUX/real-user data exists, since the domain is not live). Related: [MOBILE-QA-REPORT.md](MOBILE-QA-REPORT.md).

## Final Lighthouse results (mobile)

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS | Speed index | Transfer |
|---|---:|---:|---:|---:|---|---|---|---|---|---|
| Home | 71 | 100 | 100 | 100 | 1.9 s | 1.9 s | 1,540 ms | 0.001 | 3.7 s | 264 KiB |
| Product-name page | 81 | 100 | 100 | 100 | 1.3 s | 1.3 s | 770 ms | 0 | 2.3 s | 238 KiB |
| Review | 71 | 100 | 100 | 100 | 2.2 s | 2.2 s | 1,170 ms | 0.001 | 3.7 s | 244 KiB |
| Legit | 81 | 100 | 100 | 100 | 1.6 s | 1.6 s | 740 ms | 0 | 2.5 s | 237 KiB |
| Price | 83 | 100 | 100 | 100 | 1.1 s | 1.1 s | 670 ms | 0 | 2.1 s | 237 KiB |
| FAQ | 88 | 100 | 100 | 100 | 1.0 s | 1.0 s | 490 ms | 0 | 1.6 s | 236 KiB |

## Core Web Vitals against targets

| Metric | Target | Result | Verdict |
|---|---|---|---|
| LCP | 2.5 s | 1.0-2.2 s (lab, all six pages) | Met in the lab |
| CLS | 0.1 | 0-0.001 | Met |
| INP | 200 ms | **Not measurable in a lab run** (needs real interactions or field data). Lighthouse TBT is the proxy | Not verified |
| TBT (proxy) | 200 ms | 490-1,540 ms | **Not met** |

## Before and after

| Date state | Home perf | Home LCP | Notes |
|---|---:|---|---|
| Earlier build (uncompressed local server, hero SVG as an `<img>`) | 52 | 5.1 s | LCP element was the decorative hero image: 3.4 s element render delay (main thread busy) |
| After making the hero a CSS background shown from 900 px, plus gzip on the test server | 71-73 | 1.9-2.1 s | Phones download no hero image; the LCP element is now text |

(The earlier run also differed in server compression, so part of the gain is test-setup realism, not only the code change.)

## What costs time

| Finding | Detail |
|---|---|
| JavaScript | About 466 KB uncompressed (very roughly 120-140 KB over the wire with gzip, estimated from total transfer; not measured separately): React/Next runtime in two main chunks. Scripting about 1.0-1.3 s of main-thread time under 4x CPU slowdown |
| Unused JavaScript | Lighthouse estimates about 187 KiB unused; it is framework code that cannot be removed without leaving Next.js |
| CSS | About 24 KB (Tailwind v4 output), one request |
| Fonts | Lora and Inter variable fonts, about 47 KB + 37 KB, preloaded by `next/font`, `swap` |
| Images | None on phones (hero illustration loads only from 900 px) |
| Third-party | None, unless `NEXT_PUBLIC_GA4_ID` is set (then the Google tag loads after interaction) |
| Requests | About 10-11 per page |
| Playwright timing at 390 px (unthrottled, local) | LCP 0.4-0.6 s, CLS 0 |

## What was done

- Removed the LCP image from phones (CSS background above 900 px).
- Used `next/font` (self-hosted, no render-blocking font CSS).
- Replaced `next/link` with plain anchors (no prefetch traffic, less client JS).
- Kept the sticky CTA, menu and analytics as small client components only.
- No animation libraries, no third-party scripts, no icon fonts.

## What was not possible within the brief

- **TBT under 200 ms:** the page still hydrates a full React tree. A framework without hydration for static pages (for example Astro, as used for another project of yours) would remove most of the 466 KB. The brief fixes Next.js, so this is documented, not changed.
- **Field data / INP:** requires the live domain and real visitors (Search Console CrUX or GA4 web-vitals).
- **WebPageTest and PageSpeed Insights:** not run (they need the public URL). Run both once the domain is live and compare with these lab numbers.

## Recommended next steps

1. After deployment: run PageSpeed Insights on the live URL for the home, review and price pages and record field data when available.
2. Consider converting the sticky CTA and menu to CSS-only (a `<details>` menu with a small script for Escape) if TBT becomes a ranking concern.
3. If TBT matters more than staying on Next.js, evaluate a static-HTML framework.
