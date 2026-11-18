# Phase 1: Research and SEO Strategy (Forbidden China Wealth bridge site)

Date of research: 2026-11-18. Status: **Phase 1 research complete. Update (later the same day, after the owner authorised autonomous work): the site was rebuilt in Next.js in `../forbidienchinawealth-next` (local commits only; nothing pushed or deployed). Sections 6-8 below reflect the final URL set including the new `/forbidden-china-wealth` product hub. See [FINAL-IMPLEMENTATION-REPORT.md](FINAL-IMPLEMENTATION-REPORT.md).** Supporting files are in this `docs/` folder and are cross-referenced below rather than repeated.

Legend: **Verified** = read on the official page or official documentation on 2026-11-18. **Seller claim** = stated by the seller, not independently checked. **Unverified** = could not be confirmed. **Conflict** = sources disagree. Evidence table: [RESEARCH-SOURCES.md](RESEARCH-SOURCES.md). Open items: [UNVERIFIED-CLAIMS-AND-OPEN-QUESTIONS.md](UNVERIFIED-CLAIMS-AND-OPEN-QUESTIONS.md).

Research method limits (read first):
- The search tool available is one US web search, so I **cannot separate Google from Bing results** and I did not observe true rank positions, People Also Ask boxes or SERP features. Result lists below are "appeared in the results", not "ranks #N".
- Google and Bing **autocomplete** were fetched directly from their suggestion endpoints (real data, separate engines).
- No keyword-volume or difficulty tool was available. Every volume/difficulty cell is "Not verified. No reliable keyword metric available."
- I read the sales pages as page text. **I did not watch the VSL video** and cannot report its spoken content.

---

## 1. Executive Summary

**Current website status.** An 18-file static HTML site (11 content pages, 6 info pages, 404) exists in `forbidienchinawealth/`, committed locally on `master` (1e64594), **not pushed, not live, not indexed**. Because nothing is indexed, there is **no existing SEO equity to protect**; URL changes cost nothing in rankings today.

**Product understanding.** Forbidden China Wealth (sold by "Golden Publishing" per the affiliate page; checkout via ClickBank) is a ~5-minute digital audio track marketed as a "Hyper-Attraction Frequency" for attracting money, listened to daily for 30 days, with three bonus guides and a 365-day refund promise. It is a manifestation/self-improvement audio, not an investment product. Details: [PRODUCT-VERIFICATION-REPORT.md](PRODUCT-VERIFICATION-REPORT.md).

**Main SEO opportunities.**
1. The result lists I saw for review/legit/scam queries are dominated by anonymous pages on content hosts (contra.com, filmfreeway.com, sites.google.com, newswire.com, a forum post, a lovable.app directory). Of 13 competitor pages I tried to read, 8 were dead (404/403/DNS), and none of the 5 readable ones named an author, had a contact route, or gave verified price and refund detail. A named, transparent publisher with verified specifics has room to be the most trustworthy result. ([COMPETITOR-ANALYSIS.md](COMPETITOR-ANALYSIS.md))
2. Bing autocomplete suggests "forbidden china wealth reviews" and "forbidden china wealth scam"; Google autocomplete suggests "review" and "audio". No suggestions appeared for price or "is". ([KEYWORD-RESEARCH.md](KEYWORD-RESEARCH.md))
3. Conflicting competitor facts ($37/60-day vs official $39/365-day) are a content gap an accurate page can fill.

**Main technical and conversion risks.**
- **Existing site contains statements now known to be outdated or unsupported** (see section 3): says the audio contents are unstated (the sales letter names Alpha/Gamma/Theta layers), says "PDF-style" bonuses (delivery format not stated), says no company name appears (affiliates page shows "Golden Publishing"), cites only the 36,977 customer figure (the VSL says 3,977 reviews), and describes upsells vaguely (the affiliate page lists a $9 bump, upsells and downsells).
- **FAQPage schema is on 10 pages; Google has deprecated FAQ rich results** (changelog entries dated 2026-05-08 and 2026-06-15). Remove.
- **Publisher identity is a placeholder** (no named publisher, author or verified mailbox). This is the largest trust gap.
- Disclosure placement: FTC guidance says a single disclosure elsewhere is not enough; it should sit with each recommendation.
- **Hosting is undecided and unverified.** The current site assumes Hostinger/.htaccess; the approved rebuild targets Vercel. DNS state is unknown.
- **Affiliate-program rules** (affiliates page): do not send traffic straight to order forms; do not link the vendor's own legal pages as yours; "Forbidden China Wealth Scam" is named as a prohibited negative tactic in one section, while "Legit or Scam" is allowed. Scope of that rule is ambiguous (see open questions).

