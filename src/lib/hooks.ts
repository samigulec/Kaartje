"use client";

import { useEffect, useMemo, useState } from "react";
import { getProduct } from "@/data/products";
import { useCalculator } from "@/store/calculator";
import { useUi } from "@/store/ui";
import { calculateQuote } from "./price";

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
