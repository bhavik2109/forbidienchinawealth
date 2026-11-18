// Post-build verification of the static export in ./out. Run: npm run build && npm run verify
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const SITE = "https://forbidienchinawealth.com";
const AFF = "https://forbiddenchinawealth.com?&shield=bd08d2jcedctnbc40qe0r2py1i&tid=org";
const fails = [];
const warns = [];
const fail = (m) => fails.push(m);
const warn = (m) => warns.push(m);

const htmlFiles = readdirSync(OUT).filter((f) => f.endsWith(".html") && f !== "_not-found.html");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
const titles = new Map();
const descs = new Map();
let affiliateLinks = 0;
let placeholderPages = [];
let pageCount = 0;
const noindexPages = new Set();

const resolves = (href) => {
  const p = href.split("#")[0].split("?")[0];
  if (p === "/" || p === "") return true;
  const clean = p.replace(/^\//, "").replace(/\/$/, "");
  return existsSync(join(OUT, clean + ".html")) || existsSync(join(OUT, clean)) || existsSync(join(OUT, clean, "index.html"));
};

for (const f of htmlFiles) {
  const is404 = f === "404.html";
  const html = readFileSync(join(OUT, f), "utf8");
  const slug = f === "index.html" ? "" : f.replace(/\.html$/, "");
  if (!is404) pageCount++;

  const title = (html.match(/<title>(.*?)<\/title>/s) || [])[1];
  const desc = (html.match(/<meta name="description" content="(.*?)"/s) || [])[1];
  const canon = (html.match(/<link rel="canonical" href="(.*?)"/s) || [])[1];
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) fail(`${f}: missing <title>`);
  if (!is404) {
    if (!desc) fail(`${f}: missing meta description`);
    if (!canon) fail(`${f}: missing canonical`);
    else {
      const expect = slug ? `${SITE}/${slug}` : SITE;
      if (canon !== expect) fail(`${f}: canonical ${canon} != ${expect}`);
    }
    const isNoindex = /<meta name="robots" content="[^"]*noindex/.test(html);
    if (isNoindex && !/\[PLACEHOLDER/.test(html)) fail(`${f}: unexpected noindex`);
    if (isNoindex) noindexPages.add(f);
    if (title) titles.set(title, [...(titles.get(title) || []), f]);
    if (desc) descs.set(desc, [...(descs.get(desc) || []), f]);
    if (title && title.length > 70) warn(`${f}: title ${title.length} chars (>70)`);
    if (desc && desc.length > 170) warn(`${f}: description ${desc.length} chars (>170)`);
  } else if (!/noindex/.test(html)) fail("404.html should be noindex");
  if (h1s !== 1) fail(`${f}: ${h1s} <h1> elements`);
  if (!/<html lang="en"/.test(html)) fail(`${f}: missing html lang="en"`);

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      const j = JSON.parse(m[1]);
      const t = JSON.stringify(j);
      if (/FAQPage/.test(t)) fail(`${f}: FAQPage schema present`);
      if (/aggregateRating|"@type":"Review"|ratingValue/.test(t)) fail(`${f}: rating/review schema present`);
    } catch {
      fail(`${f}: invalid JSON-LD`);
    }
  }

  // Links
  for (const m of html.matchAll(/<a\b([^>]*)>/g)) {
    const attrs = m[1];
    const href = decode((attrs.match(/href="([^"]*)"/) || [])[1] || "");
    if (!href) continue;
    if (/forbiddenchinawealth\.com/.test(href)) {
      affiliateLinks++;
      if (href !== AFF) fail(`${f}: link to official domain is not the exact affiliate link: ${href}`);
      if (!/rel="[^"]*sponsored/.test(attrs)) fail(`${f}: affiliate link without rel=sponsored`);
    }
    if (/forbidienchinawealth\.com/.test(href) && href.includes("shield=")) fail(`${f}: affiliate params on own domain`);
    if (href.startsWith("/") && !href.startsWith("//") && !resolves(href)) fail(`${f}: broken internal link ${href}`);
  }
  // Images
  for (const m of html.matchAll(/<img\b([^>]*)>/g)) {
    if (!/\balt="[^"]+"/.test(m[1])) fail(`${f}: <img> without alt`);
    const src = (m[1].match(/src="([^"]*)"/) || [])[1];
    if (src && src.startsWith("/") && !existsSync(join(OUT, src.replace(/^\//, "")))) fail(`${f}: missing image ${src}`);
  }
  if (/\[PLACEHOLDER/.test(html)) placeholderPages.push(f);
  if (/—/.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) warn(`${f}: contains an em dash`);
  if (/countdown|only \d+ left|limited time/i.test(html)) warn(`${f}: possible urgency wording`);
}

for (const [t, fs] of titles) if (fs.length > 1) fail(`duplicate title "${t}": ${fs.join(", ")}`);
for (const [d, fs] of descs) if (fs.length > 1) fail(`duplicate description: ${fs.join(", ")}`);

// Sitemap
if (!existsSync(join(OUT, "sitemap.xml"))) fail("missing sitemap.xml");
else {
  const sm = readFileSync(join(OUT, "sitemap.xml"), "utf8");
  const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const expected = htmlFiles.filter((f) => f !== "404.html" && !noindexPages.has(f)).map((f) => (f === "index.html" ? SITE : `${SITE}/${f.replace(/\.html$/, "")}`));
  for (const e of expected) if (!locs.includes(e)) fail(`sitemap missing ${e}`);
  for (const l of locs) {
    if (!l.startsWith(SITE)) fail(`sitemap URL on wrong host: ${l}`);
    if (!expected.includes(l)) fail(`sitemap lists a URL with no page: ${l}`);
  }
  if (new Set(locs).size !== locs.length) fail("sitemap has duplicate URLs");
}
if (!existsSync(join(OUT, "robots.txt"))) fail("missing robots.txt");
else if (!readFileSync(join(OUT, "robots.txt"), "utf8").includes(`${SITE}/sitemap.xml`)) fail("robots.txt lacks sitemap line");

// vercel.json redirects must target existing pages
try {
  const v = JSON.parse(readFileSync("vercel.json", "utf8"));
  for (const r of v.redirects || []) if (!resolves(r.destination)) fail(`vercel redirect target missing: ${r.destination}`);
} catch (e) {
  fail("vercel.json invalid: " + e.message);
}

console.log(`Pages checked: ${pageCount} (+404). Affiliate links found: ${affiliateLinks}.`);
if (placeholderPages.length) console.log(`PLACEHOLDERS present on: ${placeholderPages.join(", ")} (owner must supply real details before publishing)`);
if (warns.length) console.log("\nWARNINGS:\n" + warns.map((w) => " - " + w).join("\n"));
if (fails.length) {
  console.log("\nFAILURES:\n" + fails.map((w) => " - " + w).join("\n"));
  process.exit(1);
}
console.log("\nAll verification checks passed.");
