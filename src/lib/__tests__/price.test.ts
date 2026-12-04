import { describe, expect, it } from "vitest";
import { PRICE_TYPES } from "@/data/pricing";
import { getProduct } from "@/data/products";
import {
  calculateQuote,
  getAddonLines,
  getAddonUnit,
  getDiscount,
  getFromPrice,
  getMinQty,
  getPriceTypeId,
  getTierIndex,
  getUnitBase,
  isAddonIncluded,
  normalizeQty,
} from "../price";

const ayla = getProduct("ayla"); // wedding · foil · +45
const mina = getProduct("mina"); // wedding · seal · +60
const sera = getProduct("sera"); // std · minimal · +0
const aylaPlace = getProduct("ayla-mk"); // place · foil · +10
const luneMenu = getProduct("lune-mn"); // program · acetate · +35

describe("category → price type", () => {
  it("maps invitation categories to invite", () => {
    for (const cat of ["wedding", "engage", "kina", "bday", "bach", "std"] as const) {
      expect(getPriceTypeId(cat)).toBe("invite");
    }
  });
  it("maps place and program", () => {
    expect(getPriceTypeId("place")).toBe("place");
    expect(getPriceTypeId("program")).toBe("program");
  });
});

describe("minimum quantity", () => {
  it("is 50 for invitations and 20 for the others", () => {
    expect(getMinQty(PRICE_TYPES.invite)).toBe(50);
    expect(getMinQty(PRICE_TYPES.place)).toBe(20);
    expect(getMinQty(PRICE_TYPES.program)).toBe(20);
  });
  it("pulls lower quantities up to the minimum", () => {
    expect(normalizeQty(PRICE_TYPES.invite, 10)).toBe(50);
    expect(normalizeQty(PRICE_TYPES.place, 0)).toBe(20);
    expect(normalizeQty(PRICE_TYPES.invite, Number.NaN)).toBe(50);
    expect(normalizeQty(PRICE_TYPES.invite, 120)).toBe(120);
  });
});

describe("tiers", () => {
  it("picks the highest tier whose min ≤ qty", () => {
    const inv = PRICE_TYPES.invite;
    expect(getTierIndex(inv, 50)).toBe(0);
    expect(getTierIndex(inv, 99)).toBe(0);
    expect(getTierIndex(inv, 100)).toBe(1);
    expect(getTierIndex(inv, 299)).toBe(2);
    expect(getTierIndex(inv, 500)).toBe(4);
    expect(getTierIndex(inv, 10_000)).toBe(4);
  });
  it("unit base = tier base + model add", () => {
    expect(getUnitBase(ayla, 100)).toBe(130 + 45);
    expect(getUnitBase(ayla, 20)).toBe(160 + 45); // pulled up to 50
    expect(getUnitBase(aylaPlace, 20)).toBe(90 + 10);
    expect(getUnitBase(luneMenu, 300)).toBe(72 + 35);
  });
});

describe("from price (cards)", () => {
  it("uses the 2nd tier", () => {
    expect(getFromPrice(ayla)).toBe(175); // €1,75
    expect(getFromPrice(sera)).toBe(130);
    expect(getFromPrice(aylaPlace)).toBe(80);
    expect(getFromPrice(luneMenu)).toBe(145);
  });
});

describe("addons", () => {
  it("only offers the addons of the product type", () => {
    expect(getAddonLines(ayla, {}).map((a) => a.id)).toEqual(["env", "seal", "ribbon", "label"]);
    expect(getAddonLines(aylaPlace, {}).map((a) => a.id)).toEqual(["foilname", "stand"]);
    expect(getAddonLines(luneMenu, {}).map((a) => a.id)).toEqual(["ribbon", "vellum"]);
  });
  it("sums selected addons per piece", () => {
    expect(getAddonUnit(ayla, { env: true })).toBe(35);
    expect(getAddonUnit(ayla, { env: true, seal: true, label: true })).toBe(35 + 45 + 15);
  });
  it("ignores addons that belong to another type", () => {
    expect(getAddonUnit(aylaPlace, { env: true, stand: true })).toBe(40);
  });
  it("includes the lakzegel for seal-style models at no cost", () => {
    expect(isAddonIncluded(mina, "seal")).toBe(true);
    expect(isAddonIncluded(ayla, "seal")).toBe(false);
    const seal = getAddonLines(mina, {}).find((a) => a.id === "seal");
    expect(seal).toMatchObject({ on: true, included: true });
    expect(getAddonUnit(mina, {})).toBe(0);
    expect(getAddonUnit(mina, { seal: false, env: true })).toBe(35);
  });
});

describe("discount", () => {
  it("is 10% rounded to whole cents, only when applied", () => {
    expect(getDiscount(17_500, false)).toBe(0);
    expect(getDiscount(17_500, true)).toBe(1_750);
    expect(getDiscount(1_005, true)).toBe(101); // 100,5 → 101
  });
});

describe("calculateQuote", () => {
  it("matches the design's default state (Ayla, 100, envelope)", () => {
    const q = calculateQuote({ product: ayla, qty: 100, addons: { env: true }, promoApplied: false });
    expect(q).toMatchObject({
      qty: 100,
      minQty: 50,
      tierIndex: 1,
      unitBase: 175,
      addonUnit: 35,
      unit: 210,
      baseTotal: 17_500,
      addonTotal: 3_500,
      gross: 21_000,
      discount: 0,
      total: 21_000,
      savings: 3_000, // (160 − 130) × 100
    });
  });
  it("applies WELKOM10 to the total", () => {
    const q = calculateQuote({ product: ayla, qty: 100, addons: { env: true }, promoApplied: true });
    expect(q.discount).toBe(2_100);
    expect(q.total).toBe(18_900);
  });
  it("has no savings in the first tier", () => {
    const q = calculateQuote({ product: sera, qty: 60, addons: {}, promoApplied: false });
    expect(q.savings).toBe(0);
    expect(q.total).toBe(160 * 60);
  });
  it("normalizes qty below the minimum", () => {
    const q = calculateQuote({ product: aylaPlace, qty: 5, addons: { stand: true }, promoApplied: false });
    expect(q.qty).toBe(20);
    expect(q.total).toBe((100 + 40) * 20);
  });
  it("keeps everything in integer cents", () => {
    const q = calculateQuote({ product: luneMenu, qty: 230, addons: { ribbon: true, vellum: true }, promoApplied: true });
    for (const v of Object.values(q)) expect(Number.isInteger(v)).toBe(true);
  });
});
