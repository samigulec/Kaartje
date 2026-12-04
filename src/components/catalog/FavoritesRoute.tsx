"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { t } from "@/i18n";
import { browseHref, buildQueryString, DEFAULT_VIEW, parseViewParams, ROUTES, type ViewParams } from "@/lib/routes";
import { CatalogView } from "./CatalogView";

function FavoritesView({ view }: { view: ViewParams }) {
  const router = useRouter();
  const { style, sort } = view;
  return (
    <CatalogView
      title={t.favTitle}
      filter="favs"
      query=""
      style={style}
      sort={sort}
      activeOccasion={null}
      occasionHref={(k) => browseHref(k, { style, sort })}
      styleHref={(s) => ROUTES.favorites + buildQueryString({ style: s, sort })}
      onSort={(s) => router.replace(ROUTES.favorites + buildQueryString({ style, sort: s }), { scroll: false })}
    />
  );
}

function WithSearchParams() {
  const params = useSearchParams();
  const view = useMemo(() => parseViewParams(params), [params]);
  return <FavoritesView view={view} />;
}

/** /favorieten: opgeslagen in localStorage, dus alleen in de browser te tonen. */
export function FavoritesRoute() {
  return (
    <Suspense fallback={<FavoritesView view={DEFAULT_VIEW} />}>
      <WithSearchParams />
    </Suspense>
  );
}