**Recommended strategy.** Rebuild in Next.js static export on Vercel with ~9 money/support pages plus trust pages, consolidating 7 overlapping existing pages. Lead with verified specifics, separate seller claims from facts on every page, per-CTA disclosure, no FAQ schema, no invented metrics. Defer supporting informational articles until SERP checks justify them.

**Overall readiness assessment.** Research phase: complete with disclosed gaps. Build readiness: **not ready to publish**: blocked on publisher identity, hosting/DNS decision, and a recheck of price/refund immediately before launch. Conversion readiness of the existing site: **5/10** (section 9).

---

## 2. Product Research Report

Full detail with quotes and conflicts: [PRODUCT-VERIFICATION-REPORT.md](PRODUCT-VERIFICATION-REPORT.md). Summary (all checked 2026-11-18):

| Item | Finding | Source | Status |
|---|---|---|---|
| Identity | "The Forbidden China Wealth"; vendor shown as "Golden Publishing" on affiliate page; TSL/VSL footers show only "© 2026 Forbidden China Wealth" | /affiliates, /tsl, /vsl | Verified (as displayed) |
| Format | Digital audio track delivered by email; sales copy says 100% digital, no shipping | /tsl | Seller claim |
| Ritual | Listen once daily, 5 minutes, headphones, 30 days | /tsl | Seller claim |
| Audio contents | TSL FAQ says it layers Alpha, Gamma, Theta frequencies ("Hyper-Attraction Frequency"); no evidence given | /tsl | Seller claim, unverified |
| Price | $39 "today"; "Regular Price: $197 $97"; body text also says $49 and "$10 off"; upsell popup "$29 today" | /tsl, /vsl | Verified as displayed; **inconsistent** |
| Refund | 365-day money-back, by email; no address or process stated | /tsl, /vsl | Seller claim |
| Bonuses | 3: Wealth Myths ($39), Wealth Blueprint ($69), 3-Day Early Wealth Gameplan ($49) = $157 vs banner "$399.50"; delivery format not stated | /tsl | Verified as displayed; **conflict** |
| Upsells | Affiliate page: front end $39 (+$29 downsell), $9 bump, upsell #1 $69 (+downsell), "3 upsells", "6-offer ecosystem" | /affiliates | Seller statement; funnel not walked through |
| Commission | 75% (80% on application, 90% at 50 front-end sales); EPC $1.20; AOV $96; refund rate 6.2%; cookie duration **not stated** | /affiliates | Seller statement; affiliate-facing, do not publish |
| Social proof | TSL: 4.9, "36,977+ verified customers", 70 countries; VSL: "Based On 3,977 Reviews" | /tsl, /vsl | **Conflict**, unverified |
| Origin story | Narrator "Leo Brandt", ex-telecom engineer, alias "Mr. Xing", offshore cable, 1950s Mao-era origin | /tsl | Seller narrative, unverified |

**Verified facts vs claims.** Only the *terms as displayed* (price, bonus titles, guarantee wording, ClickBank checkout) are verifiable. Everything about origin, frequencies, results and customer numbers is a seller claim.

---

## 3. Existing Website Audit (18 HTML pages)

Word counts are main-content words measured by script on 2026-11-18. Primary keyword is the page's intended target. Titles/descriptions are unique; canonicals point to `forbidienchinawealth.com`.

