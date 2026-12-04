import { isTableCategory, ROWS } from "@/data/categories";
import { getLanding, type LandingId } from "@/data/landings";
import type { CategoryId, Product, RowId, StyleId } from "@/data/types";
import { LOCALE, t, type Dictionary } from "@/i18n";
import { getFromPrice } from "./price";

/*
 * Filteren, zoeken en sorteren van de catalogus (pure functies).
 * Welke weergave bij welke URL hoort staat in lib/routes.ts.
 */

export type BrowseFilter =
  | "all"
  | "set"
  | "favs"
  | "invites"
  | "tables"
  | RowId
  | CategoryId
  | LandingFilter;

/** Producten van een landingspagina (data/landings.ts). */
export type LandingFilter = `landing:${LandingId}`;

export function landingFilter(id: LandingId): LandingFilter {
  return `landing:${id}`;
}

export function isLandingFilter(filter: BrowseFilter): filter is LandingFilter {
  return filter.startsWith("landing:");
}

export type StyleFilter = "all" | StyleId;
export type SortOrder = "rec" | "asc" | "desc";

export interface BrowseState {
  filter: BrowseFilter;
  style: StyleFilter;
  sort: SortOrder;
  query: string;
}

export function normalizeText(s: string): string {
  return s
    .trim()
    .toLocaleLowerCase(LOCALE)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
}

export function matchesFilter(product: Product, filter: BrowseFilter, favorites: readonly string[]): boolean {
  switch (filter) {
    case "all":
      return true;
    case "set":
      return product.set;
    case "favs":
      return favorites.includes(product.id);
    case "invites":
      return !isTableCategory(product.cat);
    case "tables":
      return isTableCategory(product.cat);
  }
  if (isLandingFilter(filter)) {
    const landing = getLanding(filter.slice("landing:".length) as LandingId);
    return landing.cats.includes(product.cat) && (!landing.style || product.style === landing.style);
  }
  const row = ROWS.find((r) => r.id === filter);
  if (row) return row.cats.includes(product.cat);
  return product.cat === filter;
}

/** Tekst waarin gezocht wordt: naam, categorie, stijl, label en zoekwoorden (synoniemen). */
export function searchHaystack(product: Product, dict: Dictionary = t): string {
  return normalizeText(
    [
      product.name,
      dict.categories[product.cat],
      dict.seo.categories[product.cat].h1,
      dict.styles[product.style],
      dict.productTags[product.id as keyof Dictionary["productTags"]] ?? "",
      dict.searchKeywords.categories[product.cat],
      dict.searchKeywords.styles[product.style],
    ].join(" "),
  );
}

/** Zoekwoorden uit een zoekopdracht, zonder vulwoorden ("trouwkaart met lint" → ["trouwkaart", "lint"]). */
export function queryWords(query: string, dict: Dictionary = t): string[] {
  const stop = new Set(normalizeText(dict.searchKeywords.stopWords).split(/\s+/));
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w) => !stop.has(w));
  // Alleen vulwoorden ("met")? Dan gewoon op die woorden zoeken.
  return meaningful.length > 0 ? meaningful : words;
}

/** Alle woorden moeten voorkomen (AND). Lege zoekopdracht = alles. */
export function matchesQuery(product: Product, query: string, dict: Dictionary = t): boolean {
  const words = queryWords(query, dict);
  if (words.length === 0) return true;
  const hay = searchHaystack(product, dict);
  return words.every((w) => hay.includes(w));
}

export function selectProducts(
  products: readonly Product[],
  state: BrowseState,
  favorites: readonly string[],
  dict: Dictionary = t,
): Product[] {
  const list = products.filter(
    (p) =>
      matchesFilter(p, state.filter, favorites) &&
      matchesQuery(p, state.query, dict) &&
      (state.style === "all" || p.style === state.style),
  );
  if (state.sort === "asc") list.sort((a, b) => getFromPrice(a) - getFromPrice(b));
  if (state.sort === "desc") list.sort((a, b) => getFromPrice(b) - getFromPrice(a));
  return list;
}

export function getResultsTitle(state: Pick<BrowseState, "filter" | "query">, dict: Dictionary = t): string {
  const q = state.query.trim();
  if (q) return `${dict.searchFor}: “${q}”`;
  switch (state.filter) {
    case "all":
      return dict.allModels;
    case "set":
      return dict.sets;
    case "favs":
      return dict.favTitle;
    case "invites":
      return dict.invites;
    case "tables":
      return dict.tables;
  }
  if (isLandingFilter(state.filter)) return dict.seo.landings[state.filter.slice("landing:".length) as LandingId].h1;
  if (state.filter in dict.rows) return dict.rows[state.filter as RowId].title;
  return dict.seo.categories[state.filter as CategoryId].h1;
}
