# Technical SEO References

Researched **2026-11-18** from official documentation. Sources and statuses: [RESEARCH-SOURCES.md](RESEARCH-SOURCES.md). Implementation results: [TECHNICAL-SEO-AUDIT.md](TECHNICAL-SEO-AUDIT.md).

| Topic | Documented requirement | Applied in project |
|---|---|---|
| Static export | `output: 'export'` writes HTML to `out/`. Unsupported: redirects, rewrites, headers in `next.config`, default image optimisation, ISR, Server Actions, dynamic routes without `generateStaticParams`. | `next.config.ts` uses `output: "export"`, `images.unoptimized`. No unsupported features used. |
| Redirects | Must be done by the host. Vercel: `vercel.json` `redirects` (308 by default when `permanent: true`; `statusCode` overrides). `cleanUrls: true` redirects `/x.html` to `/x` with 308. | `vercel.json` has 7 redirects. **Not tested on Vercel.** |
| Dynamic segment prefetch | Static export of a `[slug]` route produced prefetch requests that 404 on a plain static server (observed locally). | Replaced with one route file per page and plain anchors, 0 resource 404s locally. Vercel behaviour for the dynamic version not tested. |
| Canonical | Self-referencing, absolute, consistent with internal links and sitemap; one method only. Next `alternates.canonical` renders `<link rel="canonical">`; `metadataBase` resolves relative URLs; trailing slashes are normalised. | `metaFor()` sets absolute canonical; home canonical is `https://forbidienchinawealth.com` (no trailing slash, as Next emits it) and sitemap/JSON-LD match. |
| Sitemap | Canonical indexable URLs; Google ignores `priority`/`changefreq`; `lastmod` only if accurate. `sitemap.ts` is a cached Route Handler (use `dynamic = "force-static"`). | `app/sitemap.ts` with `force-static`; URL and `lastModified` only. |
| Robots | `robots.ts` or static file; include sitemap URL. | `app/robots.ts` (allow all, sitemap line). |
| Structured data | Article supports `author`, `headline`, `image`, `datePublished`, `dateModified` (ISO 8601). Use real Person/Organization for author. **FAQ rich results are no longer shown in Google Search** (changelog 2026-05-08/06-15). | Organization, WebSite (home), Article + BreadcrumbList (content pages). No FAQPage, no ratings, no Product/Review. Author is the Organization because no real author identity exists yet. |
| Affiliate links | `rel="sponsored"` preferred for paid/affiliate-type links; `nofollow` acceptable; multiple values allowed. | Every link to forbiddenchinawealth.com is `rel="sponsored noopener"`; checked in `scripts/verify.mjs`. |
| Thin affiliation | Google lists affiliate pages that copy merchant text with no added value as spam; value = original reviews, comparisons, price info. | Original text; no copied sales copy; facts dated and labelled. |
| Core Web Vitals | Good: LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1. | System fonts, one SVG hero, ~3 small JS chunks needed for hydration. **Not measured** (no Lighthouse/CrUX run). |
| GA4 | `gtag('event', name, params)` after the Google tag loads; verify in DebugView/Realtime; recommended-events list does not cover custom events. | `affiliate_cta_click` with `cta_location`, `source_page`. Loads only if `NEXT_PUBLIC_GA4_ID` is set. Event wiring tested with a stubbed `gtag`; real GA4 **not tested**. Custom dimensions must be registered in GA4 for reports. |
| IndexNow / Bing | Key file at site root; POST up to 10,000 URLs. Bing Webmaster Guidelines page was not retrievable. | Not implemented (needs the final domain/hosting and a key). |
| Vercel case sensitivity | Paths are not lowercased automatically; routing is case-sensitive when vercel.json defines routes. | All slugs lowercase. |
| Hreflang | Only for pages that exist, reciprocal, self-referencing. | **Not applied**: single-language site (see [MULTILINGUAL-SEO-STRATEGY.md](MULTILINGUAL-SEO-STRATEGY.md)). |

Known doc gaps: Next.js sitemap/robots caching under export was inferred from the sitemap page text and **confirmed empirically** by the build (both emitted static files).
