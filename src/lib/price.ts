import { getCategory } from "@/data/categories";
import { ADDON_PRICES, PRICE_TYPES } from "@/data/pricing";
import { PROMO } from "@/data/promo";
import type { AddonId, CategoryId, PriceType, PriceTypeId, Product } from "@/data/types";

/*
 * Prijslogica: pure functies, alle bedragen in cent.
 */

export function getPriceTypeId(cat: CategoryId): PriceTypeId {
  return getCategory(cat).type;
}

export function getPriceType(product: Product): PriceType {
  return PRICE_TYPES[getPriceTypeId(product.cat)];
}

/** Minimum aantal = `min` van de eerste staffel (uitnodiging 50, overige 20). */
export function getMinQty(type: PriceType): number {
  return type.tiers[0].min;
}

/** Aantallen onder het minimum worden naar het minimum getrokken. */
export function normalizeQty(type: PriceType, qty: number): number {
  const n = Number.isFinite(qty) ? Math.floor(qty) : 0;
  return Math.max(n, getMinQty(type));
}

/** Index van de hoogste staffel waarvan `min` ≤ aantal. */
export function getTierIndex(type: PriceType, qty: number): number {
  let index = 0;
  type.tiers.forEach((tier, i) => {
    if (qty >= tier.min) index = i;
  });
  return index;
}

/** Prijs per stuk zonder extra's: staffelprijs + meerprijs van het model. */
export function getUnitBase(product: Product, qty: number): number {
  const type = getPriceType(product);
  const q = normalizeQty(type, qty);
  return type.tiers[getTierIndex(type, q)].base + product.add;
}

/** "Vanaf"-prijs op productkaarten = prijs van de 2e staffel. */
export function getFromPrice(product: Product): number {
  const type = getPriceType(product);
  return type.tiers[1].base + product.add;
}

/** Laagste (grootste staffel) en hoogste (kleinste staffel) prijs per stuk, zonder extra's. */
export function getUnitPriceRange(product: Product): { low: number; high: number } {
  const units = getTierTable(product).map((r) => r.unit);
  return { low: Math.min(...units), high: Math.max(...units) };
}

/** Staffeltabel voor dit model (staffelprijs + meerprijs). */
export function getTierTable(product: Product): { min: number; unit: number }[] {
  return getPriceType(product).tiers.map((tier) => ({ min: tier.min, unit: tier.base + product.add }));
}

/** Bij modellen in de stijl "seal" is de lakzegel inbegrepen. */
export function isAddonIncluded(product: Product, addon: AddonId): boolean {
  return addon === "seal" && product.style === "seal";
}

export type AddonSelection = Partial<Record<AddonId, boolean>>;

export interface AddonLine {
  id: AddonId;
  /** Aangevinkt (of inbegrepen). */
  on: boolean;
  included: boolean;
  /** Prijs per stuk in cent. */
  price: number;
}

/** Extra's die bij dit type horen, met hun status. */
export function getAddonLines(product: Product, selection: AddonSelection): AddonLine[] {
  return getPriceType(product).addons.map((id) => {
    const included = isAddonIncluded(product, id);
    return { id, included, on: included || !!selection[id], price: ADDON_PRICES[id] };
  });
}

/** Som van de extra's per stuk (inbegrepen extra's kosten niets; extra's van een ander type tellen niet). */
export function getAddonUnit(product: Product, selection: AddonSelection): number {
  return getAddonLines(product, selection)
    .filter((line) => line.on && !line.included)
    .reduce((sum, line) => sum + line.price, 0);
}

/** Korting in cent (afgerond op hele centen). */
export function getDiscount(gross: number, applied: boolean): number {
  return applied ? Math.round((gross * PROMO.percent) / 100) : 0;
}

export interface QuoteInput {
  product: Product;
  qty: number;
  addons: AddonSelection;
  promoApplied: boolean;
}

export interface Quote {
  qty: number;
  minQty: number;
  tierIndex: number;
  /** Prijs per stuk zonder extra's. */
  unitBase: number;
  /** Extra's per stuk. */
  addonUnit: number;
  /** Prijs per stuk incl. extra's. */
  unit: number;
  baseTotal: number;
  addonTotal: number;
  /** Totaal vóór korting. */
  gross: number;
  discount: number;
  /** Te betalen. */
  total: number;
  /** Voordeel t.o.v. de eerste staffel: (base staffel 1 − base actieve staffel) × aantal. */
  savings: number;
}

export function calculateQuote({ product, qty, addons, promoApplied }: QuoteInput): Quote {
  const type = getPriceType(product);
  const q = normalizeQty(type, qty);
  const tierIndex = getTierIndex(type, q);
  const unitBase = type.tiers[tierIndex].base + product.add;
  const addonUnit = getAddonUnit(product, addons);
  const unit = unitBase + addonUnit;
  const baseTotal = unitBase * q;
  const addonTotal = addonUnit * q;
  const gross = unit * q;
  const discount = getDiscount(gross, promoApplied);
  return {
    qty: q,
    minQty: getMinQty(type),
    tierIndex,
    unitBase,
    addonUnit,
    unit,
    baseTotal,
    addonTotal,
    gross,
    discount,
    total: gross - discount,
    savings: (type.tiers[0].base - type.tiers[tierIndex].base) * q,
  };
}
