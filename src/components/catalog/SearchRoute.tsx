"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { PARAM, parseViewParams, searchHref } from "@/lib/routes";
import { getResultsTitle } from "@/lib/search";
import { currentSearchHref } from "@/lib/search-url";
import { useBrowse } from "@/store/browse";
import { CatalogView } from "./CatalogView";

/**
 * Houdt de zoektekst (store) en ?q= gelijk. Tijdens het typen is de store leidend
 * (de SearchBar werkt de URL vertraagd bij); bij binnenkomen en terug/vooruit de URL.
 */
function useSearchUrlSync(urlQuery: string) {
  const router = useRouter();
  const initial = useRef(urlQuery);

  useEffect(() => {
    const { query, setQuery } = useBrowse.getState();
    if (!query.trim()) {
      if (initial.current) setQuery(initial.current);
    } else if (query.trim() !== initial.current.trim()) {
      router.replace(currentSearchHref(query), { scroll: false });
    }
    const onPop = () => setQuery(new URLSearchParams(window.location.search).get(PARAM.query) ?? "");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [router]);
}

function SearchResults() {
  const router = useRouter();
  const params = useSearchParams();
  const view = useMemo(() => parseViewParams(params), [params]);
  const query = useBrowse((s) => s.query);
  useSearchUrlSync(view.query);
  const { category, style, sort } = view;

  return (
    <CatalogView
      title={getResultsTitle({ filter: "all", query })}
      filter={category ?? "all"}
      query={query}
      style={style}
      sort={sort}
      activeOccasion={category ?? "all"}
      occasionHref={(k) => searchHref(query, { category: k === "all" ? null : k, style, sort })}
      styleHref={(s) => searchHref(query, { category, style: s, sort })}
      onSort={(s) => router.replace(searchHref(query, { category, style, sort: s }), { scroll: false })}
    />
  );
}

/** /zoeken?q=…: live resultaten, te combineren met gelegenheid, stijl en sortering. */
export function SearchRoute() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <SearchResults />
    </Suspense>
  );
}
