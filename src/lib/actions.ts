"use client";

import { t } from "@/i18n";
import { useBrowse } from "@/store/browse";
import { useCalculator } from "@/store/calculator";
import { useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { showToast } from "@/store/toast";
import { useUi } from "@/store/ui";
import { scrollToSection, SECTION } from "./scroll";
import type { BrowseFilter, StyleFilter } from "./search";

/*
 * Gedeelde acties die meerdere stores raken (zoals `go()` en `addSample()` in het ontwerp).
 */

/** Toon een productweergave (categorie, set, favorieten …) en scroll erheen. */
export function showProducts(filter: BrowseFilter, style: StyleFilter = "all") {
  useBrowse.getState().open(filter, style);
  useUi.getState().closeMenus();
  scrollToSection(filter === "home" ? SECTION.top : SECTION.products);
}

export function goHome() {
  showProducts("home");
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

/** Kies een model in de calculator en scroll erheen (later: naar de productpagina). */
export function customize(productId: string) {
  useCalculator.getState().setProduct(productId);
  scrollToSection(SECTION.calculator);
}

export function addPackageToCart() {
  const { productId, qty, addons } = useCalculator.getState();
  useCart.getState().setPackage({ productId, qty, addons: { ...addons } });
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
