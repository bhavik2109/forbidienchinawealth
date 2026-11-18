# Technical SEO Audit (Next.js static export)

Run **2026-11-18** on the production build in `out/`. References: [TECHNICAL-SEO-REFERENCES.md](TECHNICAL-SEO-REFERENCES.md). Summary: [FINAL-IMPLEMENTATION-REPORT.md](FINAL-IMPLEMENTATION-REPORT.md).

## Commands run

| Command | Result |
|---|---|
| `npm install` (next 16.4.6, react 19, tailwindcss 4, typescript) | Succeeded, 0 vulnerabilities reported |
| `npm run typecheck` (`tsc --noEmit`) | Passed |
| `npm run build` (`next build`, static export) | Succeeded: 21 static pages generated (17 content/legal, home, 404, `_not-found`, robots, sitemap) |
| `npm run verify` (`scripts/verify.mjs`) | Passed (details below) |
| Browser QA (Playwright, Chromium, local static server) | Passed on 18 URLs at 1280 px and 390 px (details below) |

## Automated checks (`scripts/verify.mjs`) - passed

| Check | Result |
|---|---|
| Every page has `<title>` and meta description; all unique | Pass (17 pages) |
| Exactly one `<h1>` per page; `<html lang="en">` | Pass |
| Self-referencing canonical equals `https://forbidienchinawealth.com/<slug>` (home without trailing slash) | Pass |
| No `noindex` on indexable pages; 404 is `noindex` | Pass |
| JSON-LD parses; no `FAQPage`; no rating/Review schema | Pass |
| Every link to forbiddenchinawealth.com equals the exact supplied affiliate link and has `rel="sponsored"` | Pass: 30 affiliate links |
| No affiliate parameters on our own domain | Pass |
| All internal `href="/..."` resolve to an exported page | Pass |
| Every `<img>` has non-empty alt and an existing src | Pass |
| Sitemap lists exactly the 15 indexable pages (About and Contact are `noindex` while they contain placeholders), canonical host, no duplicates; robots.txt has the sitemap line | Pass |
| `vercel.json` redirect targets exist | Pass (syntax and targets only) |

Warnings (accepted): hub title is 74 characters (the owner-suggested title); the editorial-policy page contains the words "fake urgency, countdowns" (a statement of what we will not do).

## Browser QA - passed

| Check | Result |
|---|---|
| Console/resource errors across all pages (desktop and mobile) | 0 (after replacing the dynamic route and `next/link`; see below) |
| Horizontal overflow at 1280 px and 390 px | None (a 14 px overflow introduced by a header change was found and fixed) |
| Sticky mobile CTA appears after scrolling | Yes (390 px, after 1500 px scroll) |
| `affiliate_cta_click` event | Fires with `{cta_location: "inline-1", source_page: "forbidden-china-wealth-price"}` when `window.gtag` is a stub |

## Issues found and fixed during testing

| Issue | Root cause | Fix | Re-test |
|---|---|---|---|
| FAQPage schema on pages (carried over from the HTML site design) | Google no longer shows FAQ rich results | Not implemented in the new build; FAQs are visible HTML only | verify script fails the build if FAQPage appears |
| Home canonical `…com` vs sitemap `…com/` mismatch | Next normalises the root canonical to no trailing slash | Sitemap and JSON-LD use the same form | Pass |
| 100+ `404` resource requests per run | Dynamic `[slug]` export + Next link prefetch requested RSC files named differently from the exported files | One route file per page; plain `<a>` links | 0 errors |
| Mobile header overflow (14 px) | `nowrap` CTA + brand text | Smaller brand text on mobile, truncate, tighter padding | No overflow |
| Verify script false positive on breadcrumb text "Review" | Over-broad regex | Tightened to `"@type":"Review"` | Pass |

## Not tested / not verified (do not treat as passed)

| Item | Status |
|---|---|
| Deployment on Vercel and `vercel.json` redirects/cleanUrls/headers behaviour | **Not tested** (no deployment authorised) |
| Real GA4 data collection (no measurement ID) | **Not tested**; only the event call with a stub |
| Core Web Vitals / Lighthouse / PageSpeed | **Not measured** |
| Accessibility beyond alt text, `lang`, labels, focus styles, 44 px targets | No automated a11y audit run |
| Structured-data validation in Google's Rich Results Test / Schema validator | **Not run** (needs live URL); JSON-LD only checked for valid JSON and absence of disallowed types |
| Indexing in Google/Bing | Not applicable (not published) |
| Rendering on real phones and other browsers (Safari, Firefox) | Not tested |
| Redirect behaviour for old `.html` URLs | Not tested (HTML site is not live either) |

## Bundle observations

Static export JS chunks total about 620 KB uncompressed in `out/_next` (mostly the Next/React runtime); CSS about 20 KB; one SVG hero (~2 KB) and a 1200x630 PNG used only for social previews. No third-party scripts unless `NEXT_PUBLIC_GA4_ID` is set.