| URL | Page purpose | Primary keyword | Content quality | SEO issues | Recommendation |
|---|---|---|---|---|---|
| `/` (index.html) | Overview + hub | forbidden china wealth review | Decent, 701 words; contains outdated facts | FAQPage schema (deprecated); targets "review", which the new plan assigns to a dedicated review URL; "PDF-style" bonus and "no company name" statements | **Improve** (re-scope to brand/what-is; fix facts) |
| `/is-forbidden-china-wealth-legit.html` | Legit vs scam | is forbidden china wealth legit | Good structure, 724 words; needs updated seller/upsell facts | FAQPage schema; says no company shown | **Keep + improve** |
| `/does-forbidden-china-wealth-work.html` | Evidence/does it work | does forbidden china wealth work | Reasonable, 646 words; overlaps how-it-works | Autocomplete showed nothing for "does forbidden china wealth"; overlaps with how-to-use | **Consolidate** into how-does-it-work |
| `/forbidden-china-wealth-reviews.html` | Testimonial analysis | forbidden china wealth reviews | 626 words; useful analysis but cites only TSL figures | Cannibalises main review; conflicting counts not shown | **Consolidate** into the review page |
| `/forbidden-china-wealth-price.html` | Price | forbidden china wealth price | 540 words; hardcodes $39 | Needs "at time of writing + date" framing; upsells vague | **Keep + improve** (absorb refund + bonuses) |
| `/forbidden-china-wealth-refund.html` | Refund guide | forbidden china wealth refund | 541 words | Overlaps price; no email/process exists on seller pages | **Consolidate** into price |
| `/forbidden-china-wealth-bonuses.html` | Bonuses | forbidden china wealth bonuses | 491 words | Thin as standalone; "PDF-style" assumption | **Consolidate** into price |
| `/forbidden-china-wealth-how-to-use.html` | Usage + test log | how to use forbidden china wealth | 492 words | Overlaps how-it-works | **Consolidate** into how-does-it-work |
| `/forbidden-china-wealth-frequency-explained.html` | China-story fact check | (no evidenced query) | 587 words; unique value | Says audio contents unstated (outdated); no demand evidence | **Investigate further** then keep as low-priority support page |
| `/forbidden-china-wealth-complaints.html` | Red flags/what to check | forbidden china wealth complaints | 569 words; no invented complaints | Overlap risk with legit page | **Improve**; keep distinct as "what to check before buying" |
| `/forbidden-china-wealth-free-download.html` | Free/YouTube/Spotify | forbidden china wealth free download | 485 words | No autocomplete or SERP evidence of demand | **Consolidate** into FAQ |
| `/about.html` | Publisher info | n/a | 164 words, generic | No named publisher/author | **Improve** when identity supplied |
| `/contact.html` | Contact | n/a | 119 words | Mailbox contact@forbidienchinawealth.com **unverified to exist** | **Improve** |
| `/affiliate-disclosure.html` | Disclosure | n/a | 135 words | Fine; add "independent affiliate publisher, not creator/owner" line | **Keep + improve** |
| `/disclaimer.html` | Disclaimer | n/a | 139 words | Needs required financial-claims wording | **Improve** |
| `/privacy-policy.html` | Privacy | n/a | 129 words | Generic; GA4 not yet covered | **Improve** |
| `/terms-and-conditions.html` | Terms | n/a | 124 words | Generic | **Keep** |
| `/404.html` | Error page | n/a | 61 words | None found; noindex set | **Keep** |

Cross-cutting issues: FAQ schema on 10 pages; per-page disclosure is present (top bar + note beside CTAs) but there is no sticky CTA and no GA4; palette is crimson/gold, not the approved navy/gold; mobile layout was **not tested** (only a desktop screenshot of the homepage was viewed). Sitemap uses `priority`/`changefreq`, which Google ignores. Editorial Policy page is missing.

---

## 4. Competitor and SERP Analysis

Full tables: [GOOGLE-BING-SERP-ANALYSIS.md](GOOGLE-BING-SERP-ANALYSIS.md) and [COMPETITOR-ANALYSIS.md](COMPETITOR-ANALYSIS.md).

Honest count: the request was ≥5 competitors "where available". Pages about **Forbidden China Wealth** that I could actually read: **2** (a forum post and a lovable.app directory page). Pages about the **different** product "China Wealth Script" that I could read: **3** (used only for pattern comparison, not as FCW competitors). The rest returned 404, 403 or DNS errors. This is a research gap, disclosed rather than padded.

Summary of observed patterns: anonymous authorship; undisclosed or minimal affiliate disclosure; vague or contradictory price/refund ($37/60 days on one page vs official $39/365 days); templated section structures; hidden/shortened affiliate links; boilerplate copied across products.

---

## 5. Keyword Research

Full tables with sources: [KEYWORD-RESEARCH.md](KEYWORD-RESEARCH.md). Metrics: **Not verified. No reliable keyword metric available.** Evidence for demand is limited to autocomplete suggestions and the presence of result pages.

