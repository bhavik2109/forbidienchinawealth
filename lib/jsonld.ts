import { SITE_NAME, SITE_URL, PUBLISHED_ON } from "./site";
import type { PageData } from "./pages";

export const urlFor = (slug: string) => (slug ? `${SITE_URL}/${slug}` : SITE_URL);
const OG = `${SITE_URL}/images/og-image.png`;

export const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/favicon.svg`,
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function schemaFor(p: PageData): object[] {
  const out: object[] = [];
  if (p.slug === "") out.push({ "@context": "https://schema.org", ...organization }, website);
  if (p.slug !== "") {
    out.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: p.crumb, item: urlFor(p.slug) },
      ],
    });
  }
  if (p.kind === "content" && p.slug !== "") {
    out.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.h1,
      description: p.description,
      image: [OG],
      datePublished: PUBLISHED_ON,
      dateModified: PUBLISHED_ON,
      mainEntityOfPage: urlFor(p.slug),
      inLanguage: "en",
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    });
  }
  return out;
}
