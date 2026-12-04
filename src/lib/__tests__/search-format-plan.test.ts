import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { fill, formatPrice } from "../format";
import { buildPlan, daysUntil, formatLongDate, parseIsoDate } from "../plan";
import { getResultsTitle, matchesQuery, selectProducts, type BrowseState } from "../search";

const base: BrowseState = { filter: "all", style: "all", sort: "rec", query: "" };
const ids = (s: Partial<BrowseState>, favs: string[] = []) =>
  selectProducts(PRODUCTS, { ...base, ...s }, favs).map((p) => p.id);

describe("formatPrice", () => {
  it("formats cents as €x,xx", () => {
    expect(formatPrice(130)).toBe("€1,30");
    expect(formatPrice(5)).toBe("€0,05");
    expect(formatPrice(21_000)).toBe("€210,00");
    expect(formatPrice(123_456)).toBe("€1.234,56");
    expect(formatPrice(1_234_567_89)).toBe("€1.234.567,89");
  });
});

describe("fill", () => {
  it("replaces placeholders", () => {
    expect(fill("Minimaal {n} stuks", { n: 50 })).toBe("Minimaal 50 stuks");
    expect(fill("{a} {b}", { a: 1 })).toBe("1 {b}");
  });
});

describe("search", () => {
  it("matches name, category, style and tag, case-insensitive", () => {
    expect(ids({ query: "AYLA" })).toEqual(["ayla", "ayla-mk", "ayla-pr"]);
    expect(ids({ query: "kına" })).toEqual(["hira", "nar"]);
    expect(ids({ query: "kina" })).toEqual(["hira", "nar"]);
    expect(ids({ query: "geschept" })).toEqual(["dila", "nora", "nora-mk", "nora-pr"]);
    expect(ids({ query: "goudfolie" })).toContain("zen");
    expect(ids({ query: "confetti" })).toEqual(["lila"]);
  });
  it("requires all words (AND)", () => {
    expect(ids({ query: "lune tafelkaartjes" })).toEqual(["lune-mk"]);
    expect(ids({ query: "lune bestaatniet" })).toEqual([]);
  });
  it("finds synonyms and Dutch page names", () => {
    expect(ids({ query: "trouwkaarten" })).toEqual(["ayla", "lune", "dila", "mina", "eda"]);
    expect(ids({ query: "huwelijk goud" })).toEqual(["ayla"]);
    expect(ids({ query: "henna" })).toEqual(["hira", "nar"]);
    expect(ids({ query: "katoenpapier" })).toEqual(["dila", "nora", "nora-mk", "nora-pr"]);
    expect(ids({ query: "naamkaartje" })).toEqual(["ayla-mk", "nora-mk", "sera-mk", "lune-mk"]);
  });
  it("ignores filler words and finds long-tail NL terms", () => {
    expect(ids({ query: "trouwkaart met lint" })).toEqual(["dila"]);
    expect(ids({ query: "trouwkaarten handgeschept papier met strik" })).toEqual(["dila"]);
    expect(ids({ query: "transparante trouwkaarten" })).toEqual(["lune"]);
    expect(ids({ query: "naamkaartjes bruiloft" })).toEqual(["ayla-mk", "nora-mk", "sera-mk", "lune-mk"]);
    expect(ids({ query: "menukaart bruiloft" })).toEqual(["ayla-pr", "nora-pr", "lune-mn"]);
    expect(ids({ query: "henna avond uitnodiging" })).toEqual(["hira", "nar"]);
    expect(ids({ query: "tweetalige trouwkaart" })).toEqual(["ayla", "lune", "dila", "mina", "eda"]);
    expect(ids({ query: "uitnodiging 30 jaar" })).toEqual(["nova"]);
    // Alleen vulwoorden: dan wordt er gewoon op gezocht.
    expect(ids({ query: "met" })).toEqual(ids({ query: "met lakzegel" }));
  });
  it("treats whitespace-only queries as empty", () => {
    expect(matchesQuery(PRODUCTS[0], "   ")).toBe(true);
  });
});

describe("filters", () => {
  it("filters by category, row, set, invites, tables and favourites", () => {
    expect(ids({ filter: "bday" })).toEqual(["nova", "pia", "zen"]);
    expect(ids({ filter: "g_kina" })).toEqual(["hira", "nar", "bella", "lila"]);
    expect(ids({ filter: "set" })).toEqual([
      "ayla",
      "lune",
      "nora",
      "sera",
      "ayla-mk",
      "nora-mk",
      "sera-mk",
      "lune-mk",
      "ayla-pr",
      "nora-pr",
      "lune-mn",
    ]);
    expect(ids({ filter: "tables" })).toHaveLength(7);
    expect(ids({ filter: "invites" })).toHaveLength(17);
    expect(ids({ filter: "favs" }, ["zen", "ada"])).toEqual(["ada", "zen"]);
  });
  it("combines with style", () => {
    expect(ids({ filter: "wedding", style: "seal" })).toEqual(["mina"]);
    expect(ids({ filter: "engage", style: "cotton" })).toEqual(["nora"]);
  });
  it("sorts by from price", () => {
    const asc = selectProducts(PRODUCTS, { ...base, filter: "wedding", sort: "asc" }, []).map((p) => p.id);
    expect(asc).toEqual(["eda", "ayla", "mina", "dila", "lune"]);
    const desc = selectProducts(PRODUCTS, { ...base, filter: "wedding", sort: "desc" }, []).map((p) => p.id);
    expect(desc).toEqual(["lune", "dila", "mina", "ayla", "eda"]);
  });
});

describe("title", () => {
  it("builds titles", () => {
    expect(getResultsTitle({ filter: "all", query: " lune " })).toBe("Zoeken: “lune”");
    expect(getResultsTitle({ filter: "all", query: "" })).toBe("Alle modellen");
    expect(getResultsTitle({ filter: "g_wed", query: "" })).toBe("Bruiloft & verloving");
    expect(getResultsTitle({ filter: "kina", query: "" })).toBe("Kına- & henna-avond uitnodigingen");
    expect(getResultsTitle({ filter: "favs", query: "" })).toBe("Je favorieten");
  });
});

describe("planner", () => {
  const today = Date.UTC(2026, 11, 4, 12);
  it("rejects invalid dates", () => {
    expect(parseIsoDate("")).toBeNull();
    expect(parseIsoDate("2027-13-45")).toBeNull();
    expect(buildPlan("", today).every((s) => s.date === null && !s.past)).toBe(true);
  });
  it("computes step dates and past steps", () => {
    const plan = buildPlan("2027-06-12", today);
    expect(formatLongDate(plan[0].date!)).toBe("12 december 2026");
    expect(plan.map((s) => s.past)).toEqual([false, false, false, false, false]);
    const soon = buildPlan("2027-02-01", today);
    expect(soon.map((s) => s.past)).toEqual([true, true, false, false, false]);
  });
  it("counts days left", () => {
    expect(daysUntil("2027-06-12", today)).toBe(190);
    expect(daysUntil("nope", today)).toBeNull();
  });
});
