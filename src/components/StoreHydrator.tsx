"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useUi } from "@/store/ui";

/** Laadt de opgeslagen status (localStorage) pas ná de eerste render, om hydration-verschillen te voorkomen. */
export function StoreHydrator() {
  useEffect(() => {
    Promise.all([useCart.persist.rehydrate(), useFavorites.persist.rehydrate(), useUi.persist.rehydrate()]).then(() =>
      useUi.setState({ hydrated: true }),
    );
  }, []);
  return null;
}
