"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { getCatalogSeo } from "@/lib/seo";
import {
  browseHref,
  buildQueryString,
  catalogFilter,
  catalogPath,
  DEFAULT_VIEW,
  parseViewParams,
  type CatalogPage,
  type ViewParams,
} from "@/lib/routes";
import { getResultsTitle } from "@/lib/search";
import { CatalogView } from "./CatalogView";

function CatalogRouteView({ page, view }: { page: CatalogPage; view: ViewParams }) {
  const router = useRouter();
  const path = catalogPath(page);
  const filter = catalogFilter(page, view);
  const group = page.kind === "all" ? view.group : null;
  const title = group ? getResultsTitle({ filter: group, query: "" }) : getCatalogSeo(page).h1;
  const { style, sort } = view;
  const own = { group, style, sort };

  return (
    <CatalogView
      title={title}
      filter={filter}
      query=""
      style={style}
      sort={sort}
      activeOccasion={page.kind === "category" ? page.cat : page.kind === "all" && !group ? "all" : null}
      occasionHref={(k) => browseHref(k, { style, sort })}
      styleHref={(s) => path + buildQueryString({ ...own, style: s })}
      onSort={(s) => router.replace(path + buildQueryString({ ...own, sort: s }), { scroll: false })}
    />
  );
}

function WithSearchParams({ page }: { page: CatalogPage }) {
  const params = useSearchParams();
  const view = useMemo(() => parseViewParams(params), [params]);
  return <CatalogRouteView page={page} view={view} />;
}

/**
 * Categorie-, set- of overzichtspagina. Stijl, sortering en groep komen uit de query.
 * De statische HTML (fallback) toont de pagina zonder filters: dat ziet een zoekmachine.
 */
export function CatalogRoute({ page }: { page: CatalogPage }) {
  return (
    <Suspense fallback={<CatalogRouteView page={page} view={DEFAULT_VIEW} />}>
      <WithSearchParams page={page} />
    </Suspense>
  );
}
