import { getStyleLanding, type LandingId } from "@/data/landings";
import type { CategoryId, RowId, StyleId } from "@/data/types";
import { isLandingFilter, landingFilter, type BrowseFilter, type SortOrder, type StyleFilter } from "./search";

/*
 * URL-structuur van de catalogus (pure functies). Nederlandse slugs, omdat ze
 * zichtbaar zijn in de adresbalk en meetellen voor SEO.
 *
 *   /trouwkaarten …               één route per categorie
 *   /turkse-trouwkaarten …        landingspagina's (data/landings.ts)
 *   /sets, /alle-modellen         overzichten
 *   /alle-modellen?groep=…        groepen (rijen op de homepage, menu-kolommen)
 *   /zoeken?q=…, /favorieten      niet geïndexeerd
 *   ?stijl=goudfolie&sort=prijs-op  filter + sortering (canonical zonder query)
 */

export const ROUTES = {
  home: "/",
  sets: "/sets",
  all: "/alle-modellen",
  search: "/zoeken",
  favorites: "/favorieten",
  cart: "/winkelmand",
  thankYou: "/bedankt",
} as const;

export const CATEGORY_SLUGS: Record<CategoryId, string> = {
  wedding: "trouwkaarten",
  engage: "verlovingskaarten",
  kina: "kina-uitnodigingen",
  bday: "verjaardagsuitnodigingen",
  bach: "vrijgezellenfeest-uitnodigingen",
  std: "save-the-date",
  place: "tafelkaartjes",
  program: "programma-menukaarten",
};

export const LANDING_SLUGS: Record<LandingId, string> = {
  turkish: "turkse-trouwkaarten",
  cotton: "trouwkaarten-geschept-papier",
  seal: "trouwkaarten-met-lakzegel",
  acetate: "transparante-trouwkaarten",
};

export const STYLE_SLUGS: Record<StyleId, string> = {
  foil: "goudfolie",
  acetate: "acetaat",
  seal: "lakzegel",
  cotton: "geschept-papier",
  minimal: "minimalistisch",
};

export const SORT_SLUGS: Record<Exclude<SortOrder, "rec">, string> = {
  asc: "prijs-op",
  desc: "prijs-af",
};

/** Groepen die op /alle-modellen?groep=… getoond worden. */
export type GroupFilter = "g_wed" | "g_kina" | "invites" | "tables";

export const GROUP_SLUGS: Record<GroupFilter, string> = {
  g_wed: "bruiloft-verloving",
  g_kina: "kina-vrijgezellen",
  invites: "uitnodigingen",
  tables: "tafel-programma",
};

/** Query-parameters (Nederlands, zichtbaar in de URL). */
export const PARAM = {
  query: "q",
  group: "groep",
  category: "categorie",
  style: "stijl",
  sort: "sort",
} as const;

/** Pagina's onder /[categorie]. */
export type CatalogPage =
  | { kind: "category"; cat: CategoryId }
  | { kind: "landing"; id: LandingId }
  | { kind: "sets" }
  | { kind: "all" };

const SETS_SLUG = ROUTES.sets.slice(1);
const ALL_SLUG = ROUTES.all.slice(1);

/** Alle slugs voor /[categorie] (generateStaticParams, sitemap). */
export const CATALOG_SLUGS: readonly string[] = [
  ...Object.values(CATEGORY_SLUGS),
  ...Object.values(LANDING_SLUGS),
  SETS_SLUG,
  ALL_SLUG,
];

function invert<K extends string>(map: Record<K, string>): Map<string, K> {
  return new Map(Object.entries(map).map(([k, v]) => [v as string, k as K]));
}

const CATEGORY_BY_SLUG = invert(CATEGORY_SLUGS);
const LANDING_BY_SLUG = invert(LANDING_SLUGS);
const STYLE_BY_SLUG = invert(STYLE_SLUGS);
const SORT_BY_SLUG = invert(SORT_SLUGS);
const GROUP_BY_SLUG = invert(GROUP_SLUGS);

export function resolveCatalogSlug(slug: string): CatalogPage | null {
  if (slug === SETS_SLUG) return { kind: "sets" };
  if (slug === ALL_SLUG) return { kind: "all" };
  const landing = LANDING_BY_SLUG.get(slug);
  if (landing) return { kind: "landing", id: landing };
  const cat = CATEGORY_BY_SLUG.get(slug);
  return cat ? { kind: "category", cat } : null;
}

export function landingPath(id: LandingId): string {
  return `/${LANDING_SLUGS[id]}`;
}

/**
 * Link voor een stijl-pill buiten de eigen pagina: de stijl-landing als die er is,
 * anders de categorie met ?stijl=… ("Alle stijlen" = de categorie zelf).
 */
