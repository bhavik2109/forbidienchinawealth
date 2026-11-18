# Mobile QA Report

Run **2026-11-18** on the production static export (`out/`) served locally. Tools: Playwright (Chromium, touch + mobile emulation) via `tests/mobile_audit.py` and `tests/mobile_qa.py`; Lighthouse 13.6 for accessibility. Evidence in `test-artifacts/`. Baseline: [MOBILE-AUDIT.md](MOBILE-AUDIT.md). Performance: [MOBILE-PERFORMANCE-REPORT.md](MOBILE-PERFORMANCE-REPORT.md).

## Automated layout audit (`tests/mobile_audit.py`)

17 routes x 8 viewports (320x700, 360x800, 390x844, 430x932, 768x1024, 1024x768, 1366x768, 1440x1000) = 136 probes, plus the 404 page at each viewport (144 total).

| Check | Before | After |
|---|---|---|
| Horizontal overflow | 0 | **0** |
| Console errors / HTTP errors | 0 | **0** |
| Standalone controls under 44 px | 136 probes | **0** |
| Tables scrolling horizontally | 3 probes | **0** (cards below 640 px) |
| Body (prose) text under 16 px at 320-430 | 0 (probe artefact earlier) | **0** (min 16.0 px at 360) |
| Affiliate links not exact / not sponsored | 0 | **0** |
| Broken images / images without width+height | 0 / 0 | **0 / 0** |
| Probes with any issue | 136 | **0** |

## Functional checks (`tests/mobile_qa.py`)

Run at 320, 360, 390 and 430 px. **80 checks, 80 passed, 0 failed.**

| Check | Result |
|---|---|
| Menu button visible, at least 44x44, `aria-expanded` false by default | Pass x4 |
| Menu opens; links at least 44px tall; no overflow when open | Pass x4 |
| Escape closes the menu and returns focus to the button | Pass x4 |
| Outside tap closes the menu | Pass x4 |
| Menu link navigates; browser Back returns | Pass x4 |
| First Tab focuses the skip link | Pass x4 |
| Affiliate links present, exactly `https://forbiddenchinawealth.com?&shield=bd08d2jcedctnbc40qe0r2py1i&tid=org`, `rel` contains `sponsored` | Pass x4 |
| Inline CTA at least 44px tall and fully inside the viewport | Pass x4 |
| FAQ accordion opens and closes on tap | Pass x4 |
| Sticky CTA not shown on the first screen | Pass x4 |
| Sticky CTA appears after scrolling, height 65px (under 90px) | Pass x4 |
| Sticky CTA hidden when the footer is visible (never covers footer links) | Pass x4 |
| Sticky CTA can be dismissed | Pass x4 |

Note: the first run showed 3 failures for "sticky hidden at footer". Cause: the test scrolled with the page's smooth scrolling and read the result too early. Fixed in the test (`behavior: 'instant'`) and re-run: all pass.

## GA4 event

With `window.gtag` replaced by a stub, clicking an inline CTA called `gtag('event', 'affiliate_cta_click', {cta_location: 'inline-1', source_page: 'forbidden-china-wealth-price'})`. This verifies the wiring only; **no real GA4 property was connected**.

## Accessibility

| Check | Result |
|---|---|
| Lighthouse accessibility, 6 pages | 100 on all (contrast, names, landmarks, `lang`, headings) |
| Keyboard: skip link, menu, FAQ (native `<details>`) | Pass |
| Focus visibility | Custom 3px outline on `:focus-visible` (visual check only) |
| Reduced motion | Transitions disabled under `prefers-reduced-motion` (CSS; not tested with the emulation flag) |
| Screen-reader testing | **Not performed** |

## Screenshots

`test-artifacts/before/` (old design) and `test-artifacts/final/` (current), each with home, review, price and FAQ at 320, 360, 390, 430, 768 and 1440 px, plus full-page home at 320/360/390. Visual review of 390 px review page and 320 px home: dark hero with measured gold glow, centred cream headline, readable body, 52px green CTA, no clipping.

## Remaining issues and limits

| Item | Status |
|---|---|
| Real devices, Safari, Firefox | Not tested (Chromium emulation only) |
| Multilingual layouts (long German words, etc.) | N/A: no other language is published |
| Cross-page back/forward cache and slow-network behaviour | Not tested |
| Total Blocking Time | Above target in the lab (see performance report) |
| About/Contact placeholders | Visible text `[PLACEHOLDER]` (owner must supply real details) |