| Keyword | Search Intent | Priority | Target Page | Evidence/Source |
|---|---|---|---|---|
| forbidden china wealth review | Commercial investigation | High | /forbidden-china-wealth-review | Google autocomplete (suggested); Bing "...reviews" suggested |
| forbidden china wealth reviews | Commercial investigation | High (variant, same page) | /forbidden-china-wealth-review | Bing autocomplete |
| forbidden china wealth scam | Commercial investigation | Medium | /is-forbidden-china-wealth-legit | Bing autocomplete; see affiliate-rule caution |
| is forbidden china wealth legit | Commercial investigation | High | /is-forbidden-china-wealth-legit | Seed; Bing "is..." suggests scam/reviews |
| forbidden china wealth audio | Informational | Medium | / and /how-does-forbidden-china-wealth-work | Google autocomplete |
| what is forbidden china wealth | Informational | High | / | Seed; no suggestion data |
| how does forbidden china wealth work | Informational | Medium | /how-does-forbidden-china-wealth-work | Seed; no suggestion data |
| forbidden china wealth price / cost | Transactional-investigation | Medium | /forbidden-china-wealth-price | Seed; **no suggestions returned** |
| forbidden china wealth complaints | Commercial investigation | Low-Medium | /forbidden-china-wealth-complaints | Seed |
| forbidden china wealth youtube / free download | Navigational/piracy | Low | /forbidden-china-wealth-faq | Seed; SERP returned only review pages |
| money manifestation audio, can you manifest wealth, how do i manifest wealth | Informational | Phase 4 candidates | TBD | Google autocomplete for "wealth manifestation audio" |

---

## 6. Keyword-to-URL Mapping (proposed)

Detailed rules and cannibalization controls: [KEYWORD-TO-URL-MAPPING.md](KEYWORD-TO-URL-MAPPING.md).

| Proposed URL | Primary Keyword | Secondary Keywords | Search Intent | Content Objective |
|---|---|---|---|---|
| `/` | (independent research publication; brand) | forbidden china wealth research | Navigational | Introduce the publication and method, route to guides |
| `/forbidden-china-wealth` | forbidden china wealth | what is forbidden china wealth, audio, program explained, official website | Informational/navigational | Product entity hub: what it is, what you receive, claims vs facts, links to every detail page |
| `/forbidden-china-wealth-review` | forbidden china wealth review | reviews, honest review, experience | Commercial investigation | Main money page; verified facts vs claims; verdict |
| `/is-forbidden-china-wealth-legit` | is forbidden china wealth legit | legit or scam, real or fake | Trust | Separate "sold and refundable" from "claims true" |
| `/how-does-forbidden-china-wealth-work` | how does forbidden china wealth work | does it work, five minute ritual, how to use | Informational | Seller's mechanism, what is unproven, fair 30-day test |
| `/forbidden-china-wealth-price` | forbidden china wealth price | cost, refund, bonuses, where to buy | Pre-purchase | Dated price/refund/bonus/upsell facts |
| `/forbidden-china-wealth-benefits` | forbidden china wealth benefits | subjective benefits | Informational | Routine benefits vs financial outcomes |
| `/forbidden-china-wealth-complaints` | forbidden china wealth complaints | red flags, what to check | Trust | Pre-purchase checklist, no invented complaints |
| `/forbidden-china-wealth-faq` | forbidden china wealth faq | free download, youtube, crypto, investment | Q&A | Short original answers |
| `/forbidden-china-wealth-frequency-explained` | (none evidenced) | leo brandt, mr xing story | Fact check | **Pending decision** (see section 12) |
| Legal/trust | n/a | n/a | n/a | About, Contact, Affiliate Disclosure, Editorial Policy, Privacy, Terms, Disclaimer |

---

## 7. Final Website Architecture

```mermaid
flowchart TD
  H["/ Home: publication"] --> HUB["/forbidden-china-wealth (product hub)"]
  HUB --> R
  H --> R["/forbidden-china-wealth-review (money page)"]
  H --> L["/is-forbidden-china-wealth-legit"]
  H --> W["/how-does-forbidden-china-wealth-work"]
  H --> P["/forbidden-china-wealth-price"]
  H --> F["/forbidden-china-wealth-faq"]
  R --> P
  R --> C["/forbidden-china-wealth-complaints"]
  R --> W
  R --> B["/forbidden-china-wealth-benefits"]
  R --> F
  L --> C
  L --> P
  W --> B
  P --> F
  S["/forbidden-china-wealth-frequency-explained (pending)"] --> R
  W --> S
  T["Trust: about, contact, affiliate-disclosure, editorial-policy, privacy, terms, disclaimer"]
  H -.footer.-> T
  R -.footer.-> T
  R --> CTA(["Affiliate CTA: official offer"])
  P --> CTA
  L --> CTA
```

