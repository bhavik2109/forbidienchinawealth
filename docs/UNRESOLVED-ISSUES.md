# Unresolved Issues and Blockers

As of **2026-11-18**. Claim-level uncertainty is in [UNVERIFIED-CLAIMS-AND-OPEN-QUESTIONS.md](UNVERIFIED-CLAIMS-AND-OPEN-QUESTIONS.md). Summary: [FINAL-IMPLEMENTATION-REPORT.md](FINAL-IMPLEMENTATION-REPORT.md).

## Blocked on you (information or authorisation only you can give)

| # | Issue | Why it matters | Placeholder / interim |
|---|---|---|---|
| 1 | **Publisher identity**: name, location, truthful description, contact email | Trust and Google's expectation of clear authorship; FTC/ClickBank-facing legal pages | `[PLACEHOLDER: ...]` on About and Contact; `lib/site.ts` `PUBLISHER`; verify script lists placeholder pages. Article author is the Organization. |
| 2 | **Hosting and DNS decision** (Vercel vs Hostinger) and who controls DNS for forbidienchinawealth.com | Redirect mechanism, deployment, hreflang/canonical host | Not assumed. Both artefacts exist: HTML site (Hostinger style) and Next.js static export (Vercel config). |
| 3 | **Authorisation to push/deploy** | Not granted | Local commits only. |
| 4 | **GA4 measurement ID** (`NEXT_PUBLIC_GA4_ID`) and Search Console / Bing verification | Tracking and indexing | GA4 is off until the variable is set. |
| 5 | **"Scam" wording**: the affiliate page lists "Forbidden China Wealth Scam" as a prohibited negative tactic but allows "Legit or Scam" (under a heading about Metaverse platforms) | Possible program violation | The new site avoids "scam" in titles/H1s (uses "Is Forbidden China Wealth Legit?"). Confirm with the affiliate manager if scam-intent pages (Bing suggests "scam") are wanted. |
| 6 | **Affiliate-manager permissions**: written OK for organic branded SEO (the program gives keyword ideas but no brand-term rules), use of the product name in domain | Risk of termination/clawback | Unknown. Not assumed. |
| 7 | **Where the affiliate link lands**: root URL 302s to `tracking.destinypassage.org/r/fcwlead1and2`; the owner asked to use the TSL as the destination but supplied the root link | Visitor experience and attribution | Link unchanged. Not followed (to avoid registering a click). |
| 8 | **Docs location**: `docs/` is in the repo; static export deploys only `out/`, but the HTML repo (Hostinger auto-deploy) would publish docs if copied there | Internal research exposed publicly | Docs now live only in the Next repo (moved out of the HTML repo). |

## Technical items not completed

| # | Issue | Status |
|---|---|---|
| 9 | Deployment and redirect testing on Vercel | Not done (no authorisation). `vercel.json` validated for syntax/targets only. |
| 10 | Core Web Vitals / Lighthouse / PageSpeed measurements | Not run. |
| 11 | Structured-data validation in Google tools | Not run (needs live URL). |
| 12 | Real-device and cross-browser mobile testing | Only Chromium at 390 px tested. |
| 13 | Bing Webmaster Guidelines text | Not retrievable. |
| 14 | Google vs Bing SERP comparison, People Also Ask, SERP features, keyword metrics | No tool access; documented in the SERP and keyword reports. |
| 15 | Multilingual pages | Deliberately not built: funnel is English-only (see [MULTILINGUAL-SEO-STRATEGY.md](MULTILINGUAL-SEO-STRATEGY.md)). |
| 16 | Main review length: 1,148 words vs 2,500-3,500 target | The target is "where research supports". We have not used the product, so more words would be filler. Left shorter on purpose. |
| 17 | Supporting informational articles (manifestation explainers) | Not built: not justified by evidence yet (Phase 4 candidates in KEYWORD-RESEARCH.md). |
| 18 | Old HTML site | **Removed on the owner's instruction (2026-11-18).** Only copy: git bundle `C:\Users\LENOVO\backups\forbidienchinawealth-html-1e64594.bundle` (verified; commit 1e64594). It contained outdated statements and must not be republished unfixed. |
| 19 | IndexNow/Bing key file | Not created (needs final host). |

## Risks to watch

- Seller facts change (price, refund, bonuses, upsells, customer counts). Re-check immediately before launch (`VERIFIED_ON` in `lib/site.ts`, and "checked" dates on pages).
- The TSL and VSL disagree with each other on social proof; the seller may edit either.
- Competitor pages that rank today live on user-content hosts and appeared unstable (many 404/403).
