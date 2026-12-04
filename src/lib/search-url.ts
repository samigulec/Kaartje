"use client";

import { parseViewParams, searchHref } from "./routes";

/** /zoeken-URL voor deze zoektekst, met de huidige filters (categorie, stijl, sortering) uit de adresbalk. */
export function currentSearchHref(query: string): string {
  const { group, category, style, sort } = parseViewParams(new URLSearchParams(window.location.search));
  return searchHref(query, { group, category, style, sort });
}
