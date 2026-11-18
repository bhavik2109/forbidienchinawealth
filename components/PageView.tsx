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
    robots: { index: true, follow: true },
  };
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

export function PageView({ p }: { p: PageData }) {
  const source = p.slug || "home";
  const segments = p.body.split(/(<!--CTA-->|<!--FAQ-->)/);
  let ctaIndex = 0;
  let faqPlaced = false;
  const isHome = p.slug === "";
  const related = (p.related ?? []).map((s) => pageBySlug(s)).filter(Boolean) as PageData[];

  return (
    <>
      {schemaFor(p).map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <main id="main">
        {isHome ? (
          <section className="bg-navy text-white">
            <div className="wrap grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gold-light">{p.eyebrow}</p>
                <h1 className="mt-3 !text-white text-4xl md:text-5xl">{p.h1}</h1>
                <p className="mt-4 text-lg text-slate-200">{p.lede}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="/forbidden-china-wealth-review" className="btn-cta">
                    Read our complete review
                  </a>
                  <CtaLink location="hero" source={source} label="Explore Forbidden China Wealth" className="btn-ghost !border-gold-light !text-gold-light hover:!bg-gold-light hover:!text-navy" />
                </div>
                <p className="mt-3 text-xs text-slate-300">The second button is an affiliate link to the seller&apos;s own website.</p>
              </div>
              <div>
                <img src="/images/hero.svg" alt="Illustration of a sound wave passing through headphones with gold coins, representing an audio wealth-mindset program" width={851} height={498} className="w-full rounded-2xl shadow-2xl" fetchPriority="high" />
              </div>
            </div>
          </section>
        ) : (
          <section className="border-b border-line bg-white">
            <div className="narrow py-8 md:py-10">
              <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
                <a href="/">Home</a> / <span aria-current="page">{p.crumb}</span>
              </nav>
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-deep">{p.eyebrow}</p>
              <h1 className="mt-2 text-3xl md:text-4xl">{p.h1}</h1>
              <p className="mt-3 text-lg text-muted">{p.lede}</p>
              {p.kind === "content" && (
                <p className="mt-3 text-xs text-muted">
                  Seller facts checked {VERIFIED_ON}. {p.slug !== "forbidden-china-wealth-faq" ? "Affiliate disclosure at the top of this page and beside each button." : ""}
                </p>
              )}
            </div>
          </section>
        )}
        <div className={`${isHome ? "wrap" : "narrow"} prose py-10`}>
          {segments.map((seg, i) => {
            if (seg === "<!--CTA-->") return <CtaBox key={i} source={source} index={++ctaIndex} />;
            if (seg === "<!--FAQ-->") {
              faqPlaced = true;
              return <Faqs key={i} p={p} />;
            }
            return <div key={i} dangerouslySetInnerHTML={{ __html: seg }} />;
          })}
          {!faqPlaced && <Faqs p={p} />}
          {related.length > 0 && (
            <section aria-labelledby="rel-h" className="mt-10">
              <h2 id="rel-h">Related reading</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <a href={`/${r.slug}`}>{r.h1}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <StickyCta source={source} />
    </>
  );
}

