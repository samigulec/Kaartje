import { isTableCategory, ROWS } from "@/data/categories";
import type { CategoryId, Product, RowId, StyleId } from "@/data/types";
import { LOCALE, t, type Dictionary } from "@/i18n";
import { getFromPrice } from "./price";

/*
 * Filteren, zoeken en sorteren van de catalogus (pure functies).
 * De weergave-status (`BrowseState`) is zo opgezet dat hij later 1-op-1
 * naar een route + query (bv. /trouwkaarten?stijl=goudfolie&sort=prijs-op) kan.
 */

export type BrowseFilter =
  | "home"
  | "all"
  | "set"
  | "favs"
  | "invites"
  | "tables"
  | RowId
  | CategoryId;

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
    case "home":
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
  const row = ROWS.find((r) => r.id === filter);
  if (row) return row.cats.includes(product.cat);
  return product.cat === filter;
}

/** Tekst waarin gezocht wordt: naam, categorie, stijl en label. */
export function searchHaystack(product: Product, dict: Dictionary = t): string {
  return normalizeText(
    [
      product.name,
      dict.categories[product.cat],
      dict.styles[product.style],
      dict.productTags[product.id as keyof Dictionary["productTags"]] ?? "",
    ].join(" "),
  );
}

/** Alle woorden moeten voorkomen (AND). Lege zoekopdracht = alles. */
export function matchesQuery(product: Product, query: string, dict: Dictionary = t): boolean {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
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

/** Homepage tonen = filter "home" en geen zoekopdracht. */
export function isHomeView(state: Pick<BrowseState, "filter" | "query">): boolean {
  return state.filter === "home" && normalizeText(state.query) === "";
}

export function getResultsTitle(state: Pick<BrowseState, "filter" | "query">, dict: Dictionary = t): string {
  const q = state.query.trim();
  if (q) return `${dict.searchFor}: “${q}”`;
  switch (state.filter) {
    case "home":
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
  if (state.filter in dict.rows) return dict.rows[state.filter as RowId].title;
  return dict.categories[state.filter as CategoryId];
}
