# Mobile Audit (baseline, before changes)

Run **2026-11-18** on the previous build (crimson/gold design) with `tests/mobile_audit.py`. 17 content/legal routes + the 404 page = 18 routes, each at 8 viewports (320x700, 360x800, 390x844, 430x932, 768x1024, 1024x768, 1366x768, 1440x1000) = 144 route/viewport probes. Evidence: `test-artifacts/before/audit.json` and screenshots `test-artifacts/before/<viewport>_<page>.png` (home, review, price, faq). Plan: [MOBILE-OPTIMIZATION-PLAN.md](MOBILE-OPTIMIZATION-PLAN.md). Results after fixing: [MOBILE-QA-REPORT.md](MOBILE-QA-REPORT.md).

## Pages inspected

Home; product-name page; review; legit; how it works; price; benefits; complaints; FAQ; story fact-check; About; Contact; Affiliate disclosure; Editorial policy; Privacy; Terms; Disclaimer; 404. Languages: **English only** (no other language is published; see [MULTILINGUAL-SEO-STRATEGY.md](MULTILINGUAL-SEO-STRATEGY.md)).

## Findings

| Page | Viewport | Problem | Severity | Recommended fix | Status |
|---|---|---|---|---|---|
| All 17 routes | All 8 | Interactive controls under 44 px: brand link, disclosure link, footer links, breadcrumb "Home", header "View offer" and menu elements (136 of 144 probes flagged) | High | 44 px minimum height/width on every standalone control; disclosure text moved into a paragraph so its inline link is exempt | Fixed |
| Review, price, how-it-works (tables) | 320, 360 (3 probes) | Tables with 3 columns scroll horizontally on small phones | High | Convert tables to stacked, labelled cards below 640 px | Fixed |
| All pages | 320-430 | Body text read 15.x px in the probe | Low (probe artefact) | The probe measured the first `<p>` in `<main>`, which was a small eyebrow or note. Real prose was 17 px. Probe corrected to measure prose; prose now 16.2-17.9 px | Verified |
| All pages | < 1024 | Menu built with `<details>`: no Escape, no outside-tap close, no `aria-expanded` | Medium | Replace with an accessible client component | Fixed |
| All pages | < 768 | Sticky CTA did not account for the iOS safe area and could sit over footer links | Medium | Safe-area padding; hide when the footer is visible | Fixed |
| Home | 320-430 | LCP element was the decorative hero SVG (about 3.4 s render delay in Lighthouse) | High (performance) | Show the illustration only from 900 px, as a CSS background | Fixed (see performance report) |
| All pages | 320 | Brand name truncated beside the header button | Medium | Hide the header button below 360 px; the hero, inline and sticky CTAs remain | Fixed |
| All pages | All | Design differed from the vendor's visual language | n/a (separate brief) | Vendor-based design system | Done |
| Horizontal overflow | All | None found | n/a | n/a | OK |
| Console / HTTP errors | All | None found | n/a | n/a | OK |
| Affiliate links | All | Exact link and `rel="sponsored"` everywhere | n/a | n/a | OK |
| Images | All | One decorative image, with `width`/`height`; none broken | n/a | n/a | OK |

## Baseline summary

| Metric | Result |
|---|---|
| Route/viewport probes | 144 |
| Probes with horizontal overflow | 0 |
| Probes with an issue of any kind | 136 (mostly small tap targets) |
| Tables scrolling horizontally | 3 probes |
| Console/HTTP errors | 0 |
| Wrong affiliate links | 0 |

## Limits

- Emulated Chromium only; real devices and Safari/Firefox were not used.
- The tap-target probe excludes inline links inside paragraphs, list items of prose and table cells (the WCAG target-size inline exception).
