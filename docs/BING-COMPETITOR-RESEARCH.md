# Bing Competitor Research

Checked **2026-11-18**. Main report: [PHASE-1-RESEARCH-AND-SEO-STRATEGY.md](PHASE-1-RESEARCH-AND-SEO-STRATEGY.md). SERP detail: [GOOGLE-BING-SERP-ANALYSIS.md](GOOGLE-BING-SERP-ANALYSIS.md).

## What could and could not be done

| Requirement | Status |
|---|---|
| Search Bing specifically for the 13 listed queries | **Not possible as specified.** The available search tool is a single US web search; it cannot be pointed at Bing. Bing result pages were therefore **not** observed. |
| Bing autocomplete | **Done** via Bing's suggestion endpoint (below). |
| Record ranking URLs per query | Done for 7 queries on the single-engine tool; order is not a verified rank and cannot be attributed to Bing. |
| Compare Google vs Bing results | **Not possible** with these tools (open gap). |
| Locale/market | The tool is US-only. UK/CA/AU/NZ results not checked. |

Queries run on the single-engine tool: "Forbidden China Wealth review", "Is Forbidden China Wealth legit", "Forbidden China Wealth scam complaints", "Forbidden China Wealth price where to buy", "Forbidden China Wealth Leo Brandt frequency audio", "Forbidden China Wealth youtube free download", "wealth manifestation audio program review is it worth it". **Not run:** official website, benefits, refund, how it works, 5-minute ritual (as separate queries).

## Bing autocomplete (real, 2026-11-18)

| Typed | Bing suggestions |
|---|---|
| forbidden china wealth | forbidden china wealth reviews; forbidden china wealth scam |
| forbidden china wealth review | forbidden china wealth reviews; forbidden laws of wealth; forbidden money making books |
| forbidden china wealth scam | forbidden china wealth scam; forbidden laws of wealth |
| is forbidden china wealth | forbidden china wealth scam; forbidden china wealth reviews; forbidden laws of wealth; the wealth of china; wealth inequality in china; wealth and poverty in china |

## Domains seen for product-name queries (not verified as Bing)

| Domain | Type | Notes |
|---|---|---|
| contra.com | User-content platform | Several FCW "review/scam exposed" pages; the ones fetched returned 404 |
| filmfreeway.com | Film-festival platform | Several FCW "review" pages; fetches returned 403 |
| sites.google.com | Google Sites | China Wealth Script pages (different product) |
| help.fumotousa.com | Help-centre forum | FCW review post (inspected) |
| shop-delux.lovable.app | Affiliate directory | FCW product page (inspected) |
| forbiddenchinawealth.pages.dev | Unknown | Appeared in results; hostname does not resolve now |
| newswire.com | Press-release host | Similar-product reviews; one URL 404 |

The official domain did **not** appear in the result lists observed.

## Implications

- Bing suggests "scam" and "reviews" for the product name. The affiliate page allows "Legit or Scam" wording but names "Forbidden China Wealth Scam" as a negative tactic; wording decision is pending (see [UNRESOLVED-ISSUES.md](UNRESOLVED-ISSUES.md)).
- Name collisions ("forbidden laws of wealth", books about China) mean titles should keep "Forbidden China Wealth" plus "audio/program/review" qualifiers.
- To complete Bing research: manual Bing checks in incognito for the 13 queries, or Bing Webmaster Tools data after launch.
