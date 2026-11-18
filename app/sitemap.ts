import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
import { urlFor } from "@/lib/jsonld";
import { PUBLISHED_ON } from "@/lib/site";

export const dynamic = "force-static";

// Only canonical, indexable URLs. Google ignores priority/changefreq, so they are omitted.
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.filter((p) => !p.noindex).map((p) => ({ url: urlFor(p.slug), lastModified: PUBLISHED_ON }));
}