Navigation (header): Home, Review, Is it legit?, How it works, Price, FAQ. Footer: all pages plus trust pages. Every important page is reachable in ≤2 clicks from home. Breadcrumbs on all non-home pages.

---

## 8. URL Migration Plan

Full detail: [URL-MIGRATION-PLAN.md](URL-MIGRATION-PLAN.md). Because the old site is not live or indexed, redirects are low-risk hygiene (protects any bookmarks/shared links and the "preserve URLs" goal). Summary:

| Current URL | Proposed URL | Action | Redirect | Canonical | SEO risk |
|---|---|---|---|---|---|
| /index.html | / | Improve | .html→ clean | / | None |
| *(new)* | /forbidden-china-wealth | Create (product hub) | n/a | self | None |
| /is-forbidden-china-wealth-legit.html | /is-forbidden-china-wealth-legit | Keep | 308 .html→clean | self | None |
| /does-forbidden-china-wealth-work.html | /how-does-forbidden-china-wealth-work | Consolidate | 301 | target | None (not indexed) |
| /forbidden-china-wealth-how-to-use.html | /how-does-forbidden-china-wealth-work | Consolidate | 301 | target | None |
| /forbidden-china-wealth-reviews.html | /forbidden-china-wealth-review | Consolidate | 301 | target | None |
| /forbidden-china-wealth-price.html | /forbidden-china-wealth-price | Keep | 308 | self | None |
| /forbidden-china-wealth-refund.html | /forbidden-china-wealth-price | Consolidate | 301 | target | None |
| /forbidden-china-wealth-bonuses.html | /forbidden-china-wealth-price | Consolidate | 301 | target | None |
| /forbidden-china-wealth-complaints.html | /forbidden-china-wealth-complaints | Improve | 308 | self | Overlap with legit |
| /forbidden-china-wealth-free-download.html | /forbidden-china-wealth-faq | Consolidate | 301 | target | None |
| /forbidden-china-wealth-frequency-explained.html | same (or renamed) | Investigate | 308 | self | Decision pending |
| about, contact, affiliate-disclosure, disclaimer, privacy-policy, terms-and-conditions (.html) | same without .html | Keep/Improve | 308 | self | None |

