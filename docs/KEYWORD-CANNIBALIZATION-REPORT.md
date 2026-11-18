# Keyword Cannibalization Report

Assessed **2026-11-18**, before launch. No Search Console or Bing data exists yet, so overlap is judged from intent and content, not from observed queries. Inventory: [CONTENT-INVENTORY.md](CONTENT-INVENTORY.md). Mapping: [KEYWORD-TO-URL-MAPPING.md](KEYWORD-TO-URL-MAPPING.md).

## Overlap pairs

| Pair | Shared queries | How they differ | Controls | Residual risk |
|---|---|---|---|---|
| `/` vs `/forbidden-china-wealth` | "forbidden china wealth", "what is" | Home presents the publication and routes; the hub explains the product, the timeline and terms | Home title leads with "Explained: Independent Research"; no product-feature detail on Home | Medium: both mention the product name. Watch which one Google picks for the bare name |
| `/forbidden-china-wealth` vs `/forbidden-china-wealth-review` | "forbidden china wealth review" (partial) | Hub is descriptive; review evaluates (claim-by-claim, testimonials, checklist) | Hub does not use "review" as its primary term in the title H1; review holds the evaluation | Medium |
| `/is-forbidden-china-wealth-legit` vs `/forbidden-china-wealth-complaints` | "scam", "complaints" | Legit gives the verdict structure (sale real vs claims true); complaints gives concerns and what to do if something goes wrong | Complaints carries no verdict; legit has the checks table | Medium-High: closest pair. If both rank for the same queries, merge complaints into legit |
| `/forbidden-china-wealth-review` vs `/is-forbidden-china-wealth-legit` | "is it worth it", "legit" | Review is overall; legit is trust-only | Review links to legit rather than repeating the checks | Low-Medium |
| `/how-does-forbidden-china-wealth-work` vs `/forbidden-china-wealth-benefits` | "benefits", "does it work" | How-it-works explains the mechanism and research; benefits lists subjective effects | Benefits references the research briefly and links out | Medium: benefits is thin; merge if no distinct demand |
| `/forbidden-china-wealth-price` vs `/forbidden-china-wealth-faq` | "price", "refund" | Price holds dated facts and the refund mechanics; FAQ gives 1-2 line answers that link to price | FAQ answers are short and link out | Low |
| `/forbidden-china-wealth-frequency-explained` vs review/how-it-works | "frequency", "Leo Brandt" | Claim-by-claim story check | Review and how-it-works summarise in one paragraph and link | Low |

## Decisions already taken to prevent duplication

- Reviews, refund, bonuses, how-to-use and free-download pages from the earlier site were folded into their stronger parents; redirects are in `vercel.json`.
- Foreign-language and keyword-variant doorway pages were not created.
- No page was created for other products found in competitor sitemaps.

## Monitoring plan (after launch)

1. In Google Search Console and Bing Webmaster Tools, review the Performance report by query for the 8 pages; flag any query where two URLs alternate.
2. If `complaints` and `legit` split the same queries, merge `complaints` into `legit` (301) and keep the problem-resolution table.
3. If `benefits` earns no impressions after about 90 days, merge it into `how-it-works` (301).
4. Re-check titles/H1s so only one URL leads with each primary keyword.
