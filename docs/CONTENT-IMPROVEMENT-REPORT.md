# Content Improvement Report

**2026-11-18.** Before = the first Next.js build the same day (word counts from the built HTML). After = current. Scores and decisions: [ANTI-THIN-CONTENT-AUDIT.md](ANTI-THIN-CONTENT-AUDIT.md). Inventory: [CONTENT-INVENTORY.md](CONTENT-INVENTORY.md). Sources: [CONTENT-SOURCE-REGISTER.md](CONTENT-SOURCE-REGISTER.md).

## Research performed for this pass

| Research | Result used |
|---|---|
| Re-read the seller's text sales letter and affiliate page (full verbatim fetches) | Sales-letter structure; testimonial figures; FAQ answers; funnel structure; vendor name |
| Web search: binaural-beats systematic reviews | Garcia-Argibay 2019 meta-analysis (22 studies, g = 0.45); mixed 2023 result for attention/memory |
| Web search: manifestation psychology | Dixon, Hornsey and Hartley 2023 (N = 1,023); commentary pages treated as weak sources and not used |
| Web search on the processor's help site: refunds | ClickBank refund route, 60-day default, 24-hour seller window |
| FTC endorsement guidance | Testimonial typicality and disclosure placement |
| Competitor pages (earlier) | Anonymous, undisclosed, inconsistent: confirms the opportunity |
| Not available | People Also Ask, Bing result pages, keyword tools, a second language |

## Per-page report

Links: in-content internal links out / in (counted from the built HTML; every page also links to the others through the header menu and footer, so none is orphaned).

| Page | Before | Problems found | Improvements | After | Primary keyword | Intent | Links out / in | Assessment |
|---|---:|---|---|---:|---|---|---|---|
| Review | 1,148 | Mostly a summary of the seller's terms; no analysis of how the claims are presented; testimonial analysis lost in the earlier consolidation | Added: sales-letter structure table; testimonial analysis table with ordinary explanations; FTC typicality point; cost and add-on section; buyer decision checklist; second CTA | 1,939 | forbidden china wealth review | Commercial investigation | 9 / 9 | Strong, still below the 2,500 range for the reason given |
| Hub | 789 | Overlapped Home and review | Added purchase-to-decision timeline and a glossary; kept it descriptive, not evaluative | 986 | forbidden china wealth | Informational | 9 / 3 | Adequate; shortest relative to target |
| Legit | 674 | Generic checks, no explanation of what the refund covers | Added "what we checked" table, refund-reality section using the processor's documentation, "what would change our assessment" | 942 | is forbidden china wealth legit | Trust | 6 / 7 | Good |
| How it works | 641 | Mechanism described but no independent evidence | Added independent research table (binaural beats, manifestation) and an established / plausible / unsupported table | 929 | how does forbidden china wealth work | Informational | 6 / 6 | Good |
| Price | 657 | Refund section left the 365 vs 60 days question open | Added "where 365 days meets ClickBank's 60 days" with a claim-route table | 889 | forbidden china wealth price | Pre-purchase | 5 / 8 | Strong; facts must be rechecked at launch |
| Benefits | 447 | Very thin | Added a research section (Dixon 2023, Garcia-Argibay 2019) | 541 | forbidden china wealth benefits | Informational | 4 / 3 | Still thin; candidate to merge |
| Complaints | 514 | Generic checklist | Added "if something goes wrong" resolution table | 629 | forbidden china wealth complaints | Trust | 5 / 4 | Adequate; overlap risk with Legit |
| FAQ | 514 | 13 answers, none about the refund-window gap or research | Added 2 genuine questions: refund after 60 days; research behind the audio | 609 | forbidden china wealth faq | Q&A | 5 / 8 | Good |
| Story fact-check | 489 | Only five claims checked | Added table of further claims (Deng 1978, Mao-era "ban", signals routing, NDA, file name) with checkability | 650 | (none evidenced) | Fact check | 4 / 3 | Good, low priority |
| Home | 593 | Owner feedback: too thin. It described the site (what it is, how we keep it honest, who it is for) and gave a searcher no product facts or findings | Rebuilt: short answer, facts-at-a-glance table, six numbered findings, claim-vs-check table, common-question cards, method, reader paths | 1,091 | (brand / product research summary) | Navigational and informational | 14 / 16 | Much stronger; overlaps the hub at summary level, linked rather than duplicated |
| About, Contact | 161 / 102 | Placeholder text | Set to `noindex`; removed from the sitemap until real details are supplied | 161 / 102 | n/a | n/a | 4 / 0 and 2 / 2 | Blocked on the owner |

## Consolidations (earlier in the day, still in force)

Does-it-work and how-to-use into how-it-works; reviews into review; refund and bonuses into price; free-download into the FAQ. Redirects: `vercel.json`. See [URL-MIGRATION-PLAN.md](URL-MIGRATION-PLAN.md).

## Things deliberately not done

- No fictional case studies, personal experience or invented complaints.
- No keyword-variant or foreign-language pages.
- No filler to reach word-count targets.
- No page for other products found in competitor sitemaps.
- Multilingual content: none published (the funnel is English-only).

## Open content work

1. If the owner buys and tests the product, add a labelled first-hand section; that is the single largest gain available.
2. Re-verify price, bonuses, upsells, customer counts and the refund wording immediately before launch (dates in `lib/site.ts` and on pages).
3. Read the two research papers in full (only abstract-level summaries were used) and the ClickBank help articles in full.
4. After launch, use Search Console and Bing data to decide on Benefits, Complaints and the story page.
