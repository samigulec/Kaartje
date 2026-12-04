import type { CategoryId, Pastel, Product, StyleId } from "./types";

/** "Ayla" → "ayla", "Kına" → "kina". */
export function slugify(s: string): string {
  return s
    .toLocaleLowerCase("nl-NL")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function p(
  id: string,
  name: string,
  cat: CategoryId,
  style: StyleId,
  add: number,
  pastel: Pastel,
  sun: string,
  set: boolean,
  main = "",
): Product {
  return { id, slug: slugify(name), name, cat, style, add, pastel, sun, set, main };
}

/**
 * Productcatalogus (bron: VP_PRODUCTS). `add` = meerprijs in cent per stuk.
 * Volgorde = "Aanbevolen"-sortering.
 */
export const PRODUCTS: readonly Product[] = [
  p("ayla", "Ayla", "wedding", "foil", 45, "sand", "#FFB38A", true),
  p("lune", "Lune", "wedding", "acetate", 70, "mint", "#FFD66B", true),
  p("mina", "Mina", "wedding", "seal", 60, "rose", "#FFB38A", false),
  p("eda", "Eda", "wedding", "minimal", 5, "sky", "#FFD66B", false),
  p("defne", "Defne", "engage", "seal", 55, "rose", "#FFB38A", false),
  p("ela", "Ela", "engage", "foil", 40, "lilac", "#FFD66B", false),
  p("sera", "Sera", "std", "minimal", 0, "sky", "#FFD66B", true),
  p("ada", "Ada", "std", "foil", 30, "sand", "#FFB38A", false),
  p("hira", "Hira", "kina", "foil", 50, "henna", "#FFD66B", false),
  p("nar", "Nar", "kina", "seal", 55, "peach", "#FFD66B", false),
  p("bella", "Bella", "bach", "foil", 40, "peach", "#FFD66B", false),
  p("lila", "Lila", "bach", "acetate", 55, "lilac", "#FFB38A", false),
  p("nova", "Nova", "bday", "minimal", 10, "sun", "#FFB38A", false, "30"),
  p("pia", "Pia", "bday", "acetate", 60, "lilac", "#FFD66B", false, "1"),
  p("zen", "Zen", "bday", "foil", 35, "mint", "#FFD66B", false, "40"),
  p("ayla-mk", "Ayla", "place", "foil", 10, "sand", "#FFB38A", true, "Ayşe"),
  p("sera-mk", "Sera", "place", "minimal", 0, "sky", "#FFD66B", true, "Mehmet"),
  p("lune-mk", "Lune", "place", "acetate", 20, "mint", "#FFD66B", true, "Zeynep"),
  p("ayla-pr", "Ayla", "program", "foil", 20, "sand", "#FFB38A", true, "PROGRAM"),
  p("lune-mn", "Lune", "program", "acetate", 35, "mint", "#FFD66B", true, "MENU"),
];

export const DEFAULT_PRODUCT_ID = "ayla";

export function getProduct(id: string): Product {
  return PRODUCTS.find((x) => x.id === id) ?? PRODUCTS[0];
}
