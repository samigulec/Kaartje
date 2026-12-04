"use client";

import type { CardPersonalization } from "@/data/types";
import { t } from "@/i18n";
import { useCalculator } from "@/store/calculator";
import { useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { showToast } from "@/store/toast";
import { useUi } from "@/store/ui";
import { scrollToSection, SECTION } from "./scroll";

/*
 * Gedeelde acties die meerdere stores raken (zoals `addSample()` in het ontwerp). Navigatie gaat via links (lib/routes.ts).
 */

/** Gedeeld door alle menu-links: sluit megamenu en mobiel menu. */
export function closeMenus() {
  useUi.getState().closeMenus();
}

export function requestSample(productId: string) {
  useCart.getState().addSample(productId);
  useUi.getState().closeMenus();
  showToast(t.toastSample);
}

/** Proefdruk van het model dat nu in de calculator staat. */
export function requestCurrentSample() {
  requestSample(useCalculator.getState().productId);
}

export function toggleFavorite(productId: string) {
  const added = useFavorites.getState().toggle(productId);
  if (added) showToast(t.toastFav);
}

/** Kies een model in de calculator en scroll erheen. */
export function customize(productId: string) {
  useCalculator.getState().setProduct(productId);
  scrollToSection(SECTION.calculator);
}

export function addPackageToCart(personalization?: CardPersonalization) {
  const { productId, qty, addons, ribbonColor } = useCalculator.getState();
  useCart.getState().setPackage({
    productId,
    qty,
    addons: { ...addons },
    ...(addons.ribbon ? { ribbonColor } : {}),
    ...(personalization ? { personalization: { ...personalization, ...(addons.ribbon ? { ribbonColor } : {}) } } : {}),
  });
  showToast(t.toastPkg);
}

export function applyPromo() {
  useUi.setState({ promoApplied: true, promo: "min" });
  showToast(t.toastPromo);
  scrollToSection(SECTION.calculator);
}

export function notifyCheckoutSoon() {
  showToast(t.toastCheckoutSoon);
}

export function notifyAccountSoon() {
  showToast(t.toastAccountSoon);
}
