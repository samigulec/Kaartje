import { describe, expect, it } from "vitest";
import { CATEGORY_IDS } from "@/data/categories";
import { PRODUCTS, slugify } from "@/data/products";
import {
  browseHref,
  buildQueryString,
  CATALOG_SLUGS,
  catalogFilter,
  catalogPath,
  DEFAULT_VIEW,
  parseViewParams,
  resolveCatalogSlug,
  searchHref,
} from "../routes";

const params = (qs: string) => parseViewParams(new URLSearchParams(qs));

describe("catalog slugs", () => {
  it("resolves every slug and round-trips the path", () => {
    expect(CATALOG_SLUGS).toHaveLength(CATEGORY_IDS.length + 2);
    for (const slug of CATALOG_SLUGS) {
      const page = resolveCatalogSlug(slug);
      expect(page).not.toBeNull();
      expect(catalogPath(page!)).toBe(`/${slug}`);
    }
  });
  it("maps the Dutch routes", () => {
    expect(resolveCatalogSlug("trouwkaarten")).toEqual({ kind: "category", cat: "wedding" });
    expect(resolveCatalogSlug("kina-uitnodigingen")).toEqual({ kind: "category", cat: "kina" });
    expect(resolveCatalogSlug("sets")).toEqual({ kind: "sets" });
    expect(resolveCatalogSlug("alle-modellen")).toEqual({ kind: "all" });
    expect(resolveCatalogSlug("bestaat-niet")).toBeNull();
    expect(resolveCatalogSlug("zoeken")).toBeNull();
  });
});

describe("query parameters", () => {
  it("parses known values and ignores unknown ones", () => {
    expect(params("stijl=goudfolie&sort=prijs-op")).toEqual({ ...DEFAULT_VIEW, style: "foil", sort: "asc" });
    expect(params("groep=bruiloft-verloving&sort=prijs-af")).toEqual({ ...DEFAULT_VIEW, group: "g_wed", sort: "desc" });
    expect(params("q=lune&categorie=tafelkaartjes")).toEqual({ ...DEFAULT_VIEW, query: "lune", category: "place" });
    expect(params("stijl=paars&sort=random&groep=x")).toEqual(DEFAULT_VIEW);
  });
  it("builds query strings without defaults, round-trip", () => {
    expect(buildQueryString(DEFAULT_VIEW)).toBe("");
    expect(buildQueryString({ style: "seal", sort: "rec" })).toBe("?stijl=lakzegel");
    const view = { query: "ayla goud", group: "tables", category: "std", style: "minimal", sort: "desc" } as const;
    const qs = buildQueryString(view);
    expect(qs).toBe("?q=ayla+goud&groep=tafel-programma&categorie=save-the-date&stijl=minimalistisch&sort=prijs-af");
    expect(params(qs.slice(1))).toEqual(view);
  });
});

describe("browseHref", () => {
  it("links categories, sets, groups and favourites", () => {
    expect(browseHref("wedding")).toBe("/trouwkaarten");
    expect(browseHref("set")).toBe("/sets");
    expect(browseHref("all", { style: "foil" })).toBe("/alle-modellen?stijl=goudfolie");
    expect(browseHref("favs")).toBe("/favorieten");
    expect(browseHref("invites")).toBe("/alle-modellen?groep=uitnodigingen");
    expect(browseHref("g_kina", { sort: "asc" })).toBe("/alle-modellen?groep=kina-vrijgezellen&sort=prijs-op");
    expect(browseHref("g_bday")).toBe("/verjaardagsuitnodigingen");
    expect(browseHref("g_tbl")).toBe(browseHref("tables"));
    expect(searchHref(" lune ")).toBe("/zoeken?q=lune");
  });
  it("derives the filter of a catalog page", () => {
    expect(catalogFilter({ kind: "category", cat: "bday" }, DEFAULT_VIEW)).toBe("bday");
    expect(catalogFilter({ kind: "sets" }, { group: "g_wed" })).toBe("set");
    expect(catalogFilter({ kind: "all" }, { group: "g_wed" })).toBe("g_wed");
    expect(catalogFilter({ kind: "all" }, DEFAULT_VIEW)).toBe("all");
  });
});

describe("product slugs", () => {
  it("are unique within a category", () => {
    for (const cat of CATEGORY_IDS) {
      const slugs = PRODUCTS.filter((p) => p.cat === cat).map((p) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
  it("slugify strips diacritics and the dotless i", () => {
    expect(slugify("Kına Avond")).toBe("kina-avond");
    expect(slugify("  Café   Één ")).toBe("cafe-een");
  });
});
