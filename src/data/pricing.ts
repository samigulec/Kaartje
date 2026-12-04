import type { AddonId, PriceType, PriceTypeId } from "./types";

/*
 * ALLE PRIJZEN ZIJN VOORLOPIG (voorbeeldprijzen uit het ontwerp).
 * Bedragen in cent, incl. btw. Pas ze alleen hier aan.
 */

export const PRICE_TYPES: Record<PriceTypeId, PriceType> = {
  invite: {
    tiers: [
      { min: 50, base: 160 },
      { min: 100, base: 130 },
      { min: 200, base: 115 },
      { min: 300, base: 105 },
      { min: 500, base: 95 },
    ],
    addons: ["env", "seal", "ribbon", "label"],
    chips: [50, 100, 200, 300, 500],
  },
  place: {
    tiers: [
      { min: 20, base: 90 },
      { min: 50, base: 70 },
      { min: 100, base: 55 },
      { min: 200, base: 45 },
      { min: 300, base: 40 },
    ],
    addons: ["foilname", "stand"],
    chips: [20, 50, 100, 200, 300],
  },
  program: {
    tiers: [
      { min: 20, base: 140 },
      { min: 50, base: 110 },
      { min: 100, base: 90 },
      { min: 200, base: 80 },
      { min: 300, base: 72 },
    ],
    addons: ["ribbon", "vellum"],
    chips: [20, 50, 100, 200, 300],
  },
};

/** Prijs per stuk voor extra's, in cent. */
export const ADDON_PRICES: Record<AddonId, number> = {
  env: 35,
  seal: 45,
  label: 15,
  foilname: 25,
  stand: 40,
  ribbon: 30,
  vellum: 50,
};

/** Bovengrens van de schuifregelaar in de calculator; daarboven: prijs op maat. */
export const QTY_SLIDER_MAX = 600;
export const QTY_SLIDER_STEP = 10;

/**
 * Prijs van een proefdruk in cent. `null` = nog niet bepaald;
 * de site toont dan de placeholder `t.samplePrice` ("[prijs]").
 */
export const SAMPLE_PRICE: number | null = null;
