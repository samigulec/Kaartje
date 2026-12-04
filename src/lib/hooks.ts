"use client";

import { useEffect, useMemo, useState } from "react";
import { QTY_SLIDER_MAX } from "@/data/pricing";
import { getProduct } from "@/data/products";
import { PROMO } from "@/data/promo";
import { SITE } from "@/data/site";
import { t } from "@/i18n";
import { useCalculator } from "@/store/calculator";
import { useUi } from "@/store/ui";
import { calculateQuote } from "./price";
import { buildCustomPriceMessage, buildQuoteMessage, whatsappHref } from "./whatsapp";

/** Huidige calculatorofferte (model × aantal × extra's, incl. eventuele korting). */
export function useCalculatorQuote() {
  const productId = useCalculator((s) => s.productId);
  const qty = useCalculator((s) => s.qty);
  const addons = useCalculator((s) => s.addons);
  const promoApplied = useUi((s) => s.promoApplied);
  return useMemo(() => {
    const product = getProduct(productId);
    return { product, quote: calculateQuote({ product, qty, addons, promoApplied }) };
  }, [productId, qty, addons, promoApplied]);
}

/**
 * WhatsApp-link met vooraf ingevuld bericht: de keuze uit de calculator zodra de bezoeker
 * daar iets gekozen heeft, anders een algemene vraag. `custom` = prijs op maat (> max. aantal).
 */
export function useWhatsappHref(kind: "quote" | "custom" = "quote"): string {
  const { product, quote } = useCalculatorQuote();
  const addons = useCalculator((s) => s.addons);
  const ribbonColor = useCalculator((s) => s.ribbonColor);
  const touched = useCalculator((s) => s.touched);
  const promoApplied = useUi((s) => s.promoApplied);
  return useMemo(() => {
    let text: string = t.waMsg.generic;
    if (kind === "custom") text = buildCustomPriceMessage(product, QTY_SLIDER_MAX);
    else if (touched)
      text = buildQuoteMessage({ product, quote, addons, ribbonColor, promoCode: promoApplied ? PROMO.code : null });
    return whatsappHref(SITE.whatsappUrl, text);
  }, [kind, product, quote, addons, ribbonColor, touched, promoApplied]);
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
