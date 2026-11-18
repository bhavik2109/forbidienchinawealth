# Product Verification Report

Verified: **2026-11-18**. Main report: [PHASE-1-RESEARCH-AND-SEO-STRATEGY.md](PHASE-1-RESEARCH-AND-SEO-STRATEGY.md).

## Access log

| Page | Result | How read |
|---|---|---|
| https://forbiddenchinawealth.com/tsl (plain URL, tracking parameters omitted) | HTTP 200, 59,351 chars | Read in two fetches, verbatim (second read corrected an earlier summary-derived error). Quotes limited by tool policy. |
| https://forbiddenchinawealth.com/vsl | HTTP 200 | HTML sales copy read. **Video not watched; no transcript available.** Spoken content unknown. |
| https://forbiddenchinawealth.com/affiliates | HTTP 200 | Full page read. Contact emails are obfuscated and omitted. |
| https://forbiddenchinawealth.com/ (root) | **Not fetched** | Not verified whether it equals the TSL/VSL. |
| https://forbiddenchinawealth.com/feds (upsell page) | **Not fetched** | Upsell content unverified. |
| forbchina.pay.clickbank.net checkout | **Not opened** | No checkout walk-through; upsell/bump flow unverified. |

The TSL/VSL URLs given by the owner contain tracking parameters (`tid`, `hopId`, `extclid`); I fetched the plain paths to avoid registering test traffic.

## Findings

| Topic | Finding | Source | Status |
|---|---|---|---|
| Product name | "The Forbidden China Wealth" | /affiliates, /tsl | Verified |
| Vendor | "Golden Publishing" (affiliates header/footer). TSL/VSL footers: "© 2026 Forbidden China Wealth". No address, support email, terms or privacy links on the TSL | /affiliates, /tsl | Verified as displayed |
| Network | ClickBank; checkout `forbchina.pay.clickbank.net` | /affiliates, /tsl | Verified as displayed |
| Format | Digital audio track, "delivered straight to your inbox"; "100% digital" | /tsl | Seller claim |
| Ritual | Once a day, 5 minutes, headphones/earbuds, 30 days straight | /tsl | Seller claim |
| Audio contents | FAQ says it layers "Alpha, Gamma, and Theta" frequencies, branded "Hyper-Attraction Frequency"; no evidence cited | /tsl | Seller claim, unverified |
| Price | "$39" "Today Just For"; label "Regular Price: $197 $97" (strikethrough formatting not captured in text; visible struck-through in owner's screenshots); body text "$49" then "$39... another $10 off"; "save another $9" shipping | /tsl, /vsl | Verified as displayed; internally inconsistent |
| Upsell popup | "Want to try... for just $29 today?" linking to /feds | /tsl | Seen; not followed |
| Refund | 365-day, "100% Money-Back"; "send a quick email"; "every penny back". Condition: "don't feel a difference... smallest financial breakthrough". No email address or process stated | /tsl, /vsl | Seller claim |
| Bonuses | 1. The Wealth Myths You Were Taught (normally $39). 2. The Wealth Blueprint You Were Never Given ($69). 3. 3-Day Early Wealth Gameplan ($49). Sum $157 vs "$399.50 Bonuses". Delivery format not stated (image alt text says "Bonus Book") | /tsl | Verified as displayed; conflict |
| Upsell structure | Front end $39 (+$29 downsell); $9 order bump (41% commission); Upsell #1 $69 (43%, + downsell); "Front End + Bump + 3 Upsells + Downsells"; "6-offer ecosystem" | /affiliates | Seller statement, funnel not walked |
| Recurring billing | None mentioned; "it's yours forever" | /tsl | Not verified at checkout |
| Social proof | TSL: "4.9 Excellent", "36,977+ Verified Customers", 70 countries. VSL: "Based On 3,977 Reviews!" | /tsl, /vsl | **Conflict**; unverified |
| Press | Image banner "As Seen On" (USA Today, Oprah Winfrey Show, NBC, Entrepreneur, Bloomberg Businessweek, LA Times), alt text only | /tsl | Unverified; do not repeat |
| Testimonials | 10 text testimonials "Verified Purchase" (first name + initial + location) with amounts such as $2,100/month, $48,000, $36,000, $8,742, ~$310,000; further image-only testimonials; story anecdotes (Ethan $4,850 etc.); lottery/bingo anecdotes (Jessica $750, Danielle $480) | /tsl, /vsl | Unverifiable |
| Photos note | TSL fine print: some photos from "early beta-tester batch, when we briefly shipped a physical copy" | /tsl (owner screenshot + fetch) | Verified as displayed |
| Narrator | "Leo Brandt" (TSL); not named on VSL page text | /tsl, /vsl | Seller narrative |
| Story | 10 years in Beijing as telecom engineer; "Mr. Xing" (alias); offshore platform, South China Sea; NDA; audio file beginning with 紫禁财富; claims origin "late 1950s" under Mao and tie to China's rise; "500+ signals", etc. | /tsl | Seller narrative, unverified |
| Claims about results | "money, opportunities, and breakthroughs"; $25,000 windfall within weeks; "begins working from the very first session"; "science-backed"; "researchers" (unnamed) | /tsl | Seller claims; unsupported |
| Income disclaimer | None found on TSL (per fetch) or VSL | /tsl, /vsl | Verified absent in fetched text |
| Urgency | "may not stay up for long"; "Access gets restricted"; VSL exit popup with countdown-style text | /tsl, /vsl | Seller tactics |
| Customer support | Only "send us an email" with no address on TSL | /tsl | Not verified |

## Affiliate program (affiliate-facing: do **not** publish these figures on the site)

| Item | Finding | Status |
|---|---|---|
| Commission | "75% commissions" across ecosystem; "instant 5% bump to 80% if you apply"; 90% at 50 front-end sales | Seller statement, current date unknown |
| Stats | Avg EPC $1.20; AOV $96; ClickBank screenshot alt "2.06% hop conversion rate, $96.65 AOV, $1.24 affiliate EPC" (Nov 2 2025-Oct 31 2026); refund rate "only 6.2%"; 60% female buyers | Seller statement |
| Cookie duration | **Not stated** | Not verified. No reliable data. |
| Traffic rules | "DO NOT send paid traffic directly to our sales pages" (use a bridge page); no traffic directly to order forms or downsell offers; do not associate your Privacy Policy/ToS/Disclaimer/Contact with theirs; violations = ban + ClickBank Abuse Team | Verified as displayed |
| Negative tactics | "DO NOT use negative promotional tactics. E.g. Forbidden China Wealth Scam. However, 'Forbidden China Wealth Legit or Scam' is alright." (appears under the Metaverse platforms heading) | Verified; scope ambiguous |
| Search keywords | Under "Google / Bing Rules & Regulations", only a keyword idea list (Self Help, Manifestation, Abundance, Law of Attraction, Wealth, The Secret, Meditation). No rules on brand-term SEO or trademark bidding | Verified; absent rules = unknown, not "allowed" |
| Disclosures/claims rules | None listed | Verified absent |

## Do not confuse with

Verified as displayed: not an investment, trading, crypto or advisory product; marketed around a manifestation audio. (The seller's own "wealth" language is a marketing claim, not evidence of financial capability.)
