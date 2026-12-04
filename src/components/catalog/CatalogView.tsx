"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import { SectionSub, SectionTitle } from "@/components/home/ui";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORY_IDS, STYLE_IDS } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import type { CategoryId } from "@/data/types";
import { t } from "@/i18n";
import { ROUTES } from "@/lib/routes";
import { SECTION } from "@/lib/scroll";
import { selectProducts, type BrowseFilter, type SortOrder, type StyleFilter } from "@/lib/search";
import { useFavorites } from "@/store/favorites";
import { useUi } from "@/store/ui";

const SORTS: { value: SortOrder; label: string }[] = [
  { value: "rec", label: t.sortRec },
  { value: "asc", label: t.sortAsc },
  { value: "desc", label: t.sortDesc },
];

export type OccasionKey = "all" | CategoryId;

export interface CatalogViewProps {
  title: string;
  /** Tussenstap in de breadcrumb (landing: Home › Trouwkaarten › …). */
  parent?: { label: string; href: string };
  filter: BrowseFilter;
  query: string;
  style: StyleFilter;
  sort: SortOrder;
  /** Actieve gelegenheid-pill (null = geen). */
  activeOccasion: OccasionKey | null;
  occasionHref: (key: OccasionKey) => string;
  styleHref: (style: StyleFilter) => string;
  onSort: (sort: SortOrder) => void;
}

/**
 * Productoverzicht (categorie, set, groep, favorieten of zoekresultaten).
 * Filters zijn links: de URL is de bron (zie lib/routes.ts).
 */
export function CatalogView({
  title,
  parent,
  filter,
  query,
  style,
  sort,
  activeOccasion,
  occasionHref,
  styleHref,
  onSort,
}: CatalogViewProps) {
  const favorites = useFavorites((s) => s.ids);
  const hydrated = useUi((s) => s.hydrated);
  const products = useMemo(
    () => selectProducts(PRODUCTS, { filter, style, sort, query }, favorites),
    [filter, style, sort, query, favorites],
  );
  const occasionNav = useRef<HTMLElement>(null);

  // Mobiel: de actieve gelegenheid-pill horizontaal in beeld schuiven (alleen de pill-rij, niet de pagina).
  useEffect(() => {
    const nav = occasionNav.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !active) return;
    const overflow = active.offsetLeft + active.offsetWidth - (nav.scrollLeft + nav.clientWidth);
    if (overflow > 0 || active.offsetLeft < nav.scrollLeft) nav.scrollLeft = active.offsetLeft - 24;
  }, [activeOccasion]);

  // Favorieten staan in localStorage: pas na het inladen weten we of de lijst leeg is.
  const pending = filter === "favs" && !hydrated;

  return (
    <section id={SECTION.products} className="pt-7 pb-14 max-[640px]:pb-10">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-1.5 text-sm font-bold text-muted">
          <Link href={ROUTES.home} className="inline-flex min-h-11 items-center text-blue no-underline">
            {t.home}
          </Link>{" "}
          ›{" "}
          {parent && (
            <>
              <Link href={parent.href} className="inline-flex min-h-11 items-center text-blue no-underline">
                {parent.label}
              </Link>{" "}
              ›{" "}
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <SectionTitle as="h1">{title}</SectionTitle>
            <SectionSub>
              {pending ? "\u00a0" : `${products.length} ${products.length === 1 ? t.resultOne : t.results}`}
            </SectionSub>
          </div>
          <div className="relative">
            <label htmlFor="sort" className="sr-only">
              {t.sortLbl}
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => onSort(e.target.value as SortOrder)}
              className="min-h-11 cursor-pointer appearance-none rounded-[14px] border-2 border-line bg-white pr-10 pl-3.5 text-sm font-extrabold text-navy"
            >
              {SORTS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 -mt-2" />
          </div>
        </div>

        <nav ref={occasionNav} aria-label={t.filterAria} className="relative mb-2.5 flex scrollbar-none gap-2 overflow-x-auto p-0.5">
          {(["all", ...CATEGORY_IDS] as const).map((k) => {
            const on = activeOccasion === k;
            return (
              <Link
                key={k}
                href={occasionHref(k)}
                scroll={false}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-11 flex-none items-center rounded-full px-4 text-sm leading-none font-extrabold whitespace-nowrap no-underline ${
                  on ? "bg-navy text-white hover:text-white" : "bg-soft text-navy"
                }`}
              >
                {k === "all" ? t.all : t.categories[k]}
              </Link>
            );
          })}
        </nav>
        <nav aria-label={t.styleAria} className="mb-[22px] flex scrollbar-none gap-2 overflow-x-auto p-0.5">
          {(["all", ...STYLE_IDS] as const).map((k) => {
            const on = style === k;
            return (
              <Link
                key={k}
                href={styleHref(k)}
                replace
                scroll={false}
                aria-current={on ? "true" : undefined}
                className={`flex min-h-11 flex-none items-center rounded-full border-2 border-solid px-3.5 text-sm leading-none font-bold whitespace-nowrap no-underline ${
                  on ? "border-blue bg-blue-tint text-blue" : "border-line bg-white text-navy"
                }`}
              >
                {k === "all" ? t.allStyles : t.styles[k]}
              </Link>
            );
          })}
        </nav>

        {!pending && products.length === 0 && (
          <div className="rounded-3xl bg-soft2 px-5 py-9 text-center font-bold text-muted">
            <b className="mb-1.5 block font-display text-[22px] text-navy">{t.noResH}</b>
            {filter === "favs" && !query.trim() ? t.noFavs : t.noRes}
            <div className="mt-4">
              <Link href={ROUTES.all} className="btn btn-navy">
                {t.allModels}
              </Link>
            </div>
          </div>
        )}
        <div className="grid grid-cols-5 gap-4 max-[1100px]:grid-cols-4 max-[820px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-3">
          {!pending && products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
