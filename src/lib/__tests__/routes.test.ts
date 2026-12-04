import { describe, expect, it } from "vitest";
import { getCardPreset, getMonogram } from "@/data/cardTemplates";
import { CATEGORY_IDS } from "@/data/categories";
import { getProduct, getProductByCategoryAndSlug, getRelatedProducts, PRODUCTS, slugify } from "@/data/products";
import {
  browseHref,
  buildQueryString,
  CATALOG_SLUGS,
  catalogFilter,
  catalogPath,
  DEFAULT_VIEW,
  parseViewParams,
  productPath,
  resolveCatalogSlug,
  resolveCategorySlug,
  searchHref,
  styleLandingHref,
} from "../routes";
import { LANDING_IDS } from "@/data/landings";
import { landingFilter, matchesFilter } from "../search";

const params = (qs: string) => parseViewParams(new URLSearchParams(qs));

describe("catalog slugs", () => {
  it("resolves every slug and round-trips the path", () => {
    expect(CATALOG_SLUGS).toHaveLength(CATEGORY_IDS.length + LANDING_IDS.length + 2);
    expect(new Set(CATALOG_SLUGS).size).toBe(CATALOG_SLUGS.length);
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
    expect(resolveCatalogSlug("turkse-trouwkaarten")).toEqual({ kind: "landing", id: "turkish" });
    expect(resolveCatalogSlug("trouwkaarten-geschept-papier")).toEqual({ kind: "landing", id: "cotton" });
  });
  it("links style pills to a style landing when there is one", () => {
    expect(styleLandingHref("cotton", "wedding")).toBe("/trouwkaarten-geschept-papier");
    expect(styleLandingHref("seal", "wedding", "asc")).toBe("/trouwkaarten-met-lakzegel?sort=prijs-op");
    expect(styleLandingHref("foil", "wedding")).toBe("/trouwkaarten?stijl=goudfolie");
    expect(styleLandingHref("all", "wedding")).toBe("/trouwkaarten");
    expect(browseHref(landingFilter("turkish"))).toBe("/turkse-trouwkaarten");
  });
  it("selects the products of each landing", () => {
    const ids = (page: Parameters<typeof catalogFilter>[0]) =>
      PRODUCTS.filter((p) => matchesFilter(p, catalogFilter(page, DEFAULT_VIEW), [])).map((p) => p.id);
    expect(ids({ kind: "landing", id: "cotton" })).toEqual(["dila", "nora", "nora-mk", "nora-pr"]);
    expect(ids({ kind: "landing", id: "seal" })).toEqual(["mina", "defne", "nar"]);
    expect(ids({ kind: "landing", id: "acetate" })).toEqual(["lune", "lune-mk", "lune-mn"]);
    expect(ids({ kind: "landing", id: "turkish" })).toHaveLength(10);
  });
});

describe("query parameters", () => {
  it("parses known values and ignores unknown ones", () => {
    expect(params("stijl=goudfolie&sort=prijs-op")).toEqual({ ...DEFAULT_VIEW, style: "foil", sort: "asc" });
    expect(params("stijl=geschept-papier")).toEqual({ ...DEFAULT_VIEW, style: "cotton" });
    expect(params("groep=bruiloft-verloving&sort=prijs-af")).toEqual({ ...DEFAULT_VIEW, group: "g_wed", sort: "desc" });
    expect(params("q=lune&categorie=tafelkaartjes")).toEqual({ ...DEFAULT_VIEW, query: "lune", category: "place" });
    expect(params("stijl=paars&sort=random&groep=x")).toEqual(DEFAULT_VIEW);
  });
  it("builds query strings without defaults, round-trip", () => {
    expect(buildQueryString(DEFAULT_VIEW)).toBe("");
    expect(buildQueryString({ style: "seal", sort: "rec" })).toBe("?stijl=lakzegel");
    expect(buildQueryString({ style: "cotton", sort: "rec" })).toBe("?stijl=geschept-papier");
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

describe("product slugs, routes and templates", () => {
  it("are unique within a category and resolve back to the product", () => {
    for (const cat of CATEGORY_IDS) {
      const slugs = PRODUCTS.filter((p) => p.cat === cat).map((p) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
    const nora = getProduct("nora");
    expect(productPath(nora)).toBe("/verlovingskaarten/nora");
    expect(resolveCategorySlug("verlovingskaarten")).toBe("engage");
    expect(getProductByCategoryAndSlug("engage", "nora")?.id).toBe("nora");
    expect(getProductByCategoryAndSlug("wedding", "nora")).toBeNull();
  });
  it("returns matching set siblings for set models and related models otherwise", () => {
    const noraRelated = getRelatedProducts(getProduct("nora"));
    expect(noraRelated.isSet).toBe(true);
    expect(noraRelated.items.map((p) => p.id)).toEqual(["nora-mk", "nora-pr"]);

    const dilaRelated = getRelatedProducts(getProduct("dila"));
    expect(dilaRelated.isSet).toBe(false);
    expect(dilaRelated.items.length).toBeGreaterThan(0);
    expect(dilaRelated.items.every((p) => p.id !== "dila")).toBe(true);
  });
  it("builds NL/TR/EN presets and monograms", () => {
    const nora = getProduct("nora");
    expect(getCardPreset(nora, "tr").eyebrow).toBe("THE ENGAGEMENT OF");
    expect(getCardPreset(nora, "nl").eyebrow).toBe("WIJ ZIJN VERLOOFD");
    expect(getMonogram("Nesrin & Mahsum")).toBe("N & M");
    expect(getMonogram("İrem & Şahin")).toBe("İ & Ş");
  });
  it("slugify strips diacritics and the dotless i", () => {
    expect(slugify("Kına Avond")).toBe("kina-avond");
    expect(slugify("  Café   Één ")).toBe("cafe-een");
  });
});
