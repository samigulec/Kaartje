import type { CategoryId, Pastel, StyleId } from "./types";

/*
 * Landingspagina's voor niche-zoektermen (zie SEO_PLAN.md §4).
 * Elke landing is een eigen, indexeerbare catalogus-pagina met eigen title, H1, intro en FAQ
 * (teksten in i18n `seo.landings`). De productselectie volgt uit `cats` + optioneel `style`.
 */

export type LandingId = "turkish" | "cotton" | "seal" | "acetate";

export interface Landing {
  id: LandingId;
  /** Categorieën waaruit producten komen. */
  cats: readonly CategoryId[];
  /** Vaste stijl (stijl-landing) of geen (alle stijlen, filterbaar). */
  style?: StyleId;
  /** Categorie in de breadcrumb (Home › Trouwkaarten › …). */
  parent: CategoryId;
  pastel: Pastel;
}

/** Alles rond de trouwdag (geen verjaardag/vrijgezellenfeest). */
const WEDDING_DAY: readonly CategoryId[] = ["wedding", "engage", "kina", "std", "place", "program"];

export const LANDINGS: readonly Landing[] = [
  { id: "turkish", cats: ["wedding", "engage", "kina"], parent: "wedding", pastel: "henna" },
  { id: "cotton", cats: WEDDING_DAY, style: "cotton", parent: "wedding", pastel: "sand" },
  { id: "seal", cats: WEDDING_DAY, style: "seal", parent: "wedding", pastel: "rose" },
  { id: "acetate", cats: WEDDING_DAY, style: "acetate", parent: "wedding", pastel: "mint" },
];

export const LANDING_IDS = LANDINGS.map((l) => l.id);

export function getLanding(id: LandingId): Landing {
  const landing = LANDINGS.find((l) => l.id === id);
  if (!landing) throw new Error(`Unknown landing: ${id}`);
  return landing;
}

/** Stijl-landing voor een stijl (bijv. geschept papier → "cotton"), of null. */
export function getStyleLanding(style: StyleId): Landing | null {
  return LANDINGS.find((l) => l.style === style) ?? null;
}
