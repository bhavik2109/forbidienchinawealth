# Competitor Sitemap Analysis

Checked **2026-11-18**. Main report: [PHASE-1-RESEARCH-AND-SEO-STRATEGY.md](PHASE-1-RESEARCH-AND-SEO-STRATEGY.md). Pages themselves: [COMPETITOR-ANALYSIS.md](COMPETITOR-ANALYSIS.md).

Method: for each competitor domain, `/robots.txt`, `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` were requested (no access controls bypassed; blocked responses were left). Only publicly served files were read. A URL appearing in a sitemap does **not** mean it is indexed.

## Sitemap availability

| Domain | robots.txt | Sitemap found | Notes |
|---|---|---|---|
| help.fumotousa.com | 200, no Sitemap line | None (404 on all three) | Forum-style help centre |
| shop-delux.lovable.app | 200, declares sitemap | `/sitemap.xml`, ~150 URLs (model count, unverified) | Affiliate product directory |
| sites.google.com/view/china-wealth-script-review | host robots 200, no Sitemap | None | Google Sites page; no sitemap per page |
| contra.com | 200, declares sitemap | Index of several hundred child sitemaps | User-content platform; 3 children sampled, only first ~40 KB of each read verbatim |
| filmfreeway.com | 403 (blocked) | `/sitemap.xml` 301 to a static-assets sitemap with 41 URLs | No matches; robots blocked, so not pursued further |
| www.newswire.com | 200, declares sitemap index | 22 child sitemaps; 3 sampled | No matches in what was read |

## Relevant URLs found

Only one competitor sitemap listed anything relevant:

| Competitor | Page URL | Likely Keyword | Search Intent | Relevant to Our Site? | Recommended Action |
|---|---|---|---|---|---|
| shop-delux.lovable.app | /product/forbidden-china-wealth | forbidden china wealth (review/where to buy) | Commercial investigation | Yes (direct) | Already analysed in COMPETITOR-ANALYSIS.md. No new page needed; our review/hub target this intent with verified facts. |
| shop-delux.lovable.app | /category/wealth | wealth manifestation products | Browsing | No | None |
| shop-delux.lovable.app | /product/the-wealth-signal, /the-dubai-wealth-secret, /dubai-wealth-secret, /midas-manifestation, /15-minute-manifestation, /the-38-second-manifestation, /lost-gospel-of-abundance, /chi-manifestation-mantra, /the-forbidden-secret, /god-of-wealth-bracelet | Other products' names | Other products | No | Do not create pages for other products (outside scope; doorway risk) |
| contra.com | /s/... and /p/... entries mentioning "manifest" / "wealth" (unverified summary) | Unrelated freelance listings | n/a | No | None |

Not found in any competitor sitemap: FCW-specific pricing, FAQ, complaint, legitimacy or language-specific pages. Those exist only as the sitemap-less pages discovered via search (see SERP analysis).

## Conclusions

1. Competitor sitemaps provide **almost no keyword ideas** beyond the product-name review intent we already target.
2. The dominant competitors are single pages on content-hosting platforms, not sites with page clusters, so there is no cluster to mirror and none should be invented.
3. No competitor publishes language-specific FCW pages (consistent with the English-only funnel).
4. Recommendation: no new pages from this analysis. Revisit with Search Console/Bing data after launch.

## Limits

contra.com and newswire.com are huge multi-tenant platforms; reading ~40 KB of each child sitemap is not exhaustive. The model summaries of unread portions are not verified.