Implementation note (documented in [TECHNICAL-SEO-REFERENCES.md](TECHNICAL-SEO-REFERENCES.md)): Next.js static export does **not** support `redirects` in next.config, so redirects must live in `vercel.json` (or the host's rules).

---

## 9. Conversion Strategy

Scores are **reviewer judgment of the existing 18-page site as a skeptical first-time visitor, not measured data.** Mobile was not tested.

| Area | Score | Reasoning | Required improvements |
|---|---|---|---|
| First impression | 6 | Clear headline, disclosure bar, original illustration; palette differs from approved spec | Navy/gold/cream redesign; clearer value line |
| Design quality | 6 | Clean, consistent; template-derived | Premium components, sticky CTA |
| Product understanding | 6 | Explains the product, but some facts are now outdated | Fix audio contents, bonus format, upsells, company name |
| Content credibility | 5 | Careful tone, but no named publisher/author; few external sources | Real publisher identity, citations, dated facts |
| Transparency | 7 | Disclosure bar + beside each CTA + dedicated page; "not the seller" stated | Add Editorial Policy; keep disclosure adjacent to every CTA |
| Objection handling | 6 | Legit/refund/complaints covered | FAQ page, upsell/refund-process specifics |
| CTA placement | 6 | CTAs after major sections; no sticky CTA | Subtle mobile sticky CTA; GA4 `affiliate_cta_click` |
| Mobile experience | 5 | Responsive CSS inherited; **untested** | Test at 360/390/768 widths, fix issues |
| **Overall conversion readiness** | **5** | Honest and clear but unpublished, anonymous, partly outdated | Complete Phases 2-6 |

What could stop a skeptic trusting the site: no named person/company behind it; contact mailbox unverified; no sources for general claims; no first-hand experience (we have not bought or heard the audio, which is honestly stated); FAQ/Complaints wording that could read as boilerplate.

---

## 10. Technical SEO Plan

Documentation with dates and caveats: [TECHNICAL-SEO-REFERENCES.md](TECHNICAL-SEO-REFERENCES.md). Key decisions:

| Topic | Recommendation | Basis |
|---|---|---|
| Next.js static export | `output: 'export'`; Server Components only at build time; custom loader or unoptimized images | Next.js docs (updated 2026-08-09) |
| Redirects/headers | Not supported by static export; use `vercel.json` | Next.js + Vercel docs |
| Canonical | `alternates.canonical` per page, absolute URLs, self-referencing, consistent with internal links/sitemap | Next.js generateMetadata docs; Google canonical docs |
| Sitemap | `app/sitemap.ts` with `force-static`/export check; canonical URLs only; accurate `lastModified`; drop priority/changefreq reliance | Google ignores those fields |
| Robots | `app/robots.ts` or static robots.txt; Sitemap line | Next.js docs |
| Structured data | Organization, WebSite, Article, BreadcrumbList only. **No FAQPage** | Google FAQ deprecation (2026) |
| Affiliate links | `rel="sponsored noopener"` (+ `target="_blank"` optional) | Google outbound-link docs |
| GA4 | Google tag + `gtag('event','affiliate_cta_click',{cta_location, source_page})`; verify in DebugView/Realtime; register custom dimensions in GA4 | GA4 docs |
| Core Web Vitals | Targets LCP ≤2.5s, INP <200ms, CLS <0.1; self-hosted fonts, minimal JS | Google docs |
| Vercel | Static `out` deploy; clean URLs via `cleanUrls`; redirects in vercel.json | Vercel docs |
| Bing | IndexNow + Bing Webmaster Tools; **Bing Webmaster Guidelines text was not retrievable** | Gap |

---

## 11. Implementation Roadmap

| Phase | Deliverables | Dependencies | Acceptance criteria |
|---|---|---|---|
| 2: Foundation + design | Next.js/TS/Tailwind project, navy/gold/cream design system, layout, header/footer, disclosure + sticky CTA components, trust pages with placeholders, sitemap/robots, vercel.json redirects, GA4 event wiring | Approval of Phase 1; publisher details (or placeholders); hosting decision | Builds as static export; Lighthouse mobile checked; all CTAs use the exact affiliate link; no FAQ schema |
| 3: Main pages | Review, legit, how-it-works, price, benefits, complaints, FAQ, home | Fresh recheck of official price/refund/bonuses; verified facts file | Every claim sourced; facts dated; seller claims labelled; no thin pages |
| 4: SEO expansion | Only supporting pages justified by SERP re-check (e.g. manifestation explainers) and decision on story page | Search Console/Bing data if live; renewed SERP research | One intent per URL; no cannibalization |
| 5: Conversion optimization | CTA placement review, readability, mobile polish, event verification | Live or preview site | `affiliate_cta_click` seen in DebugView; mobile tests pass |
| 6: Final audit | SEO, content, compliance, technical, deployment verification | All above | Audit checklist from master prompt passed or disclosed |

---

## 12. Final Recommendations and Approval Checklist

**Build first:** design system + layout + trust pages (placeholders), then the review page.
**Retain:** legit, price, complaints, frequency-story (pending), all six trust pages, 404.
**Consolidate:** does-it-work + how-to-use → how it works; reviews → review; refund + bonuses → price; free-download → FAQ.
**Biggest SEO opportunities:** a named, transparent, accurate publisher among anonymous/thin results; resolving the price/refund conflicts competitors show; Bing's "reviews"/"scam" suggestions (answer "legit or scam" honestly).
**Biggest conversion risks:** anonymous publisher; unverified mailbox; outdated facts on current pages; testimonial/count conflicts in the seller's own pages; the seller's inflated claims making any associated site look promotional.

**Decisions needing your approval**
1. Hosting/DNS: Vercel (rebuild) vs staying on Hostinger. I have not verified DNS or ownership.
2. Publisher identity, author name and a working mailbox (placeholders until then).
3. Approve the consolidation map in section 8 and the FAQ-schema removal.
4. Story-fact-check page: keep, rename, or fold into the review (see open questions).
5. "Scam" wording: the affiliate page lists "Forbidden China Wealth Scam" as a negative tactic but allows "Legit or Scam"; confirm with the affiliate manager whether editorial pages containing "scam" in titles are acceptable, or avoid the word in titles/H1.
6. `docs/` placement: files in this folder would be published if the repo auto-deploys; decide whether docs stay in a private/non-deployed location.
