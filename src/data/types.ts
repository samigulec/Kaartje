export type CategoryId =
  | "wedding"
  | "engage"
  | "kina"
  | "bday"
  | "bach"
  | "std"
  | "place"
  | "program";

export type PriceTypeId = "invite" | "place" | "program";

export type StyleId = "foil" | "acetate" | "seal" | "cotton" | "minimal";

export type AddonId = "env" | "seal" | "label" | "foilname" | "stand" | "ribbon" | "vellum";

export type RibbonColorId = "chocolate" | "cream" | "bordeaux" | "emerald" | "black";

export type TemplateLang = "nl" | "tr" | "en";

/** Live-tekst voor de voorvertoning op de productpagina (en meegestuurd in het winkelmandje). */
export interface CardPersonalization {
  eyebrow: string;
  names: string;
  date: string;
  time: string;
  venue: string;
  note: string;
  ribbonColor?: RibbonColorId;
}

export type Pastel = "sand" | "mint" | "rose" | "henna" | "sky" | "sun" | "lilac" | "peach";

export type RowId = "g_wed" | "g_kina" | "g_bday" | "g_tbl";

/** Prijsstaffel: vanaf `min` stuks geldt `base` (in cent) per stuk. */
export interface Tier {
  min: number;
  base: number;
}

export interface PriceType {
  tiers: readonly Tier[];
  addons: readonly AddonId[];
  /** Snelkeuze-aantallen in de calculator. */
  chips: readonly number[];
}

export interface Category {
  id: CategoryId;
  type: PriceTypeId;
  pastel: Pastel;
}

export interface Row {
  id: RowId;
  cats: readonly CategoryId[];
}

/** Echte productfoto (later). Zolang die er niet is, tekent CardArt een illustratie. */
export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  /** URL-deel binnen de categorie (later /[categorie]/[slug]); uniek per categorie. */
  slug: string;
  name: string;
  cat: CategoryId;
  style: StyleId;
  /** Meerprijs van het model bovenop de staffelprijs, in cent per stuk. */
  add: number;
  pastel: Pastel;
  /** Kleur van de "zon" in de illustratie. */
  sun: string;
  /** Hoort bij een set (save the date + uitnodiging + programma + tafelkaartje). */
  set: boolean;
  /** Tekst in de illustratie (leeftijd, naam, PROGRAM/MENU). */
  main: string;
  image?: ProductImage;
}
