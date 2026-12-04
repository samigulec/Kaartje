"use client";

import { ChevronDown } from "lucide-react";
import { useMemo } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORY_IDS, STYLE_IDS } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { t } from "@/i18n";
import { goHome, showProducts } from "@/lib/actions";
import { SECTION } from "@/lib/scroll";
import { getResultsTitle, selectProducts, type SortOrder } from "@/lib/search";
import { useBrowse } from "@/store/browse";
import { useFavorites } from "@/store/favorites";
import { SectionSub, SectionTitle } from "./ui";

const SORTS: { value: SortOrder; label: string }[] = [
  { value: "rec", label: t.sortRec },
  { value: "asc", label: t.sortAsc },
  { value: "desc", label: t.sortDesc },
];

/**
 * Resultaten (categorie, set, favorieten of zoekopdracht). Vervangt de homepage-blokken.
 * Later: één route per categorie, met stijl en sortering in de query.
 */
export function ResultsView() {
  const { filter, style, sort, query, setFilter, setStyle, setSort } = useBrowse();
  const favorites = useFavorites((s) => s.ids);
  const products = useMemo(
    () => selectProducts(PRODUCTS, { filter, style, sort, query }, favorites),
    [filter, style, sort, query, favorites],
  );
  const title = getResultsTitle({ filter, query });

  return (
    <section id={SECTION.products} className="pt-7 pb-14 max-[640px]:pb-10">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-1.5 text-sm font-bold text-muted">
          <button type="button" onClick={goHome} className="min-h-8 border-0 bg-transparent p-0 font-[inherit] text-blue">
            {t.home}
          </button>{" "}
          › <span aria-current="page">{title}</span>
        </nav>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <SectionTitle as="h1">{title}</SectionTitle>
            <SectionSub>
              {products.length} {t.results}
            </SectionSub>
          </div>
          <div className="relative">
            <label htmlFor="sort" className="sr-only">
              {t.sortLbl}
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOrder)}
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

        <div role="group" aria-label={t.filterAria} className="mb-2.5 flex scrollbar-none gap-2 overflow-x-auto p-0.5">
          {(["all", ...CATEGORY_IDS] as const).map((k) => {
            const on = filter === k || (k === "all" && filter === "home");
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(k)}
                className={`min-h-[42px] rounded-full border-0 px-4 text-sm leading-none font-extrabold whitespace-nowrap ${
                  on ? "bg-navy text-white" : "bg-soft text-navy"
                }`}
              >
                {k === "all" ? t.all : t.categories[k]}
              </button>
            );
          })}
        </div>
        <div role="group" aria-label={t.styleAria} className="mb-[22px] flex scrollbar-none gap-2 overflow-x-auto p-0.5">
          {(["all", ...STYLE_IDS] as const).map((k) => {
            const on = style === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => setStyle(k)}
                className={`min-h-[42px] rounded-full border-2 px-3.5 text-sm leading-none font-bold whitespace-nowrap ${
                  on ? "border-blue bg-blue-tint text-blue" : "border-line bg-white text-navy"
                }`}
              >
                {k === "all" ? t.allStyles : t.styles[k]}
              </button>
            );
          })}
        </div>

        {products.length === 0 && (
          <div className="rounded-3xl bg-soft2 px-5 py-9 text-center font-bold text-muted">
            <b className="mb-1.5 block font-display text-[22px] text-navy">{t.noResH}</b>
            {filter === "favs" && !query.trim() ? t.noFavs : t.noRes}
            <div className="mt-4">
              <button type="button" className="btn btn-navy" onClick={() => showProducts("all")}>
                {t.allModels}
              </button>
            </div>
          </div>
        )}
        <div className="grid grid-cols-5 gap-4 max-[1100px]:grid-cols-4 max-[820px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
