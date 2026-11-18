# Multilingual SEO Strategy

Checked **2026-11-18**. Main report: [PHASE-1-RESEARCH-AND-SEO-STRATEGY.md](PHASE-1-RESEARCH-AND-SEO-STRATEGY.md).

## Decision

**No translated pages were created.** The evidence does not support them, and the project rules say not to claim product support for a language without verification. The site ships English-only (`en`, with `inLanguage: en` in schema). The architecture below is ready for languages if evidence changes.

## Evidence on language support

| Check | Result | Status |
|---|---|---|
| Sales letter language | English (headline and body) | Verified |
| `/es`, `/fr`, `/de`, `/pt`, `/it` on forbiddenchinawealth.com | All return HTTP 200 with the **same English page** (2,489 chars, headline "Forbidden China Wealth: Rewire Your Mind for Abundance"). These are not translations. | Verified |
| Language selector / hreflang / translation mentions on /tsl | None found (fetch returns text, not markup, so `<link rel=alternate>` and `lang` could not be inspected) | Verified for visible text; markup unknown |
| Affiliate page statements about buyers | "mainly from English speaking countries such as the US, UK, CA, AU, and NZ" | Verified |
| Root URL | 302 to a third-party tracking domain (not followed) | Landing content unknown |
| Search demand in other languages | Not researched (no tool) | Not verified |

Conclusion: the funnel a visitor lands on is English. Publishing Spanish/French/German/Portuguese/Italian review pages would send non-English readers to an English sales page and would be doorway-style content with no evidence of demand.

## Reference: Derila Ergo project (inspected locally)

Path: `AffiliateMarketing/Derila-Ergo` (static HTML, Hostinger).

| Aspect | What it does |
|---|---|
| Routes | One folder per language (`/de/`, `/ar/`, `/ja/`, ... about 20 locale folders each with `index.html`) |
| hreflang | Annotations in `index.html` (en, de, el, ar, he, id, ms, tl-ph, hi, fi, ja, nl, no, pl, sl, sv, th, tr, zh-cn, x-default) |
| Sitemaps | `sitemap.xml` (17 URLs) plus `sitemap-localized.xml` (18 URLs, localized home pages) |
| Notes from its readme | Localized pages are short overviews that need native-speaker review |
| What to improve (our judgment) | It was not verified that the seller's funnel supports each language; localized pages are overviews, not full parity; no Next.js/Vercel equivalent exists to reuse |

Not copied: the Derila site's content or hreflang values.

## Ready-to-use design if evidence changes

Unlock conditions (all required per language): (1) the official funnel serves that language, verified; (2) search demand evidence (autocomplete/SERP) in that language; (3) a human-reviewable full translation of each page, not machine doorways; (4) localized disclosure.

| Item | Plan |
|---|---|
| Routes | `/es/forbidden-china-wealth`, etc. Product name never translated. Localized slugs only if keyword research supports them. |
| Canonical | Self-referencing on every language page |
| hreflang | Reciprocal sets with `x-default` pointing to English; only for pages that exist |
| Sitemap | Single sitemap with `xhtml:link` alternates, or `sitemap-{lang}.xml` plus an index |
| Switcher | Plain links to the equivalent page; no IP-based redirects |
| Content | Localized title, description, headings, disclosure; no region-specific pricing invented |
| Priority order if unlocked | Spanish, then others, based on evidence at that time (not decided) |

Status: **deferred / blocked on evidence**, not an implementation failure.
