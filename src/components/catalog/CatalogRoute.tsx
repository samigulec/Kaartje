"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { getLanding } from "@/data/landings";
import { catalogBreadcrumb, getCatalogSeo } from "@/lib/seo";
import {
  browseHref,
  buildQueryString,
  catalogFilter,
  catalogPath,
  DEFAULT_VIEW,
  parseViewParams,
  styleLandingHref,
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
  const landing = page.kind === "landing" ? getLanding(page.id) : null;
  // Stijl-landing: de stijl ligt vast; andere stijl-pills gaan naar hun eigen landing of de categorie.
  const fixedStyle = landing?.style ?? null;
  const style = fixedStyle ?? view.style;
  const { sort } = view;
  const own = { group, style: fixedStyle ? undefined : style, sort };
  const crumbs = catalogBreadcrumb(page);
  const parent = crumbs.length > 2 ? { label: crumbs[1].name, href: crumbs[1].path } : undefined;

  return (
    <CatalogView
      title={title}
      parent={parent}
      filter={filter}
      query=""
      style={style}
      sort={sort}
      activeOccasion={page.kind === "category" ? page.cat : page.kind === "all" && !group ? "all" : null}
      occasionHref={(k) => browseHref(k, { style: fixedStyle ? undefined : style, sort })}
      styleHref={(s) =>
        landing && fixedStyle
          ? s === fixedStyle
            ? path + buildQueryString({ sort })
            : styleLandingHref(s, landing.parent, sort)
          : path + buildQueryString({ ...own, style: s })
      }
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
