import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { CATALOG_SLUGS, productPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

/** Homepage + alle catalogus- en productpagina's. /zoeken en /favorieten zijn noindex en staan er niet in. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...CATALOG_SLUGS.map((slug) => ({
      url: absoluteUrl(`/${slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...PRODUCTS.map((p) => ({
      url: absoluteUrl(productPath(p)),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
