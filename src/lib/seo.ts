import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { SITE } from "@/data/site";
import type { Product } from "@/data/types";
import { t, type Dictionary } from "@/i18n";
import { fill } from "./format";
import { getUnitPriceRange } from "./price";
import { catalogFilter, catalogPath, categoryPath, DEFAULT_VIEW, productPath, ROUTES, type CatalogPage } from "./routes";
import { matchesFilter } from "./search";

/*
 * SEO: paginateksten, metadata en JSON-LD (pure functies).
 * Absolute URL's komen uit SITE.siteUrl (placeholder tot het domein bekend is).
 */

export const BRAND = `${t.brandA}${t.brandB}`;

export interface PageSeo {
  /** <title> zonder " | merk". */
  title: string;
  h1: string;
  description: string;
}

export function getCatalogSeo(page: CatalogPage, dict: Dictionary = t): PageSeo {
  if (page.kind === "category") return dict.seo.categories[page.cat];
  if (page.kind === "sets") return { ...dict.seo.sets, h1: dict.sets };
  return { ...dict.seo.all, h1: dict.allModels };
}

export function getProductSeo(product: Product, dict: Dictionary = t): PageSeo {
  const catSeo = dict.seo.categories[product.cat];
  return {
    title: `${product.name} – ${catSeo.h1}`,
    h1: product.name,
    description: fill(dict.seo.productDescription, {
      model: product.name,
      cat: dict.categories[product.cat],
      style: dict.styles[product.style],
    }),
  };
}

/** Producten op een catalogus-pagina zonder filters uit de query (= wat in de statische HTML staat). */
export function getCatalogProducts(page: CatalogPage): Product[] {
  const filter = catalogFilter(page, DEFAULT_VIEW);
  return PRODUCTS.filter((p) => matchesFilter(p, filter, []));
}

export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE.siteUrl}/` : `${SITE.siteUrl}${path}`;
}

/** Metadata voor een pagina: title, description, canonical en Open Graph/Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title?: string;
  description?: string;
  path: string;
  index?: boolean;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "nl_NL",
      siteName: BRAND,
      url: path,
      title: title ? `${title} | ${BRAND}` : undefined,
      description,
    },
    twitter: { card: "summary_large_image", title: title ? `${title} | ${BRAND}` : undefined, description },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Bedrag in cent → "1.30" (schema.org verwacht een punt). */
export function schemaPrice(cents: number): string {
  return (cents / 100).toFixed(2);
}

type JsonLd = Record<string, unknown>;

export function productJsonLd(product: Product, dict: Dictionary = t): JsonLd {
  const { low, high } = getUnitPriceRange(product);
  const url = absoluteUrl(productPath(product));
  return {
    "@type": "Product",
    name: `${product.name} – ${dict.seo.categories[product.cat].h1}`,
    url,
    category: dict.categories[product.cat],
    description: dict.productTags[product.id as keyof Dictionary["productTags"]],
    brand: { "@type": "Brand", name: BRAND },
    // Let op: prijzen zijn nog voorbeelden (data/pricing.ts).
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: schemaPrice(low),
      highPrice: schemaPrice(high),
      url,
    },
  };
}

export function itemListJsonLd(name: string, products: readonly Product[], dict: Dictionary = t): JsonLd {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: productJsonLd(p, dict) })),
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** JSON-LD voor een catalogus-pagina: CollectionPage + ItemList + BreadcrumbList. */
export function catalogJsonLd(page: CatalogPage, dict: Dictionary = t): JsonLd {
  const seo = getCatalogSeo(page, dict);
  const path = catalogPath(page);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: seo.h1,
        description: seo.description,
        url: absoluteUrl(path),
        inLanguage: "nl-NL",
        mainEntity: itemListJsonLd(seo.h1, getCatalogProducts(page), dict),
      },
      breadcrumbJsonLd([
        { name: dict.home, path: ROUTES.home },
        { name: seo.h1, path },
      ]),
    ],
  };
}

/** JSON-LD voor een productpagina: Product + BreadcrumbList. */
export function productPageJsonLd(product: Product, dict: Dictionary = t): JsonLd {
  const catSeo = dict.seo.categories[product.cat];
  const path = productPath(product);
  return {
    "@context": "https://schema.org",
    "@graph": [
      productJsonLd(product, dict),
      breadcrumbJsonLd([
        { name: dict.home, path: ROUTES.home },
        { name: catSeo.h1, path: categoryPath(product.cat) },
        { name: product.name, path },
      ]),
    ],
  };
}

/** JSON-LD voor de homepage: Organization + WebSite met zoekfunctie. */
export function homeJsonLd(dict: Dictionary = t): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.siteUrl}/#organization`,
        name: BRAND,
        url: absoluteUrl("/"),
        description: dict.ftTag,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.siteUrl}/#website`,
        name: BRAND,
        url: absoluteUrl("/"),
        inLanguage: "nl-NL",
        publisher: { "@id": `${SITE.siteUrl}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE.siteUrl}${ROUTES.search}?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

/** Veilig in een <script>-tag: "<" ge-escaped zodat "</script>" in tekst niet uitbreekt. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