export function styleLandingHref(style: StyleFilter, fallbackCat: CategoryId, sort: SortOrder = "rec"): string {
  const landing = style === "all" ? null : getStyleLanding(style);
  if (landing) return landingPath(landing.id) + buildQueryString({ sort });
  return categoryPath(fallbackCat) + buildQueryString({ style, sort });
}

export function categoryPath(cat: CategoryId): string {
  return `/${CATEGORY_SLUGS[cat]}`;
}

export function productPath(product: { cat: CategoryId; slug: string }): string {
  return `${categoryPath(product.cat)}/${product.slug}`;
}

export function resolveCategorySlug(slug: string): CategoryId | null {
  return CATEGORY_BY_SLUG.get(slug) ?? null;
}

export function catalogPath(page: CatalogPage): string {
  if (page.kind === "sets") return ROUTES.sets;
  if (page.kind === "all") return ROUTES.all;
  if (page.kind === "landing") return landingPath(page.id);
  return categoryPath(page.cat);
}

/** Filter, zoekopdracht en weergave-opties zoals ze in de URL staan. */
export interface ViewParams {
  query: string;
  group: GroupFilter | null;
  category: CategoryId | null;
  style: StyleFilter;
  sort: SortOrder;
}

export const DEFAULT_VIEW: ViewParams = { query: "", group: null, category: null, style: "all", sort: "rec" };

type ParamSource = { get(name: string): string | null };

/** Leest de query-parameters; onbekende waarden worden genegeerd. */
export function parseViewParams(params: ParamSource): ViewParams {
  return {
    query: params.get(PARAM.query) ?? "",
    group: GROUP_BY_SLUG.get(params.get(PARAM.group) ?? "") ?? null,
    category: CATEGORY_BY_SLUG.get(params.get(PARAM.category) ?? "") ?? null,
    style: STYLE_BY_SLUG.get(params.get(PARAM.style) ?? "") ?? "all",
    sort: SORT_BY_SLUG.get(params.get(PARAM.sort) ?? "") ?? "rec",
  };
}

/** Bouwt "?q=…&groep=…" (vaste volgorde, standaardwaarden weggelaten). Leeg = "". */
export function buildQueryString(view: Partial<ViewParams>): string {
  const qs = new URLSearchParams();
  if (view.query?.trim()) qs.set(PARAM.query, view.query.trim());
  if (view.group) qs.set(PARAM.group, GROUP_SLUGS[view.group]);
  if (view.category) qs.set(PARAM.category, CATEGORY_SLUGS[view.category]);
  if (view.style && view.style !== "all") qs.set(PARAM.style, STYLE_SLUGS[view.style]);
  if (view.sort && view.sort !== "rec") qs.set(PARAM.sort, SORT_SLUGS[view.sort]);
  const s = qs.toString();
  return s ? `?${s}` : "";
}

/** Rij "Verjaardag" bevat één categorie: die linkt direct naar de categoriepagina. */
const ROW_TARGET: Record<RowId, BrowseFilter> = {
  g_wed: "g_wed",
  g_kina: "g_kina",
  g_bday: "bday",
  g_tbl: "tables",
};

/** URL van een productweergave (categorie, set, groep, favorieten …), met optioneel stijl en sortering. */
export function browseHref(filter: BrowseFilter, opts: { style?: StyleFilter; sort?: SortOrder } = {}): string {
  const target = filter in ROW_TARGET ? ROW_TARGET[filter as RowId] : filter;
  const view = { style: opts.style, sort: opts.sort };
  if (isLandingFilter(target)) return landingPath(target.slice("landing:".length) as LandingId) + buildQueryString(view);
  switch (target) {
    case "all":
      return ROUTES.all + buildQueryString(view);
    case "set":
      return ROUTES.sets + buildQueryString(view);
    case "favs":
      return ROUTES.favorites + buildQueryString(view);
    case "g_wed":
    case "g_kina":
    case "invites":
    case "tables":
      return ROUTES.all + buildQueryString({ ...view, group: target });
  }
  return categoryPath(target as CategoryId) + buildQueryString(view);
}

export function searchHref(query: string, view: Partial<Omit<ViewParams, "query">> = {}): string {
  return ROUTES.search + buildQueryString({ ...view, query });
}

/** Het filter dat bij een catalogus-pagina + query hoort. */
export function catalogFilter(page: CatalogPage, view: Pick<ViewParams, "group">): BrowseFilter {
  if (page.kind === "category") return page.cat;
  if (page.kind === "landing") return landingFilter(page.id);
  if (page.kind === "sets") return "set";
  return view.group ?? "all";
}
