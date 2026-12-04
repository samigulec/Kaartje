import type { Product, RibbonColorId } from "@/data/types";
import { t, type Dictionary } from "@/i18n";
import { fill, formatPrice } from "./format";
import { getAddonLines, type AddonSelection, type Quote } from "./price";

/*
 * Vooraf ingevulde WhatsApp-berichten (pure functies).
 * Zolang de bezoeker niets in de calculator gekozen heeft: een algemeen bericht.
 */

/** Voegt ?text=… toe aan een wa.me-link. */
export function whatsappHref(baseUrl: string, text: string): string {
  if (!text) return baseUrl;
  return `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(text)}`;
}

export interface QuoteMessageInput {
  product: Product;
  quote: Quote;
  addons: AddonSelection;
  /** Toegepaste kortingscode, of null. */
  promoCode: string | null;
  ribbonColor?: RibbonColorId;
}

/** Bericht met de keuze uit de prijscalculator: model, aantal, extra's, korting en totaal. */
export function buildQuoteMessage(
  { product, quote, addons, promoCode, ribbonColor }: QuoteMessageInput,
  dict: Dictionary = t,
): string {
  const extras = getAddonLines(product, addons)
    .filter((l) => l.on)
    .map((l) => {
      if (l.included) return `${dict.addons[l.id]} (${dict.included.toLocaleLowerCase("nl-NL")})`;
      if (l.id === "ribbon" && ribbonColor) return `${dict.addons[l.id]} (${dict.ribbonColors[ribbonColor]})`;
      return dict.addons[l.id];
    });
  const lines = [
    fill(dict.waMsg.model, { model: product.name, cat: dict.categories[product.cat], style: dict.styles[product.style] }),
    fill(dict.waMsg.qty, { n: quote.qty }),
  ];
  if (extras.length) lines.push(fill(dict.waMsg.addons, { list: extras.join(", ") }));
  if (promoCode && quote.discount > 0) lines.push(fill(dict.waMsg.promo, { code: promoCode }));
  lines.push(fill(dict.waMsg.total, { total: formatPrice(quote.total) }));
  return lines.join("\n");
}

/** Bericht voor een prijs op maat boven het maximum van de calculator. */
export function buildCustomPriceMessage(product: Product, max: number, dict: Dictionary = t): string {
  return fill(dict.waMsg.custom, { n: max, model: product.name, cat: dict.categories[product.cat] });
}
