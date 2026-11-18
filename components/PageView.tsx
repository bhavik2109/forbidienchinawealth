import type { ReactNode } from "react";
import type { Metadata } from "next";
import { pageBySlug, type PageData } from "@/lib/pages";
import { schemaFor, urlFor } from "@/lib/jsonld";
import { CtaBox, CtaLink } from "./Cta";
import { StickyCta } from "./StickyCta";
import { SITE_NAME, SITE_URL, VERIFIED_ON } from "@/lib/site";

export function metaFor(p: PageData): Metadata {
  const url = urlFor(p.slug);
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: p.kind === "content" && p.slug ? "article" : "website",
      url,
      title: p.title,
      description: p.description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: `${SITE_URL}/images/og-image.png`, width: 1200, height: 630, alt: "Forbidden China Wealth independent research" }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [`${SITE_URL}/images/og-image.png`] },
    robots: p.noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

const strip = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Adds data-label to <td> cells of tables that have a <thead>, so phones can show them as labelled cards. */
function labelTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (m, inner: string) => {
    const th = /<thead>([\s\S]*?)<\/thead>/.exec(inner);
    if (!th) return m;
    const labels = [...th[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => strip(x[1]));
    return m.replace(/<tr>([\s\S]*?)<\/tr>/g, (row) => {
      if (/<th(?![^>]*scope="row")[^>]*>/.test(row)) return row; // header row
      let i = -1;
      return row.replace(/<t([dh])([^>]*)>/g, (c, t: string, a: string) => {
        i++;
        return t === "d" && labels[i] ? `<td data-label="${esc(labels[i])}"${a}>` : c;
      });
    });
  });
}

function Faqs({ p }: { p: PageData }) {
  if (!p.faqs?.length) return null;
  return (
    <section className="faq" aria-labelledby="faq-h">
      <h2 id="faq-h">Frequently asked questions</h2>
      {p.faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <div className="ans" dangerouslySetInnerHTML={{ __html: `<p>${f.a}</p>` }} />
        </details>
      ))}
    </section>
  );
}

function Hero({ p, source }: { p: PageData; source: string }) {
  const isHome = p.slug === "";
  return (
    <section className="hero">
      <div className={isHome ? "wrap" : "measure"} style={isHome ? undefined : { maxWidth: 900 }}>
        {isHome ? (
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">{p.eyebrow}</span>
              <h1>{p.h1}</h1>
              <p className="lede">{p.lede}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row" style={{ alignItems: "flex-start" }}>
                <a href="/forbidden-china-wealth-review" className="btn-cta">
                  Read our complete review
                </a>
                <CtaLink location="hero" source={source} label="Explore the official program" className="btn-ghost" />
              </div>
              <p className="meta" style={{ textAlign: "left" }}>
                The second button is an affiliate link to the seller&apos;s own website.
              </p>
            </div>
            <div
              className="hero-art"
              role="img"
              aria-label="Illustration of a sound wave passing through headphones with gold coins, representing an audio wealth-mindset program"
            />
          </div>
        ) : (
          <>
            <nav aria-label="Breadcrumb" className="crumbs">
              <a href="/">Home</a> / <span aria-current="page">{p.crumb}</span>
            </nav>
            <span className="eyebrow">{p.eyebrow}</span>
            <h1>{p.h1}</h1>
            <p className="lede">{p.lede}</p>
            {p.kind === "content" && (
              <p className="meta">Seller facts checked {VERIFIED_ON}. Affiliate disclosure at the top of the page and beside each button.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export function PageView({ p }: { p: PageData }) {
  const source = p.slug || "home";
  const related = (p.related ?? []).map((s) => pageBySlug(s)).filter(Boolean) as PageData[];

  // Split the body into sections at each <h2>, alternating white and cream like the vendor pages.
  const blocks: ReactNode[][] = [[]];
  const cur = () => blocks[blocks.length - 1];
  const next = () => {
    if (cur().length) blocks.push([]);
  };
  let ctaIndex = 0;
  let faqPlaced = false;
  p.body.split(/(<!--CTA-->|<!--FAQ-->)/).forEach((seg, i) => {
    if (seg === "<!--CTA-->") {
      cur().push(<CtaBox key={`c${i}`} source={source} index={++ctaIndex} />);
    } else if (seg === "<!--FAQ-->") {
      faqPlaced = true;
      next();
      cur().push(<Faqs key={`f${i}`} p={p} />);
    } else {
      labelTables(seg)
        .split(/(?=<h2[\s>])/)
        .filter((x) => x.trim())
        .forEach((piece, j) => {
          if (piece.startsWith("<h2")) next();
          cur().push(<div key={`h${i}-${j}`} dangerouslySetInnerHTML={{ __html: piece }} />);
        });
    }
  });
  if (!faqPlaced && p.faqs?.length) {
    next();
    cur().push(<Faqs key="faq-end" p={p} />);
  }
  if (related.length) {
    next();
    cur().push(
      <section key="rel" aria-labelledby="rel-h">
        <h2 id="rel-h">Related reading</h2>
        <ul>
          {related.map((r) => (
            <li key={r.slug}>
              <a href={`/${r.slug}`}>{r.h1}</a>
            </li>
          ))}
        </ul>
      </section>,
    );
  }

  return (
    <>
      {schemaFor(p).map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <main id="main">
        <Hero p={p} source={source} />
        {blocks
          .filter((b) => b.length)
          .map((b, i) => (
            <section key={i} className={`sec ${i % 2 === 0 ? "sec-white" : "sec-cream"}`}>
              <div className="measure prose">{b}</div>
            </section>
          ))}
      </main>
      <StickyCta source={source} />
    </>
  );
}
