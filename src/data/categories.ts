import type { Category, CategoryId, Pastel, Row, StyleId } from "./types";

export const CATEGORIES: readonly Category[] = [
  { id: "wedding", type: "invite", pastel: "sand" },
  { id: "engage", type: "invite", pastel: "rose" },
  { id: "kina", type: "invite", pastel: "henna" },
  { id: "bday", type: "invite", pastel: "sun" },
  { id: "bach", type: "invite", pastel: "lilac" },
  { id: "std", type: "invite", pastel: "sky" },
  { id: "place", type: "place", pastel: "mint" },
  { id: "program", type: "program", pastel: "peach" },
];

export const CATEGORY_IDS = CATEGORIES.map((c) => c.id);

/** Productrijen op de homepage. */
export const ROWS: readonly Row[] = [
  { id: "g_wed", cats: ["wedding", "engage", "std"] },
  { id: "g_kina", cats: ["kina", "bach"] },
  { id: "g_bday", cats: ["bday"] },
  { id: "g_tbl", cats: ["place", "program"] },
];

export const STYLE_IDS: readonly StyleId[] = ["foil", "acetate", "seal", "cotton", "minimal"];

/** Accentkleur van de illustratie per stijl. */
export const STYLE_ACCENT: Record<StyleId, string> = {
  foil: "#C9952F",
  acetate: "#3E8A5E",
  seal: "#C8473B",
  cotton: "#7C5642",
  minimal: "#1E2A44",
};

/** Kleuropties voor het satijnen lint (standaard: chocoladebruin). */
export const RIBBON_COLORS: readonly { id: import("./types").RibbonColorId; hex: string; border?: string }[] = [
  { id: "chocolate", hex: "#5A3828" },
  { id: "cream", hex: "#EAE0D0", border: "#C8BBA6" },
  { id: "bordeaux", hex: "#7A232D" },
  { id: "emerald", hex: "#1F5441" },
  { id: "black", hex: "#1E2A44" },
];

export const DEFAULT_RIBBON_COLOR: import("./types").RibbonColorId = "chocolate";

/** Tailwind-achtergrondklasse per pastel (letterlijk uitgeschreven zodat Tailwind ze vindt). */
export const PASTEL_BG: Record<Pastel, string> = {
  sand: "bg-pastel-sand",
  mint: "bg-pastel-mint",
  rose: "bg-pastel-rose",
  henna: "bg-pastel-henna",
  sky: "bg-pastel-sky",
  sun: "bg-pastel-sun",
  lilac: "bg-pastel-lilac",
  peach: "bg-pastel-peach",
};

export function getCategory(id: CategoryId): Category {
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) throw new Error(`Unknown category: ${id}`);
  return cat;
}

/** Tafelkaartjes en programma's vallen onder "Tafel & programma", de rest onder "Uitnodigingen". */
export function isTableCategory(id: CategoryId): boolean {
  return id === "place" || id === "program";
}

export const INVITE_CATEGORIES = CATEGORIES.filter((c) => !isTableCategory(c.id));
export const TABLE_CATEGORIES = CATEGORIES.filter((c) => isTableCategory(c.id));
