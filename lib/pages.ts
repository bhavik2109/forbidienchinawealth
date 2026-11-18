import { VERIFIED_ON } from "./site";

export type Faq = { q: string; a: string };
export type PageData = {
  slug: string; // "" = home
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lede: string;
  crumb: string;
  kind: "content" | "legal";
  noindex?: boolean; // keep out of search until placeholder text is replaced
  body: string; // trusted static HTML; <!--CTA--> marks a call-to-action box
  faqs?: Faq[];
  related?: string[];
};

const NOTE = `<aside class="note"><p><strong>How we researched this.</strong> We read the seller's public sales pages and affiliate page on ${VERIFIED_ON}. We have not bought or listened to the audio, so we do not describe how it sounds or what it did for us. Statements marked "the seller says" come from the seller and are not independently verified.</p></aside>`;

const CLAIMS = `<aside class="note"><p><strong>No income promise.</strong> Forbidden China Wealth is marketed as a manifestation and self-improvement audio program. It is not a financial investment product or a substitute for professional financial advice. No audio program can guarantee income, wealth, business success or financial returns.</p></aside>`;

export const pages: PageData[] = [
  /* ------------------------------------------------------------ HOME */
  {
    slug: "",
    title: "Forbidden China Wealth Explained: Independent Research & Reviews",
    description:
      "Independent research on Forbidden China Wealth, a 5-minute audio ritual sold as a wealth program. Verified facts, seller claims, price, refund terms and limits.",
    h1: "Independent Research on Forbidden China Wealth",
    eyebrow: "Independent affiliate publication",
    lede: "Forbidden China Wealth is a short audio program marketed around manifestation and abundance. We read the seller's own pages, separate what can be checked from what is only claimed, and explain what to look at before you decide.",
    crumb: "Home",
    kind: "content",
    related: [
      "forbidden-china-wealth",
      "forbidden-china-wealth-review",
      "is-forbidden-china-wealth-legit",
      "how-does-forbidden-china-wealth-work",
      "forbidden-china-wealth-price",
      "forbidden-china-wealth-faq",
    ],
    body: `
<h2>The short answer</h2>
<p>Forbidden China Wealth is a digital audio track of about five minutes, sold with three bonus guides, that the seller says helps you attract money and opportunities. As far as the seller's own pages show, it is a real, refundable product sold through ClickBank at a listed price of $39. The claims about money are a different matter: nothing we could check supports them, and the story behind the product cannot be verified. It is not an investment, trading or cryptocurrency product.</p>
${NOTE}
<h2>The facts at a glance</h2>
<table>
<thead><tr><th>Question</th><th>What we found</th><th>Status</th></tr></thead>
<tbody>
<tr><td>What do you get?</td><td>One audio track (about 5 minutes, played daily for 30 days) and three bonus guides, delivered by email</td><td>Seller claim</td></tr>
<tr><td>What does it cost?</td><td>$39 listed on 18 November 2026; extra offers (a $9 bump, a $69 upsell, a $29 downsell) are described on the seller's affiliate page</td><td>Shown on the seller's pages</td></tr>
<tr><td>Can you get your money back?</td><td>The seller promises 365 days by email; ClickBank's own refund tool usually covers 60 days</td><td>Seller claim; see the refund route</td></tr>
<tr><td>Does it work?</td><td>No independent evidence that any audio produces money or opportunities</td><td>Unsupported</td></tr>
<tr><td>Who is behind it?</td><td>The sales pages show a copyright line; the affiliate page names "Golden Publishing"</td><td>Thin</td></tr>
<tr><td>Did we test it?</td><td>No. We read the seller's pages and independent research</td><td>Stated openly</td></tr>
</tbody>
</table>
<h2>What we found</h2>
<ol>
<li><strong>The reference prices do not agree.</strong> The offer box shows $197 and $97 struck through, the text says $49, and a pop-up offers $29. Only the $39 at checkout matters. See <a href="/forbidden-china-wealth-price">price and bonuses</a>.</li>
<li><strong>The bonus value does not add up.</strong> The three bonuses are listed at $39, $69 and $49 (a total of $157), under a banner reading "$399.50".</li>
<li><strong>The refund has two routes.</strong> The seller promises 365 days. ClickBank's help pages say most products have a 60-day self-service period, after which you email the seller. Deciding at day 30 keeps you in the easier window. See <a href="/forbidden-china-wealth-price#refund">the refund section</a>.</li>
<li><strong>The social proof conflicts.</strong> The text letter says "36,977+ verified customers"; the video page says "Based On 3,977 Reviews". Testimonials are first names with round figures, and some photos come from an earlier "beta-tester batch".</li>
<li><strong>The mechanism is unmeasured.</strong> The letter says the audio layers alpha, gamma and theta frequencies but gives no measurement. Independent research on brainwave-style audio shows small-to-medium effects on anxiety and mixed results for memory and attention, and nothing about income. See <a href="/how-does-forbidden-china-wealth-work">how it works</a>.</li>
<li><strong>The origin story cannot be checked.</strong> A narrator, an alias for a tycoon and an offshore cable: none has a verifiable source. See <a href="/forbidden-china-wealth-frequency-explained">the story fact-check</a>.</li>
</ol>
<!--CTA-->
<h2>Seller claim, or something we could check?</h2>
<table>
<thead><tr><th>Statement</th><th>Could we check it?</th></tr></thead>
<tbody>
<tr><td>"Money appears within days"</td><td>No evidence offered; no earnings disclaimer on the pages we read</td></tr>
<tr><td>"Science-backed frequency"</td><td>No study or researcher is named</td></tr>
<tr><td>"The same frequency behind China's economic rise"</td><td>Conflicts with mainstream explanations of China's growth</td></tr>
<tr><td>"365-day guarantee"</td><td>Stated by the seller; no email address or process on the sales pages</td></tr>
<tr><td>"$39 today"</td><td>Shown on the page; confirm at checkout</td></tr>
<tr><td>"3 bonuses"</td><td>Three titles are listed; their file format is not stated</td></tr>
</tbody>
</table>
<h2>Questions people ask first</h2>
<div class="cards">
  <a class="card" href="/is-forbidden-china-wealth-legit"><h3>Is it a scam?</h3><p>We found no evidence of non-delivery or refused refunds, and no support for the money claims. Read the two-question breakdown.</p></a>
  <a class="card" href="/forbidden-china-wealth-faq"><h3>Is it an investment?</h3><p>No. It is a manifestation-style audio, not financial advice or an investment product.</p></a>
  <a class="card" href="/forbidden-china-wealth-price"><h3>What will I really pay?</h3><p>$39 listed, plus any add-ons you accept. Costs, bonuses and the refund route are set out with dates.</p></a>
  <a class="card" href="/forbidden-china-wealth-complaints"><h3>What could go wrong?</h3><p>A buyer-concerns guide and what to do if a refund is refused or a charge is unexpected.</p></a>
  <a class="card" href="/forbidden-china-wealth-review"><h3>Is it worth trying?</h3><p>Our full review: how the pitch is built, what the testimonials say, and a buyer checklist.</p></a>
  <a class="card" href="/forbidden-china-wealth-benefits"><h3>What might it do for me?</h3><p>Realistic, personal benefits of a short daily routine versus the claims about money.</p></a>
</div>
<h2>How we researched this</h2>
<p>We read the seller's text sales letter, video sales page and affiliate page on ${VERIFIED_ON}, checked search results and autocomplete, looked at the few independent pages about the product, and read the processor's refund documentation and published research on brainwave-style audio and manifestation beliefs. Every seller-side fact carries a check date because prices and terms change. Our method is in the <a href="/editorial-policy">editorial policy</a>, and every source is listed in the page evidence.</p>
<p>This is an independent affiliate publication. If you buy through our links we may earn a commission at no extra cost to you, which is a reason to read our work critically. We are not the creator or owner of Forbidden China Wealth, and we are open about not having bought or heard it.</p>
${CLAIMS}
<h2>Who should read what</h2>
<ul>
<li><strong>Just curious what it is:</strong> start with the <a href="/forbidden-china-wealth">product overview</a>.</li>
<li><strong>Deciding whether to buy:</strong> read the <a href="/forbidden-china-wealth-review">review</a> and the <a href="/forbidden-china-wealth-price">price and refund page</a>.</li>
<li><strong>Worried about trust:</strong> <a href="/is-forbidden-china-wealth-legit">is it legit</a> and <a href="/forbidden-china-wealth-complaints">what to check</a>.</li>
<li><strong>Skeptical of the science:</strong> <a href="/how-does-forbidden-china-wealth-work">how it works</a> and the <a href="/forbidden-china-wealth-frequency-explained">story fact-check</a>.</li>
</ul>
`,
  },

  /* ------------------------------------------------------------ PRODUCT HUB */
  {
    slug: "forbidden-china-wealth",
    title: "Forbidden China Wealth: Program Overview, Audio Ritual, Price & Review",
    description:
      "What Forbidden China Wealth is, what buyers receive, how the 5-minute audio ritual is marketed, listed price and refund terms, and what remains unproven.",
    h1: "Forbidden China Wealth: What You Need to Know",
    eyebrow: "Product overview",
    lede: "A plain overview of Forbidden China Wealth: what it is, what you receive, how the seller says it works, what it costs, and where the evidence stops.",
    crumb: "Forbidden China Wealth",
    kind: "content",
    related: [
      "forbidden-china-wealth-review",
      "is-forbidden-china-wealth-legit",
      "how-does-forbidden-china-wealth-work",
      "forbidden-china-wealth-price",
      "forbidden-china-wealth-benefits",
      "forbidden-china-wealth-complaints",
      "forbidden-china-wealth-faq",
    ],
    body: `
<h2>The short answer</h2>
<p>Forbidden China Wealth is a digital audio product sold through the seller's own website, with payment processed by ClickBank. You play a track of about five minutes, once a day, for 30 days. The seller says it helps you attract money, opportunities and financial breakthroughs. We found no independent evidence for those outcomes. It is a manifestation and self-improvement audio, not an investment, trading or cryptocurrency product.</p>
${NOTE}
<h2>At a glance</h2>
<table>
<tr><th scope="row">Product</th><td>The Forbidden China Wealth (audio track plus three bonus guides)</td></tr>
<tr><th scope="row">Category</th><td>Manifestation and self-improvement audio</td></tr>
<tr><th scope="row">Format</th><td>Digital. The seller says it is delivered by email with no shipping.</td></tr>
<tr><th scope="row">Daily routine</th><td>Seller says: about 5 minutes a day for 30 days, with headphones</td></tr>
<tr><th scope="row">Listed price</th><td>$39 on the seller's page when we checked (${VERIFIED_ON}). Confirm at checkout.</td></tr>
<tr><th scope="row">Refund</th><td>Seller says: 365-day money-back guarantee, requested by email</td></tr>
<tr><th scope="row">Payment</th><td>ClickBank checkout (seller's page)</td></tr>
<tr><th scope="row">Independent proof of results</th><td>None found</td></tr>
</table>
<h2>What buyers receive</h2>
<p>According to the seller's sales letter, the purchase includes the main audio track and three bonus guides: <em>The Wealth Myths You Were Taught</em>, <em>The Wealth Blueprint You Were Never Given</em> and <em>3-Day Early Wealth Gameplan</em>. The page does not say what file format the bonuses come in. See our <a href="/forbidden-china-wealth-price">price page</a> for how the bonus values are presented.</p>
<h2>How the seller says it works</h2>
<p>The sales letter calls the track a "Hyper-Attraction Frequency" and says it layers alpha, gamma and theta frequencies. It also tells a story in which a narrator named Leo Brandt, working for an unnamed tycoon called Mr. Xing, finds a recording connected to China's economic rise. The seller claims results can begin from the first listen. None of this is supported by a named study or a verifiable source. We explain what is known and unknown in <a href="/how-does-forbidden-china-wealth-work">how it works</a> and <a href="/forbidden-china-wealth-frequency-explained">the story fact-check</a>.</p>
<!--CTA-->
<h2>What happens from purchase to decision</h2>
<ol>
<li><strong>Checkout.</strong> You are sent to a ClickBank-hosted order page. Read every offer screen; extra offers may be added to the $39 item.</li>
<li><strong>Delivery.</strong> The seller says the audio and bonuses arrive by email. We have not bought it, so we cannot describe the delivery email or the file type.</li>
<li><strong>The routine.</strong> One listen a day for about five minutes, with headphones, for 30 days.</li>
<li><strong>Your checkpoint.</strong> Around day 30, compare your notes with your starting point (see <a href="/how-does-forbidden-china-wealth-work">how to test it fairly</a>).</li>
<li><strong>Keep or refund.</strong> If nothing clear changed, request a refund while you are still in the easier window (see <a href="/forbidden-china-wealth-price#refund">refund details</a>).</li>
</ol>
<h2>Terms you will meet</h2>
<table>
<thead><tr><th>Term</th><th>Meaning here</th></tr></thead>
<tbody>
<tr><td>"Frequency"</td><td>The seller's word for the audio's effect. It gives no hertz value or measurement</td></tr>
<tr><td>Manifestation</td><td>The belief that focused thought or ritual brings desired outcomes. Research on the belief is covered in <a href="/forbidden-china-wealth-benefits">benefits</a></td></tr>
<tr><td>ClickBank</td><td>The marketplace that processes the payment and refund requests</td></tr>
<tr><td>Order bump / upsell / downsell</td><td>Extra offers shown during or after checkout. The seller's affiliate page says this product has them</td></tr>
<tr><td>Affiliate link</td><td>The tracked link on this site that may earn us a commission</td></tr>
</tbody>
</table>
<h2>What is not verified</h2>
<ul>
<li>That any audio produces money, opportunities or "financial breakthroughs".</li>
<li>That the track layers specific brainwave frequencies, or that this would matter for finances.</li>
<li>The narrator's identity and the origin story.</li>
<li>The customer figures. The text sales letter says "36,977+ verified customers" while the video sales page says "Based On 3,977 Reviews".</li>
<li>The "$399.50" bonus value. The three bonuses are individually listed at $39, $69 and $49, which total $157.</li>
</ul>
<h2>Who might be interested</h2>
<p>People who enjoy short daily audio routines and want to try a manifestation-style program, and who are comfortable relying on the refund promise if it does not suit them. Read <a href="/forbidden-china-wealth-benefits">what a routine like this can realistically offer</a>.</p>
<h2>Who should skip it</h2>
<p>Anyone looking for guaranteed income, anyone who would be tempted to skip bills or take on debt because they expect money to arrive, and anyone who wants evidence-backed financial guidance. Speak to a qualified professional about money decisions.</p>
${CLAIMS}
<h2>Keep reading</h2>
<ul>
<li><a href="/forbidden-china-wealth-review">Our full review</a> with the verified-versus-claimed table.</li>
<li><a href="/is-forbidden-china-wealth-legit">Is it legit?</a></li>
<li><a href="/forbidden-china-wealth-complaints">What to check before buying</a></li>
<li><a href="/forbidden-china-wealth-faq">Frequently asked questions</a></li>
</ul>
`,
    faqs: [
      { q: "Is Forbidden China Wealth an investment?", a: "No. It is marketed as a manifestation and self-improvement audio. It does not provide investment, trading or financial advice." },
      { q: "Does it involve cryptocurrency?", a: "Not according to the seller's sales pages we read. It is an audio track with bonus guides." },
    ],
  },

  /* ------------------------------------------------------------ REVIEW */
  {
    slug: "forbidden-china-wealth-review",
    title: "Forbidden China Wealth Review: Facts, Claims, Concerns & Verdict",
    description:
      "Independent Forbidden China Wealth review: what is sold, price and refund as listed, verified facts versus seller claims, concerns, who it suits, and our assessment.",
    h1: "Forbidden China Wealth Review: What Is Verified and What Is Only Claimed",
    eyebrow: "Independent review",
    lede: "An evidence-first review of Forbidden China Wealth. We separate what the seller shows from what is only asserted, and say what we could not check.",
    crumb: "Review",
    kind: "content",
    related: [
      "forbidden-china-wealth",
      "is-forbidden-china-wealth-legit",
      "how-does-forbidden-china-wealth-work",
      "forbidden-china-wealth-price",
      "forbidden-china-wealth-complaints",
      "forbidden-china-wealth-faq",
    ],
    body: `
<h2>Summary</h2>
<p>Forbidden China Wealth is a five-minute daily audio sold with three bonus guides at a listed price of $39 and a 365-day refund promise. The terms are clear and the refund window is long. The promises about money are not supported by anything we could check, and the sales material relies on an unverifiable origin story and testimonials. We think it is best understood as an unproven manifestation audio that you can try with a refund safety net, not as a way to earn or invest.</p>
${NOTE}
<h2>Quick overview</h2>
<table>
<tr><th scope="row">Product</th><td>Forbidden China Wealth</td></tr>
<tr><th scope="row">Category</th><td>Manifestation and self-improvement audio</td></tr>
<tr><th scope="row">Format</th><td>Digital audio, delivered by email (seller says)</td></tr>
<tr><th scope="row">Daily routine</th><td>About 5 minutes, headphones, 30 days (seller says)</td></tr>
<tr><th scope="row">Price</th><td>$39 listed on ${VERIFIED_ON}. Verify the current price.</td></tr>
<tr><th scope="row">Refund</th><td>365 days by email (seller says). Verify the official terms.</td></tr>
<tr><th scope="row">Rating</th><td>We do not rate it. We have not tested it and will not invent a score.</td></tr>
</table>
<h2>What exactly is being sold?</h2>
<p>You are buying access to one audio recording and three guides. The sales letter says the audio layers alpha, gamma and theta frequencies and calls the result a "Hyper-Attraction Frequency". The seller's affiliate page also describes extra offers after the first purchase: an order bump, further upsells and a downsell. The text sales letter itself shows a pop-up offering a different deal at $29. Expect to be offered more than the $39 item at checkout, and decline anything you do not want.</p>
<h2>The story behind the product</h2>
<p>The text sales letter is narrated by "Leo Brandt", who says he worked in Beijing as a telecommunications engineer and later took a job for a wealthy Chinese figure he calls Mr. Xing, which involved a cable on an offshore platform. He says he later found an audio file that is a recording of the cable's frequency. We cannot verify any of this, and the page offers no document, recording or independent source. We treat it as marketing narrative, not history. More in <a href="/forbidden-china-wealth-frequency-explained">the story fact-check</a>.</p>
<!--CTA-->
<h2>Verified facts versus claims</h2>
<table>
<thead><tr><th>Item</th><th>What we found</th><th>Status</th></tr></thead>
<tbody>
<tr><td>Price shown</td><td>$39 "today"; also shows $197 and $97 as "regular" prices and text that mentions $49</td><td>Shown on page; inconsistent</td></tr>
<tr><td>Refund</td><td>365-day guarantee by email; no email address or process stated on the pages we read</td><td>Seller claim</td></tr>
<tr><td>Bonuses</td><td>Three guides listed at $39, $69, $49 (total $157) under a "$399.50 bonuses" banner</td><td>Conflict on the page</td></tr>
<tr><td>Customer numbers</td><td>"36,977+ verified customers" (text letter) versus "Based On 3,977 Reviews" (video page)</td><td>Conflict; unverified</td></tr>
<tr><td>Testimonials</td><td>First names and round figures; some photos from a "beta-tester batch"</td><td>Unverifiable</td></tr>
<tr><td>Mechanism</td><td>Layered alpha, gamma, theta "Hyper-Attraction Frequency"</td><td>Unsupported claim</td></tr>
<tr><td>Results</td><td>Money and opportunities "appearing", sometimes from the first listen</td><td>Unsupported claim</td></tr>
<tr><td>Payment</td><td>ClickBank checkout</td><td>Shown on page</td></tr>
</tbody>
</table>
<h2>How the sales letter is built</h2>
<p>Understanding how the pitch is constructed helps you separate what you are being told from what you are being shown. The text sales letter follows a familiar direct-response sequence. Each stage does a job, and each has something you can check.</p>
<table>
<thead><tr><th>Stage</th><th>What the letter does</th><th>What you can check</th></tr></thead>
<tbody>
<tr><td>Hook</td><td>Opens with luxury-store shoppers and a "forbidden secret" that makes "money stop running from you"</td><td>Nothing in the hook is sourced; it is framing, not evidence</td></tr>
<tr><td>Origin story</td><td>A narrator, Leo Brandt, a Beijing telecom career, an unnamed tycoon "Mr. Xing", an offshore cable and a recording</td><td>No document, photo with a verifiable source, company or date. The tycoon is an alias</td></tr>
<tr><td>Mechanism</td><td>Says the audio layers alpha, gamma and theta frequencies and calls it a "Hyper-Attraction Frequency"</td><td>No measurement, no study, no sample. See <a href="/how-does-forbidden-china-wealth-work">how it works</a></td></tr>
<tr><td>Social proof</td><td>"4.9", "36,977+ verified customers", press logos, named testimonials</td><td>The video page says "3,977 Reviews". Press logos are an image with no links</td></tr>
<tr><td>Offer</td><td>$197 and $97 shown struck through, then $39; three bonuses at "$399.50"</td><td>The bonuses' own prices total $157. See <a href="/forbidden-china-wealth-price">price</a></td></tr>
<tr><td>Guarantee</td><td>365 days; refund if you do not feel "even the smallest financial breakthrough"</td><td>No email address or process on the pages we read. See <a href="/forbidden-china-wealth-price#refund">refund</a></td></tr>
<tr><td>Urgency and fear</td><td>"This page may not be here tomorrow"; a "scarcity frequency" that your children inherit</td><td>The product is sold openly and through affiliates. The inheritance claim has no support</td></tr>
<tr><td>Close</td><td>"Option 1: ignore everything" versus "Option 2: say maybe", recommended</td><td>A framing device: the real options include "not now" and "not at all"</td></tr>
</tbody>
</table>
<p>None of these techniques is unusual in this category, and none proves the product is bad. They do mean the letter is better treated as an advertisement than as documentation.</p>
<h2>What the testimonials contain</h2>
<p>The letter and the video page show many testimonials. We cannot verify any of them, but we can read what they claim. Almost every one describes an ordinary event that has other likely explanations.</p>
<table>
<thead><tr><th>Testimonial (as shown)</th><th>Claim</th><th>Ordinary explanations to consider</th></tr></thead>
<tbody>
<tr><td>Ethan</td><td>A silent client approved a $4,850 project</td><td>Clients return after delays all the time</td></tr>
<tr><td>Lily</td><td>$1,276 payroll correction after an internal review</td><td>An administrative error being fixed</td></tr>
<tr><td>Jenna</td><td>$2,340 state assistance she had overlooked</td><td>An eligibility result, not new money</td></tr>
<tr><td>Carlos</td><td>$312 in tips in one week</td><td>Tips vary week to week</td></tr>
<tr><td>Victor</td><td>$2,185 advance from a former client</td><td>A paused contract restarting</td></tr>
<tr><td>Ten carousel entries (first name, initial, location)</td><td>A $2,100 monthly raise, a $48,000 contract, a $36,000 commission, an $8,742 insurance refund, about $310,000 in projected revenue, sales rising from $400 to $6,200 a week</td><td>Unverifiable; no dates, employers or proof; some figures are "projected"</td></tr>
</tbody>
</table>
<p>Two further points matter. First, the fine print says some photos come from an "early beta-tester batch" when a physical copy was briefly shipped, while the product is now digital. Second, regulators expect that when a testimonial implies a typical result, the seller can substantiate that result; a line such as "individual results may vary" does not change that. The letter we reviewed shows no disclaimer of any kind. See the FTC's <a href="https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" rel="nofollow noopener" target="_blank">endorsement guidance</a>.</p>
<!--CTA-->
<h2>Cost and what else you may be offered</h2>
<p>The listed price is $39. The seller's public affiliate page describes the funnel as a front-end offer, a $29 downsell, a $9 order bump, an upsell at $69 with its own downsell, and two further upsells whose prices are not shown on any page we read. The text letter also shows a pop-up offering the product at $29. So the total you pay depends on what you accept on later screens. Decline anything you did not come to buy, and check the receipt before you leave the checkout.</p>
<h2>Buyer decision checklist</h2>
<p>If you are still considering it, these questions are more useful than any verdict of ours.</p>
<ol>
<li>Could I lose $39 (plus any add-ons) without it affecting my bills? If not, do not buy.</li>
<li>Am I prepared to treat 30 days of listening as an experiment, with a written starting point?</li>
<li>Have I saved the receipt, the guarantee text and the date?</li>
<li>Do I know how to claim a refund through the processor in the first 60 days? (See <a href="/forbidden-china-wealth-price#refund">the refund section</a>.)</li>
<li>Will I decline every upsell I did not plan to buy?</li>
<li>Would I be tempted to change a financial decision because I expect money to appear? If yes, do not buy.</li>
</ol>
<h2>Potential benefits</h2>
<p>A short daily routine can help some people feel calmer or more organised, and that can lead to more deliberate financial habits. Those are subjective effects of the routine, not proof that the audio creates money. Details in <a href="/forbidden-china-wealth-benefits">benefits</a>.</p>
<h2>Concerns and limits</h2>
<ul>
<li><strong>Unsupported financial promises.</strong> The sales letter speaks of money "appearing" and "ending money worries for good", with no evidence and no earnings disclaimer that we could find.</li>
<li><strong>Fear and pressure copy.</strong> The page suggests a "scarcity frequency" may be passed to your children and that access "gets restricted".</li>
<li><strong>Unverifiable people.</strong> An unnamed tycoon, a narrator we cannot check, first-name testimonials.</li>
<li><strong>Inconsistent numbers.</strong> Prices, bonus values and customer counts do not line up.</li>
<li><strong>Thin seller identity.</strong> The sales pages we read show only a copyright line. The seller's affiliate page names "Golden Publishing".</li>
<li><strong>Refund mechanics.</strong> The page says to "send a quick email" but does not give an address. Check your receipt.</li>
</ul>
<h2>What is independently verified?</h2>
<p>Very little. We can verify what the seller's page displays on a given date: the price, the bonus titles and the refund wording. We cannot verify any outcome claim, the origin story or the customer numbers. We did not find regulator warnings or complaint records specific to this product when we searched, which is not the same as a clean record.</p>
<h2>Who may be interested</h2>
<p>People curious about a short daily manifestation-style audio who understand it is unproven and will use the refund if it does not suit them.</p>
<h2>Who should not purchase</h2>
<p>Anyone seeking guaranteed income or investment guidance, and anyone who might change spending, debt or work decisions because they expect money to arrive.</p>
<h2>Final assessment</h2>
<p>The offer is easy to understand and the refund promise is generous on paper. The marketing claims are much larger than the evidence. If you try it, treat the 30-day routine as an experiment: note your starting point, log what happens, and ask for a refund if nothing clear changes. See <a href="/how-does-forbidden-china-wealth-work">how to test it fairly</a> and <a href="/forbidden-china-wealth-price">the refund details to check</a>.</p>
<!--CTA-->
${CLAIMS}
`,
    faqs: [
      { q: "Is this review based on using the product?", a: "No. We read the seller's public pages and describe only what they show and claim. We have not purchased or heard the audio." },
      { q: "Do you give it a rating?", a: "No. We do not have testing data and will not invent a score." },
    ],
  },

  /* ------------------------------------------------------------ LEGIT */
  {
    slug: "is-forbidden-china-wealth-legit",
    title: "Is Forbidden China Wealth Legit? Sale, Refund & Claims Checked",
    description:
      "Is Forbidden China Wealth legit? We separate whether it is a real, refundable digital product from whether its wealth claims are supported, and list what to verify.",
    h1: "Is Forbidden China Wealth Legit?",
    eyebrow: "Trust and legitimacy",
    lede: "Two questions get mixed together: is the product really sold and refundable, and are its claims about money true? They have different answers.",
    crumb: "Is it legit?",
    kind: "content",
    related: [
      "forbidden-china-wealth-review",
      "forbidden-china-wealth-complaints",
      "forbidden-china-wealth-price",
      "forbidden-china-wealth-faq",
    ],
    body: `
<h2>Short answer</h2>
<p>As far as the seller's pages show, it is a real digital product sold through ClickBank with a stated refund promise. That is not the same as the money claims being true, and we found nothing that supports those. A sales page existing does not make it trustworthy, and a lack of independent support does not by itself prove fraud.</p>
${NOTE}
<h2>Question 1: is it a real, refundable product?</h2>
<table>
<thead><tr><th>Check</th><th>What we saw</th></tr></thead>
<tbody>
<tr><td>Payment processor</td><td>The seller's page says checkout runs through ClickBank. The order links point to a ClickBank-hosted domain.</td></tr>
<tr><td>Product delivery</td><td>Seller says the audio is emailed after purchase. We did not buy it, so delivery is unverified.</td></tr>
<tr><td>Refund promise</td><td>365 days, by email. No address or process on the pages we read.</td></tr>
<tr><td>Recurring billing</td><td>None mentioned for the $39 purchase. Additional offers appear after purchase; read each before accepting.</td></tr>
<tr><td>Seller identity</td><td>Sales pages show only a copyright line. The affiliate page names "Golden Publishing".</td></tr>
</tbody>
</table>
<h2>Question 2: are the wealth claims supported?</h2>
<p>The seller says listening can bring money and opportunities, citing a "science-backed" frequency and a secret origin story. No study, measurement or independent source is named, and no earnings disclaimer was visible on the pages we read. Manifestation practices are popular, but we found no good evidence that a sound produces income. See <a href="/how-does-forbidden-china-wealth-work">how it works</a>.</p>
<!--CTA-->
<h2>What we checked, and what we found</h2>
<table>
<thead><tr><th>Check</th><th>Result</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Does the seller's site exist and serve the sales pages?</td><td>Yes. The text and video pages loaded on 18 November 2026</td><td>The seller's /tsl and /vsl pages</td></tr>
<tr><td>Is there a payment processor?</td><td>Order links go to a ClickBank-hosted checkout</td><td>Seller pages</td></tr>
<tr><td>Is a seller named?</td><td>Only on the affiliate page ("Golden Publishing"); the sales pages show a copyright line</td><td>Seller's affiliate page</td></tr>
<tr><td>Are there regulator warnings or lawsuits naming the product?</td><td>None found in our searches, which is not proof of a clean record</td><td>Web searches, 18 November 2026</td></tr>
<tr><td>Independent reviews?</td><td>Only anonymous promotional pages; several returned errors when opened</td><td>See our competitor research</td></tr>
<tr><td>Did we buy and test it?</td><td>No</td><td>n/a</td></tr>
</tbody>
</table>
<h2>What the refund promise covers in practice</h2>
<p>The seller promises 365 days. ClickBank's own help pages say that most products carry a 60-day refund period in its order-lookup tool, that the refund option is not shown once that period has passed, and that after that point you must contact the seller using the details on your order page. We do not know how this seller has configured its product, so treat the first 60 days as the smoothest route and the rest as depending on the seller answering your email. Details and sources are on the <a href="/forbidden-china-wealth-price#refund">price and refund page</a>.</p>
<h2>What would change our assessment</h2>
<ul>
<li><strong>Upward:</strong> a named, contactable company; documents supporting the origin story; a published refund process; independent buyer reports of prompt refunds.</li>
<li><strong>Downward:</strong> credible reports that refunds are refused or ignored, undisclosed recurring charges, or the sales page changing its guarantee after purchase.</li>
</ul>
<h2>Points in its favour</h2>
<ul>
<li>A long refund window is stated, and the processor is a recognised marketplace with its own buyer support.</li>
<li>The routine is simple and the price is modest.</li>
<li>No subscription is described for the main purchase.</li>
</ul>
<h2>Reasons for caution</h2>
<ul>
<li>Origin story that cannot be verified.</li>
<li>Customer numbers differ between the text and video pages.</li>
<li>Testimonials are first names with round figures, and some photos are described as from an earlier "beta-tester batch".</li>
<li>Fear and urgency language.</li>
<li>Inconsistent prices and bonus values.</li>
</ul>
<h2>What to verify yourself</h2>
<ol>
<li>The exact price, currency and every item in your cart at checkout.</li>
<li>The refund wording and how to contact the seller, on your receipt.</li>
<li>Independent complaint records, for example the <a href="https://www.bbb.org/" rel="nofollow noopener" target="_blank">Better Business Bureau</a> and the <a href="https://consumer.ftc.gov/" rel="nofollow noopener" target="_blank">FTC consumer site</a>.</li>
<li>That you are comfortable with the claims being unproven.</li>
</ol>
<h2>Our assessment</h2>
<p>We do not call it a scam, because we have no evidence of non-delivery or refused refunds, and we do not call it proven, because the claims are unsupported. Treat it as a legitimately sold but unproven manifestation audio, and rely on the refund, not the marketing.</p>
${CLAIMS}
`,
    faqs: [
      { q: "Is Forbidden China Wealth a scam?", a: "We have no evidence of non-delivery or refused refunds, but we also found no support for the money claims. See the two-question breakdown above." },
    ],
  },

  /* ------------------------------------------------------------ HOW IT WORKS */
  {
    slug: "how-does-forbidden-china-wealth-work",
    title: "How Does Forbidden China Wealth Work? Ritual, Claims, Unknowns",
    description:
      "How Forbidden China Wealth is said to work: the 5-minute daily audio, the seller's frequency explanation, what is unproven, and a fair 30-day way to test it.",
    h1: "How Does Forbidden China Wealth Work?",
    eyebrow: "How it works",
    lede: "What the seller says happens, what is known and unknown, and how to run an honest 30-day test before the refund window matters.",
    crumb: "How it works",
    kind: "content",
    related: [
      "forbidden-china-wealth-review",
      "forbidden-china-wealth-frequency-explained",
      "forbidden-china-wealth-benefits",
      "forbidden-china-wealth-faq",
    ],
    body: `
<h2>The routine the seller describes</h2>
<ol>
<li>Get up in the morning and sit down with coffee or breakfast.</li>
<li>Put in headphones or earbuds.</li>
<li>Play the audio for about five minutes.</li>
<li>Go about your day, and repeat daily for 30 days.</li>
</ol>
<p>The seller says no meditation, visualisation or chanting is needed, and that the track "isn't meditation". The bonus <em>3-Day Early Wealth Gameplan</em> is said to cover when to listen and what to do afterward.</p>
${NOTE}
<h2>The seller's explanation</h2>
<p>The sales letter says the audio layers alpha, gamma and theta frequencies into what it calls a "Hyper-Attraction Frequency", and that listening "tunes" you to abundance so that money and opportunities start showing up. It contrasts itself with other manifestation audio, which it calls relaxation music. It also says results may begin from the first session, while recommending at least 30 days.</p>
<h2>What is known and unknown</h2>
<table>
<thead><tr><th>Claim</th><th>What we can say</th></tr></thead>
<tbody>
<tr><td>The audio layers alpha, gamma and theta frequencies</td><td>Seller claim. We have not heard or analysed the audio. The page names no measurement.</td></tr>
<tr><td>Those frequencies attract money</td><td>No evidence offered. Brainwave-style audio is marketed for relaxation and focus; we are not aware of evidence linking it to income.</td></tr>
<tr><td>Results begin immediately</td><td>Unsupported. Other parts of the letter say results may take a week or two or longer.</td></tr>
<tr><td>It works differently from other manifestation audio</td><td>Unverified comparison.</td></tr>
</tbody>
</table>
<p>A mindset practice and a measurable financial outcome are different things. A routine can change how you feel and what you pay attention to. It does not add money to your account by itself.</p>
<!--CTA-->
<h2>What independent research says</h2>
<p>The seller does not say whether the track uses binaural beats, isochronic tones or something else, so we cannot say which body of research applies. Two bodies of research are relevant to the ideas it uses, and both are modest.</p>
<table>
<thead><tr><th>Topic</th><th>What the research found</th><th>What it does not show</th></tr></thead>
<tbody>
<tr><td>Brainwave-style audio (binaural beats)</td><td>A meta-analysis of 22 studies (<a href="https://pubmed.ncbi.nlm.nih.gov/30073406/" rel="nofollow noopener" target="_blank">Garcia-Argibay and colleagues, 2019</a>) reported a medium pooled effect (g = 0.45) across memory, attention, anxiety and pain, with effects depending on frequency and exposure. A 2023 review found mixed results for attention and memory</td><td>Nothing about income. The studies are small, and results vary by design</td></tr>
<tr><td>Manifestation beliefs</td><td>Three studies with 1,023 participants (<a href="https://journals.sagepub.com/doi/full/10.1177/01461672231181162" rel="nofollow noopener" target="_blank">Dixon, Hornsey and Hartley, 2023</a>) found that over a third endorsed manifestation beliefs, and believers felt more control over uncontrollable parts of their lives</td><td>That beliefs cause better financial outcomes</td></tr>
</tbody>
</table>
<p>A fair reading: audio and routine may help some people relax or feel more in control, which is a real but small, personal effect. The leap from there to "money appears" is the part with no support. The FAQ in the sales letter even states that the audio "isn't meditation" and that it works differently from other manifestation audio, which is a comparison it offers no evidence for.</p>
<h2>Established, plausible and unsupported</h2>
<table>
<thead><tr><th>Claim</th><th>Status</th></tr></thead>
<tbody>
<tr><td>A short daily routine can be calming</td><td>Plausible and widely reported</td></tr>
<tr><td>Brainwave-style audio can reduce anxiety a little in some studies</td><td>Some evidence; mixed for cognition</td></tr>
<tr><td>Believing in manifestation can raise your sense of control</td><td>Supported by survey research (association only)</td></tr>
<tr><td>This specific audio contains alpha, gamma and theta layers</td><td>Seller claim; untested by us</td></tr>
<tr><td>Listening attracts money, jobs or unexpected payments</td><td>No evidence</td></tr>
</tbody>
</table>
<h2>How to test it fairly</h2>
<p>If you try it, the 30-day routine is your experiment. Before day one, write down your monthly income, pending invoices or payments, and your stress from 1 to 10. Each day log whether you listened and any money or work event, with its likely ordinary cause. On day 30 count the events you cannot explain another way and compare your stress. If nothing clear changed, ask for a refund while your receipt is fresh. See <a href="/forbidden-china-wealth-price">refund details to check</a>.</p>
<h2>Cautions</h2>
<ul>
<li>Do not listen while driving or doing anything that needs your full attention.</li>
<li>Do not change spending, skip payments or take on debt because you expect money to arrive.</li>
<li>Keep doing the things that bring in money: job search, invoicing, following up with clients.</li>
</ul>
${CLAIMS}
`,
    faqs: [
      { q: "How long does the daily ritual take?", a: "About five minutes a day, for 30 days, according to the seller." },
    ],
  },

  /* ------------------------------------------------------------ PRICE */
  {
    slug: "forbidden-china-wealth-price",
    title: "Forbidden China Wealth Price, Bonuses & Refund: What to Check",
    description:
      "Forbidden China Wealth price as listed on 18 Nov 2026, the bonus values, upsell offers, and the 365-day refund wording, plus what to verify before ordering.",
    h1: "Forbidden China Wealth Price, Bonuses and Refund",
    eyebrow: "Price and purchase",
    lede: "What the seller's page listed when we checked, where the numbers do not agree, and what to confirm before you pay.",
    crumb: "Price",
    kind: "content",
    related: [
      "forbidden-china-wealth-review",
      "is-forbidden-china-wealth-legit",
      "forbidden-china-wealth-complaints",
      "forbidden-china-wealth-faq",
    ],
    body: `
<aside class="note"><p><strong>Checked ${VERIFIED_ON}.</strong> Prices, bonuses and terms can change at any time. Treat this page as a snapshot and confirm everything on the seller's checkout.</p></aside>
<h2>Listed price</h2>
<p>The seller's sales letter shows <strong>$39</strong> "today". The same offer box shows "Regular Price: $197 $97", and the letter text also mentions $49 and "another $10 off". We cannot tell which "regular" price is meant, and these look like reference prices, not proof of a past price. Only the amount at checkout matters. It is a digital product, so the letter says there is no shipping cost.</p>
${NOTE}
<h2 id="bonuses">Bonuses</h2>
<table>
<thead><tr><th>Bonus</th><th>Listed value</th><th>What the seller says</th></tr></thead>
<tbody>
<tr><td>The Wealth Myths You Were Taught</td><td>$39</td><td>Exposes money beliefs absorbed growing up</td></tr>
<tr><td>The Wealth Blueprint You Were Never Given</td><td>$69</td><td>Explains how wealth is structured</td></tr>
<tr><td>3-Day Early Wealth Gameplan</td><td>$49</td><td>When to listen, what to do afterward</td></tr>
<tr><td><strong>Total of listed values</strong></td><td><strong>$157</strong></td><td>The banner says "$399.50 bonuses"</td></tr>
</tbody>
</table>
<p>The gap between $157 and $399.50 is not explained. The page does not say what format the bonuses are in.</p>
<h2>Upsells and extra offers</h2>
<p>The seller's public affiliate page describes the funnel as a front-end offer, an order bump, several upsells and downsells. The text sales letter also shows a pop-up offering the product at $29. In practice this means your cart or later screens may show more than the $39 item. Read every screen, decline what you do not want, and check your receipt.</p>
<!--CTA-->
<h2 id="refund">Refund policy</h2>
<p>The seller says it gives "a full 365 days", and that if you "don't feel a difference" you can send a quick email and get your money back. Things to note:</p>
<ul>
<li>No email address or step-by-step process appears on the sales pages we read. Look on your receipt and checkout page.</li>
<li>Payment is through ClickBank, which has its own buyer support. Your receipt normally explains how to contact it.</li>
<li>The page does not say whether you keep the bonuses after a refund.</li>
</ul>
<h3>Where the 365 days meets ClickBank's 60 days</h3>
<p>This is the practical detail most pages miss. According to ClickBank's help pages, buyers can request a refund themselves at <a href="https://support.clickbank.com/en/articles/10534995-how-do-i-get-a-refund-for-a-clickbank-product-i-have-purchased" rel="nofollow noopener" target="_blank">CLKBANK.COM</a> using the order number (or the zip code and last four card digits), choosing the refund ticket type and a reason. The seller then has 24 hours to try to resolve it, after which ClickBank processes the refund to the original payment method. It also says most products have a 60-day refund period; once that period has passed the refund option is not displayed and the buyer must contact the seller directly using the details on the order page.</p>
<table>
<thead><tr><th>When</th><th>Likely route</th><th>What to keep</th></tr></thead>
<tbody>
<tr><td>Days 1 to 60</td><td>Request through the ClickBank order lookup (if the tool shows the option for this product)</td><td>Order number, receipt, screenshot of the guarantee</td></tr>
<tr><td>Days 61 to 365</td><td>Email the seller using the contact details on your order page and cite the 365-day guarantee. The ClickBank tool may no longer show a refund button</td><td>Your email, the date, any reply</td></tr>
<tr><td>Seller does not answer</td><td>Contact ClickBank support, then your card issuer</td><td>The full email trail</td></tr>
</tbody>
</table>
<p>We do not know how long ClickBank's tool will accept requests for this specific product, so do not assume the 365-day promise is available through the same one-click route. Deciding at day 30, after your test, keeps you inside the easier window.</p>
<h2>Before you order, check</h2>
<ol>
<li>The price and currency at checkout match what you expect.</li>
<li>You know how to reach the seller and ClickBank, and have saved the receipt.</li>
<li>You have taken a screenshot of the guarantee wording and the date.</li>
<li>You are comfortable that the claims are unproven.</li>
<li>You decide on a refund after your 30-day test, not on day 364.</li>
</ol>
${CLAIMS}
`,
    faqs: [
      { q: "How much does Forbidden China Wealth cost?", a: "The seller listed $39 when we checked on 18 November 2026. Confirm the current price at checkout." },
      { q: "Is there a money-back guarantee?", a: "The seller promises a 365-day refund by email. Check your receipt for how to claim it." },
    ],
  },

  /* ------------------------------------------------------------ BENEFITS */
  {
    slug: "forbidden-china-wealth-benefits",
    title: "Forbidden China Wealth Benefits: What a Daily Audio Routine Can Offer",
    description:
      "Possible subjective benefits of a five-minute daily audio routine like Forbidden China Wealth, separated clearly from unproven claims about money and opportunities.",
    h1: "Forbidden China Wealth Benefits: Realistic and Claimed",
    eyebrow: "Benefits",
    lede: "A short daily routine can have real, personal benefits. Extra money appearing is a different claim and is not supported.",
    crumb: "Benefits",
    kind: "content",
    related: [
      "forbidden-china-wealth-review",
      "how-does-forbidden-china-wealth-work",
      "forbidden-china-wealth-faq",
    ],
    body: `
<h2>Two lists, kept apart</h2>
<p>The sales letter promises money, opportunities, "intuition sharpening" and "uncanny synchronicities". Those are seller claims. Separately, there are things any consistent short routine can do for some people. We do not know whether this particular audio does them, because we have not tested it.</p>
${NOTE}
<h2>Subjective benefits a routine can offer</h2>
<ul>
<li><strong>A consistent habit.</strong> Five minutes at the same time each morning is easy to keep.</li>
<li><strong>A pause before the day starts.</strong> Many people find a quiet moment calming.</li>
<li><strong>Awareness of goals.</strong> Setting aside time can nudge you to think about money and priorities.</li>
<li><strong>Motivation.</strong> A ritual can make it easier to start the day with intent.</li>
<li><strong>Positive framing.</strong> Some people feel more optimistic, which can change how they act.</li>
</ul>
<p>None of these require this specific product. Free relaxation or meditation audio can offer the same kind of routine. These are personal experiences and vary from person to person.</p>
<h2>What is claimed but unproven</h2>
<table>
<thead><tr><th>Seller claim</th><th>Status</th></tr></thead>
<tbody>
<tr><td>Money, checks and payments arriving</td><td>Unsupported</td></tr>
<tr><td>Unexpected job offers and projects</td><td>Unsupported</td></tr>
<tr><td>Sharper intuition and synchronicities</td><td>Unsupported</td></tr>
<tr><td>Ending money worries "for good"</td><td>Unsupported and not a claim any audio can honestly guarantee</td></tr>
</tbody>
</table>
<!--CTA-->
<h2>What research supports</h2>
<p>Two findings are relevant here. In a three-study paper (<a href="https://journals.sagepub.com/doi/full/10.1177/01461672231181162" rel="nofollow noopener" target="_blank">Dixon, Hornsey and Hartley, 2023</a>, 1,023 participants) people who endorsed manifestation beliefs reported a greater sense of control over aspects of life that are hard to control. That is a psychological association, not evidence of financial results. Separately, a meta-analysis of 22 studies on brainwave-style audio (<a href="https://pubmed.ncbi.nlm.nih.gov/30073406/" rel="nofollow noopener" target="_blank">Garcia-Argibay and colleagues, 2019</a>) found a medium pooled effect on a mix of outcomes including anxiety, with mixed results for memory and attention. We do not know whether this product uses that technique.</p>
<h2>Making the routine count</h2>
<p>If you use any daily practice, pair it with actions that actually move money: tracking spending, following up on invoices, pricing your work, building savings. See <a href="/how-does-forbidden-china-wealth-work">how to test the routine fairly</a>.</p>
${CLAIMS}
`,
  },

  /* ------------------------------------------------------------ COMPLAINTS */
  {
    slug: "forbidden-china-wealth-complaints",
    title: "Forbidden China Wealth Complaints: Concerns to Check Before Buying",
    description:
      "Concerns to check before buying Forbidden China Wealth: unrealistic expectations, upsells, refund eligibility, support, and where to find independent complaints.",
    h1: "Forbidden China Wealth Complaints: What to Check Before You Buy",
    eyebrow: "Concerns",
    lede: "We are not quoting buyer complaints because we did not find verified ones. This page lists the concerns the sales material itself raises and where to check for yourself.",
    crumb: "Complaints",
    kind: "content",
    related: [
      "is-forbidden-china-wealth-legit",
      "forbidden-china-wealth-price",
      "forbidden-china-wealth-review",
      "forbidden-china-wealth-faq",
    ],
    body: `
<h2>What we did and did not find</h2>
<p>When we searched on ${VERIFIED_ON} we did not find regulator warnings, lawsuits or verified complaint records specific to Forbidden China Wealth. The product-name results were mostly promotional pages. Absence of complaints is not proof of a clean record, and we will not invent any.</p>
${NOTE}
<h2>Concerns visible in the sales material</h2>
<table>
<thead><tr><th>Concern</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Unrealistic expectations</td><td>The letter says money will "appear" and money worries will end "for good". No audio can guarantee that.</td></tr>
<tr><td>Unsupported financial claims</td><td>No study named; we saw no earnings disclaimer.</td></tr>
<tr><td>Questions about the audio</td><td>The page does not let you hear it first, and describes it as layered frequencies without evidence.</td></tr>
<tr><td>Upsells and bumps</td><td>The seller's affiliate page describes an order bump, upsells and a downsell. A pop-up on the letter offers another price.</td></tr>
<tr><td>Refund eligibility</td><td>Wording ties a refund to not feeling a difference; no address or process shown.</td></tr>
<tr><td>Customer support</td><td>No support email visible on the sales pages we read.</td></tr>
<tr><td>Pressure language</td><td>"May not be here tomorrow"; a "scarcity frequency" passed to your children.</td></tr>
</tbody>
</table>
<!--CTA-->
<h2>Where to look for independent complaints</h2>
<ul>
<li>The <a href="https://www.bbb.org/" rel="nofollow noopener" target="_blank">Better Business Bureau</a> for the seller and for ClickBank.</li>
<li>Independent forums and review sites, favouring entries with real details and dates.</li>
<li>The <a href="https://consumer.ftc.gov/" rel="nofollow noopener" target="_blank">FTC consumer site</a>, where US readers can report misleading claims.</li>
</ul>
<h2>If something goes wrong</h2>
<table>
<thead><tr><th>Problem</th><th>First step</th><th>If that fails</th></tr></thead>
<tbody>
<tr><td>You were charged for an add-on you did not want</td><td>Open your receipt, find the order number, and request a refund for that item through ClickBank's order lookup</td><td>Ask your card issuer about the charge</td></tr>
<tr><td>You cannot find the download</td><td>Check spam and promotions folders for the delivery email, then use the receipt link</td><td>ClickBank support, then the seller</td></tr>
<tr><td>The seller does not answer a refund email</td><td>Send a short, dated follow-up citing the 365-day guarantee</td><td>ClickBank support ticket, then your card issuer</td></tr>
<tr><td>You believe a claim was misleading</td><td>Keep screenshots of the page with the date</td><td>Report to the FTC or your national consumer agency</td></tr>
</tbody>
</table>
<h2>Protect yourself</h2>
<ol>
<li>Pay only on the official checkout and screenshot the terms.</li>
<li>Decline extra offers you did not intend to buy.</li>
<li>Keep the receipt and ask for any refund promptly, in writing.</li>
<li>If a refund is refused, contact ClickBank support, then your card issuer if needed.</li>
</ol>
<p>For the verdict on the sale and the claims see <a href="/is-forbidden-china-wealth-legit">is it legit</a>.</p>
${CLAIMS}
`,
  },

  /* ------------------------------------------------------------ FAQ */
  {
    slug: "forbidden-china-wealth-faq",
    title: "Forbidden China Wealth FAQ: Price, Refund, Legit & Free Download",
    description:
      "Short answers to common questions about Forbidden China Wealth: what it is, price, refund, legitimacy, investment or crypto, free download, beginners and where to buy.",
    h1: "Forbidden China Wealth FAQ",
    eyebrow: "Questions and answers",
    lede: "Short, sourced answers. Each links to the page with the detail.",
    crumb: "FAQ",
    kind: "content",
    related: [
      "forbidden-china-wealth",
      "forbidden-china-wealth-review",
      "forbidden-china-wealth-price",
      "is-forbidden-china-wealth-legit",
    ],
    body: `
<p>Answers reflect the seller's public pages as of ${VERIFIED_ON}. Statements about outcomes are seller claims, not verified facts.</p>
<!--FAQ-->
<!--CTA-->
${CLAIMS}
`,
    faqs: [
      { q: "What is Forbidden China Wealth?", a: "A digital audio program of about five minutes, sold with three bonus guides, marketed as a way to attract money and opportunities. See the <a href='/forbidden-china-wealth'>overview</a>." },
      { q: "How does Forbidden China Wealth work?", a: "The seller says a layered 'Hyper-Attraction Frequency' tunes you to abundance when you listen daily. No evidence is provided. See <a href='/how-does-forbidden-china-wealth-work'>how it works</a>." },
      { q: "Is Forbidden China Wealth an investment program?", a: "No. It is marketed as a manifestation and self-improvement audio. It offers no investment or financial advice." },
      { q: "Does it involve cryptocurrency or Chinese investments?", a: "Not according to the seller's pages we read. It is an audio track with bonus guides." },
      { q: "Is Forbidden China Wealth legit?", a: "It appears to be a real, refundable digital product, but its wealth claims are unsupported. See <a href='/is-forbidden-china-wealth-legit'>is it legit</a>." },
      { q: "How much does it cost?", a: "The seller listed $39 on 18 November 2026. Confirm at checkout. See <a href='/forbidden-china-wealth-price'>price</a>." },
      { q: "Is there a money-back guarantee?", a: "The seller promises 365 days, requested by email. The pages we read give no email address, so check your receipt." },
      { q: "What do you receive after purchasing?", a: "The seller says the audio is delivered by email, with three bonus guides. The bonus file format is not stated." },
      { q: "How long does the daily ritual take?", a: "About five minutes a day for 30 days, with headphones, per the seller." },
      { q: "Can listening guarantee financial success?", a: "No. No audio program can guarantee income, wealth or business success." },
      { q: "Is it suitable for beginners?", a: "The routine is simple and the seller says no meditation experience is needed. Suitability for your goals is separate: it is unproven for financial results." },
      { q: "Can I still get a refund after 60 days?", a: "The seller promises 365 days. ClickBank's help pages say most products have a 60-day period in its own refund tool, after which you must email the seller using the details on your order page. See <a href='/forbidden-china-wealth-price#refund'>the refund section</a>." },
      { q: "Is there any research behind the audio?", a: "The seller names none. Independent research on brainwave-style audio shows small-to-medium effects on anxiety and mixed results for memory and attention; none concerns money. See <a href='/how-does-forbidden-china-wealth-work'>how it works</a>." },
      { q: "Is there a free download, or is it on YouTube or Spotify?", a: "The seller says it is not available there. Unofficial copies can carry malware or be mislabelled, and would not be covered by the refund promise. We do not link to them." },
      { q: "Where can I access the official program?", a: "On the seller's own website, through the link on this site. The seller's domain is forbiddenchinawealth.com, which is different from ours." },
    ],
  },

  /* ------------------------------------------------------------ STORY */
  {
    slug: "forbidden-china-wealth-frequency-explained",
    title: "Forbidden China Wealth Story Fact-Check: Leo Brandt & Mr. Xing",
    description:
      "Fact-check of the Forbidden China Wealth origin story: the narrator, Mr. Xing, the offshore cable, the Mao-era claim and the alpha, gamma, theta frequency claim.",
    h1: "The Forbidden China Wealth Story, Fact-Checked",
    eyebrow: "Fact check",
    lede: "The sales letter rests on a story. Here is what it claims, what is checkable and what is not.",
    crumb: "Story fact-check",
    kind: "content",
    related: [
      "forbidden-china-wealth-review",
      "how-does-forbidden-china-wealth-work",
      "is-forbidden-china-wealth-legit",
    ],
    body: `
<h2>The story, briefly</h2>
<p>The text sales letter is narrated by "Leo Brandt", who says he spent years in Beijing as a telecommunications engineer, returned to the US with money troubles, and was offered a job in Shanghai by an unnamed tycoon he calls Mr. Xing. The job involved an offshore platform and a cable beneath the sea. After signing a non-disclosure agreement he says he found an audio file that is a recording of the cable's frequency. The letter links that frequency to China's economic rise and says it began in the late 1950s.</p>
${NOTE}
<h2>What can be checked</h2>
<table>
<thead><tr><th>Claim</th><th>Status</th></tr></thead>
<tbody>
<tr><td>Narrator "Leo Brandt" and his career</td><td>No verifiable evidence offered. The VSL page text does not name him.</td></tr>
<tr><td>"Mr. Xing" the tycoon</td><td>An alias. Unverifiable by design.</td></tr>
<tr><td>Offshore cable and recording</td><td>No document, photo or source that can be checked.</td></tr>
<tr><td>"The frequency behind China's economic rise"</td><td>Conflicts with mainstream explanations of China's growth, which focus on market reforms from the late 1970s, trade and investment, and migration to cities. Nothing credits a sound.</td></tr>
<tr><td>Alpha, gamma, theta layering</td><td>Seller claim; no measurement shown, and we have not heard the audio.</td></tr>
<tr><td>"Science-backed" and "researchers"</td><td>No study or researcher is named.</td></tr>
<tr><td>Access "gets restricted" by Chinese politicians</td><td>Works as urgency. The product is sold openly online.</td></tr>
</tbody>
</table>
<h2>More claims in the letter, and how they check out</h2>
<table>
<thead><tr><th>Statement in the letter</th><th>Can it be checked?</th></tr></thead>
<tbody>
<tr><td>Deng Xiaoping "emerged as the real leader by 1978"</td><td>Yes, and it is true as history; but the letter uses it as a bridge to the frequency claim, which is not supported</td></tr>
<tr><td>The frequency was "banned" in the Mao era</td><td>No source or document is offered</td></tr>
<tr><td>Hundreds of signals routed to billionaire properties, dozens to private islands, more than a hundred to political residences</td><td>No list, location, record or independent confirmation</td></tr>
<tr><td>The narrator signed an NDA and his travel records later went missing</td><td>Unfalsifiable: it explains why no proof can be shown</td></tr>
<tr><td>An audio file beginning with the characters 紫禁财富 ("Forbidden China Wealth")</td><td>The file is not shown or described beyond its name</td></tr>
</tbody>
</table>
<p>Notice the pattern: each element is either true but irrelevant, or unverifiable by design. That is why we rely on the checkable terms (price, refund, claims) and not on the story.</p>
<h2>Why a story like this is used</h2>
<p>A secret, a mysterious insider and a closing window are common direct-response devices. They build curiosity without evidence. That does not prove every detail is false, only that none of it can be relied on. Make your decision on the checkable terms: price, refund and what you are comfortable trying.</p>
<!--CTA-->
${CLAIMS}
`,
  },

  /* ------------------------------------------------------------ LEGAL */
  {
    slug: "about",
    noindex: true,
    title: "About ForbidienChinaWealth.com: Independent Affiliate Publisher",
    description: "Who runs this site, how it is funded, and how it researches Forbidden China Wealth.",
    h1: "About This Site",
    eyebrow: "About",
    lede: "We are an independent affiliate publisher and are not the creator or owner of Forbidden China Wealth.",
    crumb: "About",
    kind: "legal",
    body: `
<h2>What this site is</h2>
<p>ForbidienChinaWealth.com publishes research about Forbidden China Wealth, a digital audio product. We try to separate seller claims from checkable facts, and we say when we have not tested something. We have not bought or listened to the audio.</p>
<h2>Who we are</h2>
<p data-placeholder="publisher">[PLACEHOLDER: publisher name, location and a short, truthful description of who runs the site. To be supplied by the owner before publication. No author credentials are claimed.]</p>
<h2>How we make money</h2>
<p>Links to the seller's website are affiliate links. If you buy after clicking, we may earn a commission at no extra cost to you. Read the <a href="/affiliate-disclosure">affiliate disclosure</a> and the <a href="/editorial-policy">editorial policy</a>.</p>
<h2>What we are not</h2>
<p>We are not the seller and cannot process orders or refunds. We do not give financial, legal or medical advice. See the <a href="/disclaimer">disclaimer</a>.</p>
`,
  },
  {
    slug: "contact",
    noindex: true,
    title: "Contact ForbidienChinaWealth.com",
    description: "How to contact this site and where to go for orders, downloads and refunds.",
    h1: "Contact",
    eyebrow: "Contact",
    lede: "How to reach us, and where to go for anything about a purchase.",
    crumb: "Contact",
    kind: "legal",
    body: `
<h2>Email us</h2>
<p data-placeholder="contact">[PLACEHOLDER: a real, monitored contact email, to be supplied by the owner before publication.] Use it for corrections, source requests and disclosure questions.</p>
<h2>Orders, downloads and refunds</h2>
<p>We do not sell Forbidden China Wealth and cannot see orders or payments. For a purchase, download or refund, use the receipt emailed to you or ClickBank support at <a href="https://support.clickbank.com/" rel="nofollow noopener" target="_blank">support.clickbank.com</a>. Our <a href="/forbidden-china-wealth-price">price and refund page</a> lists what to check.</p>
<h2>What we cannot do</h2>
<p>We cannot issue refunds, resend downloads or give personal financial advice.</p>
`,
  },
  {
    slug: "affiliate-disclosure",
    title: "Affiliate Disclosure",
    description: "How ForbidienChinaWealth.com earns commissions from affiliate links.",
    h1: "Affiliate Disclosure",
    eyebrow: "Disclosure",
    lede: "We are an independent affiliate publisher and are not the creator or owner of Forbidden China Wealth.",
    crumb: "Affiliate disclosure",
    kind: "legal",
    body: `
<h2>The disclosure</h2>
<p>Links on this site that go to the Forbidden China Wealth seller's website are affiliate links. If you click one and buy, we may receive a commission, at no additional cost to you unless the seller's own page says otherwise.</p>
<h2>Where you will see it</h2>
<p>A notice appears at the top of every page and beside every call-to-action button, because a disclosure on a separate page alone is not enough. Affiliate links carry the <code>rel="sponsored"</code> attribute.</p>
<h2>How it affects our work</h2>
<p>A commission is a conflict of interest. We manage it by labelling seller claims, showing limits and red flags, giving the refund terms, and not inventing results. See our <a href="/editorial-policy">editorial policy</a>.</p>
`,
  },
  {
    slug: "editorial-policy",
    title: "Editorial Policy: How We Research and Write",
    description: "Our research method, sourcing rules, fact-check dates, corrections process and affiliate independence for Forbidden China Wealth content.",
    h1: "Editorial Policy",
    eyebrow: "Editorial policy",
    lede: "The rules we follow so that you can judge our work.",
    crumb: "Editorial policy",
    kind: "legal",
    body: `
<h2>Research</h2>
<ul>
<li>We read the seller's public sales pages and affiliate page and record the date we checked.</li>
<li>We label statements as verified (shown on the page at that date), seller claims, or unverified.</li>
<li>We do not copy the seller's text or competitors' articles.</li>
</ul>
<h2>What we will not do</h2>
<ul>
<li>Invent testimonials, reviews, ratings, test results or personal experience.</li>
<li>Promise income, wealth or returns.</li>
<li>Use fake urgency, countdowns or misleading discounts.</li>
<li>Hide that we earn commissions.</li>
</ul>
<h2>Updates and corrections</h2>
<p>Prices, bonuses and terms change. Pages show a "checked" date and we re-check before material changes. If you find an error, use the <a href="/contact">contact page</a> and we will correct it and note the change.</p>
<h2>Independence</h2>
<p>Commissions do not buy a favourable verdict. If the evidence is weak we say so.</p>
`,
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    description: "Financial-claims and general disclaimer for ForbidienChinaWealth.com.",
    h1: "Disclaimer",
    eyebrow: "Disclaimer",
    lede: "Please read this before acting on anything on this site.",
    crumb: "Disclaimer",
    kind: "legal",
    body: `
<h2>Financial claims</h2>
<p>Forbidden China Wealth is marketed as a manifestation and self-improvement audio program. It is not a financial investment product or a substitute for professional financial advice. No audio program can guarantee income, wealth, business success, or financial returns.</p>
<h2>Not advice</h2>
<p>This site is general information only. It is not financial, legal, tax or medical advice.</p>
<h2>Accuracy</h2>
<p>Prices, bonuses and terms on the seller's website can change at any time. Information here reflects the seller's public pages on the date shown and may be out of date.</p>
<h2>Independence</h2>
<p>We are an independent affiliate publisher and are not the creator or owner of Forbidden China Wealth.</p>
`,
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "What ForbidienChinaWealth.com collects, including optional analytics.",
    h1: "Privacy Policy",
    eyebrow: "Privacy",
    lede: "What this site does and does not collect.",
    crumb: "Privacy policy",
    kind: "legal",
    body: `
<h2>What we collect</h2>
<p>This site has no accounts, forms or comments. If you email us we receive your address and message and use them only to reply.</p>
<h2>Analytics</h2>
<p>If we enable Google Analytics 4, it records standard technical data and page interactions, including clicks on affiliate buttons (event name <code>affiliate_cta_click</code>, with the button location and page). We do not send personal information to it.</p>
<h2>Third parties</h2>
<p>When you click an affiliate link you leave this site. The seller and ClickBank have their own policies and handle your payment details. We never see them. This policy is ours alone and is separate from the seller's.</p>
<h2>Contact</h2>
<p>See the <a href="/contact">contact page</a>.</p>
`,
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    description: "Terms of use for ForbidienChinaWealth.com.",
    h1: "Terms and Conditions",
    eyebrow: "Terms",
    lede: "The basic rules for using this site.",
    crumb: "Terms and conditions",
    kind: "legal",
    body: `
<h2>Use</h2>
<p>You may read and link to this site for personal use. Do not copy it wholesale or misrepresent it.</p>
<h2>No warranty</h2>
<p>Content is provided as is, without warranty of completeness, accuracy over time or fitness for any purpose.</p>
<h2>Liability</h2>
<p>To the extent the law allows, we are not liable for loss arising from use of this site or from products you buy from third parties.</p>
<h2>Third-party links</h2>
<p>We do not control the seller's website or ClickBank. A purchase is a contract between you and them, including their refund terms.</p>
`,
  },
];

export const pageBySlug = (slug: string) => pages.find((p) => p.slug === slug);
export const contentPages = pages.filter((p) => p.kind === "content" && p.slug !== "");
