# Content Inventory

State on **2026-11-18** after the content improvements. Word counts are main-content words from the built HTML. Decisions use the scheme in [ANTI-THIN-CONTENT-AUDIT.md](ANTI-THIN-CONTENT-AUDIT.md). Overlaps: [KEYWORD-CANNIBALIZATION-REPORT.md](KEYWORD-CANNIBALIZATION-REPORT.md). Evidence: [CONTENT-SOURCE-REGISTER.md](CONTENT-SOURCE-REGISTER.md). Nothing is indexed yet: the domain is not live.

| URL | Primary Keyword | Search Intent | Unique Purpose | Supporting Pages | Words | Status |
|---|---|---|---|---|---:|---|
| `/` | (publication / brand) | Navigational | Research summary: short answer, facts-at-a-glance table, six findings, claim-vs-check table, common questions, method, reader paths | all guides | 1,091 | APPROVE (rebuilt after feedback that the first version was thin: it described the site, not the product) |
| `/forbidden-china-wealth` | forbidden china wealth | Informational | Product entity hub: what it is, purchase-to-decision timeline, glossary, what is unverified | review, legit, how-it-works, price, benefits, complaints, faq | 986 | IMPROVE (below 1,800 target; limited by what can be verified without using the product) |
| `/forbidden-china-wealth-review` | forbidden china wealth review | Commercial investigation | Full evaluation: facts vs claims, how the pitch is built, testimonial analysis, add-on costs, decision checklist | hub, price, complaints, how-it-works, benefits, faq | 1,939 | APPROVE (below 2,500; no first-hand testing, so no padding) |
| `/is-forbidden-china-wealth-legit` | is forbidden china wealth legit | Trust | Two questions: real/refundable vs claims true; checks performed; refund reality; what would change the view | complaints, price, faq | 942 | APPROVE |
| `/how-does-forbidden-china-wealth-work` | how does forbidden china wealth work | Informational | The ritual, the seller's mechanism, independent research, established vs unsupported, fair 30-day test | story, benefits, faq | 929 | APPROVE |
| `/forbidden-china-wealth-price` | forbidden china wealth price | Pre-purchase | Dated price, price conflicts, bonuses math, add-ons, refund mechanics (365 vs ClickBank 60 days) | review, legit, complaints, faq | 889 | APPROVE |
| `/forbidden-china-wealth-benefits` | forbidden china wealth benefits | Informational | Subjective routine benefits vs claimed outcomes; what research supports | review, how-it-works, faq | 541 | IMPROVE (thin; candidate to merge into how-it-works if data shows no demand) |
| `/forbidden-china-wealth-complaints` | forbidden china wealth complaints | Trust | Buyer-concerns guide (no invented complaints) plus a problem-resolution table | legit, price, review, faq | 629 | IMPROVE (overlaps legit; keep distinct as a "what to check/what to do" page) |
| `/forbidden-china-wealth-faq` | forbidden china wealth faq | Q&A | 15 short answers incl. refund after 60 days, research, free download | hub, review, price, legit | 609 | APPROVE |
| `/forbidden-china-wealth-frequency-explained` | (no evidenced query) | Fact check | Claim-by-claim check of the origin story | review, how-it-works, legit | 650 | APPROVE (low priority; re-evaluate with search data) |
| `/about` | n/a | Trust | Publisher info | editorial policy, disclosure | 161 | NOINDEX TEMPORARILY (contains `[PLACEHOLDER]` text; supply real details first) |
| `/contact` | n/a | Trust | Contact and where purchase support lives | price | 102 | NOINDEX TEMPORARILY (placeholder email) |
| `/affiliate-disclosure` | n/a | Trust | Disclosure | editorial policy | 139 | APPROVE |
| `/editorial-policy` | n/a | Trust | Research and independence rules | contact | 146 | APPROVE |
| `/disclaimer`, `/privacy-policy`, `/terms-and-conditions` | n/a | Legal | Required legal text | n/a | 106-126 | APPROVE |

Consolidated or removed URLs (old HTML site, now redirected in `vercel.json`): does-it-work and how-to-use into how-it-works; reviews into review; refund and bonuses into price; free-download into the FAQ. See [URL-MIGRATION-PLAN.md](URL-MIGRATION-PLAN.md).

Languages: English only (see [MULTILINGUAL-SEO-STRATEGY.md](MULTILINGUAL-SEO-STRATEGY.md)).

Note: `about` and `contact` now carry `noindex, follow` and are excluded from the sitemap (`noindex: true` in `lib/pages.ts`). Remove that flag when the placeholders are replaced with real publisher details. The sitemap therefore lists 15 URLs.
