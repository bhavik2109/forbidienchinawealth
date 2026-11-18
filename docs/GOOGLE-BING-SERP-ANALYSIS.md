# Google / Bing SERP Analysis

Checked: **2026-11-18**. Main report: [PHASE-1-RESEARCH-AND-SEO-STRATEGY.md](PHASE-1-RESEARCH-AND-SEO-STRATEGY.md).

## Method and limits (important)

- Result lists came from a **single US web-search tool**. It does not let me choose Google or Bing, and it does not show rank positions, People Also Ask, featured snippets, video or image packs. I therefore **cannot compare Google vs Bing result pages**. This is an unmet requirement and is reported as a gap.
- The order below is the order the tool returned, **not a verified ranking**.
- **Autocomplete** was fetched separately and directly from `suggestqueries.google.com` and `api.bing.com/osjson.aspx`, so those two columns *are* engine-specific.
- Next action to close the gap: manual incognito checks on Google and Bing in the target countries, or Search Console / Bing Webmaster Tools data after launch.

## Autocomplete (real, engine-specific)

| Query typed | Google suggestions | Bing suggestions |
|---|---|---|
| forbidden china wealth | forbidden china wealth review; forbidden china wealth audio; (two unrelated: "what is forbidden in china", "is feng shui banned in china") | forbidden china wealth reviews; forbidden china wealth scam |
| forbidden china wealth review | (itself only) | forbidden china wealth reviews; forbidden laws of wealth; forbidden money making books |
| forbidden china wealth scam | not fetched | forbidden china wealth scam; forbidden laws of wealth |
| is forbidden china wealth | none returned | forbidden china wealth scam; ...reviews; forbidden laws of wealth; the wealth of china; wealth inequality in china; wealth and poverty in china |
| forbidden china wealth price | none returned | not fetched |
| does forbidden china wealth | none returned | not fetched |
| wealth manifestation audio | money manifestation audio; can you manifest wealth; wealth manifestation numbers; affirmations to attract money and wealth; how do i manifest wealth | not fetched |

Observations: Bing surfaces "reviews" and "scam"; Google surfaces "review" and "audio". Bing also shows a name-collision ("forbidden laws of wealth", books about China's wealth). Absence of suggestions for price/is/does means **no autocomplete evidence of demand**, which is not the same as zero demand.

## Result lists observed (not verified ranks)

| Query | Appeared in results (domains) | Notes |
|---|---|---|
| forbidden china wealth review | help.fumotousa.com (forum post); filmfreeway.com (several "SCAM EXPOSED"/"PROS OR CONS" pages); contra.com (several); sites.google.com (China Wealth Script pages); newswire.com; plus unrelated books/reviews about China | The official site did not appear in this list |
| is forbidden china wealth legit | contra.com; filmfreeway.com; shop-delux.lovable.app; help.fumotousa.com; forbiddenchinawealth.pages.dev; sites.google.com; unrelated "is a Chinese company legit" pages | Official site absent |
| forbidden china wealth scam complaints | contra.com; filmfreeway.com; many unrelated fraud/scam pages (FBI IC3, FTC, behindmlm) | No FCW-specific regulator/complaint record observed |
| forbidden china wealth price where to buy | Unrelated books and collectibles (Forbidden City publications, bullion) | **No relevant result**: the query returned nothing about the product |
| forbidden china wealth leo brandt frequency audio | contra.com; filmfreeway.com; help.fumotousa.com; sites.google.com; unrelated Audible China-history audiobooks | |
| forbidden china wealth youtube free download | filmfreeway.com; contra.com; help.fumotousa.com; forbiddenchinawealth.pages.dev; unrelated Forbidden City/China documentaries | No official free copy or YouTube listing observed |
| wealth manifestation audio program review is it worth it | sites.google.com (Money Wave, Wealth Signal, Language of Abundance etc.); newswire.com; onrender.com ("Fluxactive Review"); experiment.com; lovable.app | A crowded category of near-identical templated review pages for similar products |

## Intent patterns

| Pattern | Evidence | Implication |
|---|---|---|
| Commercial investigation dominates | "review", "scam exposed", "pros or cons", "worth it" titles | Main review + legit page are the right money pages |
| Informational explainers scarce | Only the forum post resembles a "what is it/how it works" explainer | Opportunity for original explainer |
| Price/where-to-buy queries return no product results | See table | Possibly low demand or low supply: not verified |
| Name collisions | Bing "forbidden laws of wealth"; Google "forbidden in china" | Titles must carry "Forbidden China Wealth" plus "audio"/"program" qualifier |

## Content gaps

1. Conflicting prices/refunds across pages (e.g. $37 + 60 days vs official $39 + 365 days) with no explanation.
2. No page I could read distinguishes seller claims from verifiable facts or names the publisher.
3. No readable page covers the story's internal claims (Mao-era origin, cable, Alpha/Gamma/Theta) critically.
4. Nobody addresses the upsell funnel (bump, upsells, downsell) that the affiliate page describes.

## Risks seen

Several ranking-style pages live on user-generated hosts (contra.com, filmfreeway.com, sites.google.com). Four of those I tried to open returned 404/403, so some results may be unstable. Google's spam policies (scaled content abuse, site reputation abuse) apply to this style of content: do not imitate it.
