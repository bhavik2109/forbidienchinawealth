# URL Migration Plan

Proposed 2026-11-18, **pending approval**. Main report: [PHASE-1-RESEARCH-AND-SEO-STRATEGY.md](PHASE-1-RESEARCH-AND-SEO-STRATEGY.md). Mapping: [KEYWORD-TO-URL-MAPPING.md](KEYWORD-TO-URL-MAPPING.md).

## Key facts

- The existing 18-file HTML site is **committed locally only (1e64594); not pushed; not live; no verified indexing.** There is no ranking equity at stake, so a mis-redirect costs nothing in SEO today. I did **not** check Google/Bing indexing of `forbidienchinawealth.com` (not possible before launch; not assumed).
- Old URLs end in `.html`. Next.js static export normally outputs clean paths; Vercel `cleanUrls` redirects `/x.html` to `/x` with 308 (Vercel docs, updated 2026-08-14).
- Next.js static export **does not support `redirects` in next.config**; use `vercel.json` (Next.js docs 2026-08-09; Vercel redirects docs 2026-09-18).
- Google guidance: redirect each old URL to its matching new URL, avoid dumping everything on the home page, keep chains short, keep redirects at least one year, update canonicals/sitemap/internal links.

## Migration table

| Current URL | Proposed URL | Migration action | Redirect requirement | Canonical destination | SEO risk |
|---|---|---|---|---|---|
| /index.html | / | Rewrite content (re-scope) | 308 /index.html → / | / | None |
| /is-forbidden-china-wealth-legit.html | /is-forbidden-china-wealth-legit | Keep, update facts | 308 (cleanUrls) | self | None |
| /does-forbidden-china-wealth-work.html | /how-does-forbidden-china-wealth-work | Merge content | 301 | target | None (not indexed) |
| /forbidden-china-wealth-how-to-use.html | /how-does-forbidden-china-wealth-work | Merge content | 301 | target | None |
| /forbidden-china-wealth-reviews.html | /forbidden-china-wealth-review | Merge into review | 301 | target | None |
| /forbidden-china-wealth-price.html | /forbidden-china-wealth-price | Keep, absorb refund + bonuses | 308 (cleanUrls) | self | None |
| /forbidden-china-wealth-refund.html | /forbidden-china-wealth-price#refund | Merge (section) | 301 (fragment cannot be in canonical) | /forbidden-china-wealth-price | None |
| /forbidden-china-wealth-bonuses.html | /forbidden-china-wealth-price#bonuses | Merge (section) | 301 | /forbidden-china-wealth-price | None |
| /forbidden-china-wealth-complaints.html | /forbidden-china-wealth-complaints | Keep, differentiate | 308 | self | Overlap with legit page |
| /forbidden-china-wealth-free-download.html | /forbidden-china-wealth-faq | Merge answer | 301 | target | None |
| /forbidden-china-wealth-frequency-explained.html | /forbidden-china-wealth-frequency-explained (or story URL) | Hold pending decision | 308 | self | Decision pending |
| /about.html, /contact.html, /affiliate-disclosure.html, /disclaimer.html | same without .html | Keep, improve | 308 | self | None |
| /privacy-policy.html, /terms-and-conditions.html | same without .html | Keep, improve | 308 | self | None |
| /404.html | custom 404 | Keep | n/a | n/a | None |
| *(new)* | /forbidden-china-wealth (product hub), /forbidden-china-wealth-benefits, /forbidden-china-wealth-faq, /editorial-policy | Create | n/a | self | None |

Implemented in `vercel.json` (7 redirects, **not tested on Vercel**): /index.html, does-work, how-to-use, reviews, refund, bonuses, free-download. `.html` removal for kept pages relies on `cleanUrls: true`.

New canonical domain everywhere: `https://forbidienchinawealth.com` (owner-confirmed 2026-11-18). Affiliate destination: `forbiddenchinawealth.com` (different domain, never to be confused).

## Rollback

The HTML site folder was later removed on the owner's instruction; the only copy is the git bundle `C:\Users\LENOVO\backups\forbidienchinawealth-html-1e64594.bundle` (restore with `git clone`). Rollback now means restoring from that bundle. No DNS or redirect state was changed.

## Open items (do not assume)

- Where the site will be hosted (Vercel vs Hostinger) and who controls DNS: **not verified**.
- If a hosting change happens after launch, a new redirect set is required; plan for it before indexing.
