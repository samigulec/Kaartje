import type { MetadataRoute } from "next";
import { CATALOG_SLUGS } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

/** Homepage + alle catalogus-pagina's. /zoeken en /favorieten zijn noindex en staan er niet in. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...CATALOG_SLUGS.map((slug) => ({
      url: absoluteUrl(`/${slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
