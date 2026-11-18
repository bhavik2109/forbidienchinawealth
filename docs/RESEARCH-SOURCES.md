# Research Sources and Evidence Table

Checked **2026-11-18** unless stated. Main report: [PHASE-1-RESEARCH-AND-SEO-STRATEGY.md](PHASE-1-RESEARCH-AND-SEO-STRATEGY.md).

Tool caveats: page fetches were done by a fetch tool that returns rendered text (no markup, no `lang` attribute, no video). Where a fetch returned a model-written summary for part of a page, that part is marked "summary" and treated as lower confidence. Non-preapproved sources are paraphrased.

| Research Finding | Source URL | Source Type | Date Checked | Verification Status |
|---|---|---|---|---|
| Price $39 "today"; "Regular Price: $197 $97"; body mentions $49 and "$10 off" | https://forbiddenchinawealth.com/tsl | Official source | 2026-11-18 | Verified as displayed (inconsistent) |
| Same $39 / $197 / $97 / $399.50 bonus box on video page | https://forbiddenchinawealth.com/vsl | Official source | 2026-11-18 | Verified as displayed |
| 365-day money-back guarantee, "send a quick email" | /tsl, /vsl | Official source | 2026-11-18 | Seller claim |
| Bonuses titles and normal values $39 / $69 / $49 (sum $157) vs "$399.50" | /tsl | Official source | 2026-11-18 | Verified as displayed; conflict |
| Audio "layers Alpha, Gamma, and Theta" / "Hyper-Attraction Frequency" | /tsl (FAQ) | Official source | 2026-11-18 | Seller claim; unverified |
| Narrator "Leo Brandt", "Mr. Xing", offshore cable story | /tsl | Official source | 2026-11-18 | Seller narrative; unverified |
| "36,977+ Verified Customers", 4.9 vs "Based On 3,977 Reviews" | /tsl vs /vsl | Official source | 2026-11-18 | Conflicting information |
| Upsell pop-up "$29 today" linking /feds | /tsl (verbatim fetch) | Official source | 2026-11-18 | Seen; /feds not fetched |
| Funnel structure: front end $39 (+$29 downsell), $9 bump, upsell #1 $69, "3 upsells", "6-offer ecosystem" | https://forbiddenchinawealth.com/affiliates | Official source (affiliate-facing) | 2026-11-18 | Seller statement |
| Commission 75% (80% / 90% tiers); EPC $1.20; AOV $96; refund rate 6.2% | /affiliates | Official source (affiliate-facing) | 2026-11-18 | Seller statement; not for publication |
| Cookie duration | /affiliates | Official source | 2026-11-18 | **Not stated** |
| Vendor name "Golden Publishing" | /affiliates | Official source | 2026-11-18 | Verified as displayed |
| Affiliate rules: bridge page required; no direct order-form traffic; "Legit or Scam" allowed vs "Scam" listed as negative tactic | /affiliates | Official source | 2026-11-18 | Verified as displayed; scope ambiguous |
| Funnel English-only: /es /fr /de /pt /it return identical English page; buyers "mainly from English speaking countries such as the US, UK, CA, AU, and NZ" | https://forbiddenchinawealth.com/es (etc.), /affiliates | Official source | 2026-11-18 | Verified (no localized funnel found) |
| Root domain 302-redirects to https://tracking.destinypassage.org/r/fcwlead1and2 (not followed) | https://forbiddenchinawealth.com/ | Official source | 2026-11-18 | Verified redirect; destination unverified |
| Google autocomplete: "...review", "...audio" | https://suggestqueries.google.com/complete/search?client=firefox&q=forbidden+china+wealth | Search engine result | 2026-11-18 | Verified (snapshot) |
| Bing autocomplete: "...reviews", "...scam" | https://api.bing.com/osjson.aspx?query=forbidden+china+wealth | Search engine result | 2026-11-18 | Verified (snapshot) |
| Result lists for review/legit/scam/price queries dominated by anonymous content-host pages | Web-search tool (single engine, US) | Search engine result | 2026-11-18 | Verified as observed; not rank positions |
| Forum post: $37, 60-day refund, 15-30 min sessions | https://help.fumotousa.com/en-US/Community/Post/40235 | Competitor website | 2026-11-18 | Conflicts with official terms |
| Directory page: no price/refund days | https://shop-delux.lovable.app/product/forbidden-china-wealth | Competitor website | 2026-11-18 | Inspected |
| China Wealth Script pages (different product) | https://sites.google.com/view/china-wealth-script-review/home and two others | Competitor website | 2026-11-18 | Inspected; not same product |
| 8 of 13 competitor URLs failed (404/403/DNS) | see COMPETITOR-ANALYSIS.md | Competitor website | 2026-11-18 | Inaccessible |
| Competitor sitemaps/robots | see COMPETITOR-SITEMAP-ANALYSIS.md | Competitor website | 2026-11-18 | Partly accessible |
| rel="sponsored" for paid/affiliate-type links; nofollow acceptable | https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links | Technical documentation | 2026-11-18 | Verified (no date on page) |
| Canonical best practices | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls | Technical documentation | 2026-11-18 | Verified |
| Sitemap: Google ignores priority/changefreq; lastmod only if accurate | https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap | Technical documentation | 2026-11-18 | Verified |
| FAQ rich results no longer shown (changelog 2026-05-08, 2026-06-15) | https://developers.google.com/search/docs/appearance/structured-data/faqpage (returned changelog) | Technical documentation | 2026-11-18 | Verified via changelog text; FAQ page itself not read |
| Article structured data recommended properties | https://developers.google.com/search/docs/appearance/structured-data/article | Technical documentation | 2026-11-18 | Verified |
| Site move/redirect guidance (301/308, keep 1 year, avoid chains) | https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes ; .../301-redirects | Technical documentation | 2026-11-18 | Verified |
| Spam policies: thin affiliation, scaled content abuse | https://developers.google.com/search/docs/essentials/spam-policies | Technical documentation | 2026-11-18 | Verified |
| CWV thresholds LCP 2.5s, INP 200ms, CLS 0.1 | https://developers.google.com/search/docs/appearance/core-web-vitals | Technical documentation | 2026-11-18 | Verified |
| Static export: no redirects/headers/rewrites in next.config; sitemap/robots caching | https://nextjs.org/docs/app/guides/static-exports (updated 2026-08-09) | Technical documentation | 2026-11-18 | Verified |
| Metadata canonical / metadataBase | https://nextjs.org/docs/app/api-reference/functions/generate-metadata (updated 2026-11-06) | Technical documentation | 2026-11-18 | Verified |
| Vercel redirects, cleanUrls, headers | https://vercel.com/docs/redirects ; https://vercel.com/docs/project-configuration/vercel-json | Technical documentation | 2026-11-18 | Verified; trailingSlash details from summary |
| GA4 custom events via gtag('event', ...) | https://developers.google.com/analytics/devguides/collection/ga4/events | Technical documentation | 2026-11-18 | Verified |
| IndexNow protocol | https://www.indexnow.org/documentation | Technical documentation | 2026-11-18 | Verified (key-format text inconsistent) |
| Bing Webmaster Guidelines | https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a | Technical documentation | 2026-11-18 | **Inaccessible** (title only returned) |
| FTC: disclose material connections near the endorsement; home-page-only disclosure not enough; "affiliate link" alone inadequate (summary) | https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking (page dated June 2023) | Government/regulatory | 2026-11-18 | Verified (affiliate wording partly from summary) |
| FTC Disclosures 101 | https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers (Nov 2019) | Government/regulatory | 2026-11-18 | Verified |
| FTC Consumer Reviews and Testimonials Rule, effective 2024-10-21 | https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers (URL from search; page not read) | Government/regulatory | 2026-11-18 | Search-result summary only; page itself not read |
| FTC earnings-claims / Business Opportunity Rule | https://www.ftc.gov/business-guidance/resources/selling-work-home-or-other-business-opportunity-revised-rule-may-apply-you-1 (URL from search; page not read) | Government/regulatory | 2026-11-18 | Search-result summary only; applicability to an affiliate publisher not assessed |
