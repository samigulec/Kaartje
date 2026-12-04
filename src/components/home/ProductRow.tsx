"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { PRODUCTS } from "@/data/products";
import type { Row } from "@/data/types";
import { t } from "@/i18n";
import { showProducts } from "@/lib/actions";
import { prefersReducedMotion, SECTION } from "@/lib/scroll";
import { moreLinkCls, SectionSub, SectionTitle } from "./ui";

const arrowCls =
  "flex size-11 items-center justify-center rounded-full border-2 border-line bg-white text-navy hover:border-navy disabled:cursor-default disabled:opacity-35 disabled:hover:border-line max-[640px]:hidden";

/** Horizontale productrij met scroll-snap; pijlen schuiven ~0,8 × de breedte op. */
export function ProductRow({ row }: { row: Row }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState({ canPrev: false, canNext: false });
  const items = PRODUCTS.filter((p) => row.cats.includes(p.cat));
  const text = t.rows[row.id];

  const syncScrollState = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const canPrev = el.scrollLeft > 4;
    const canNext = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setScrollState((prev) => (prev.canPrev === canPrev && prev.canNext === canNext ? prev : { canPrev, canNext }));
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    syncScrollState();
    el.addEventListener("scroll", syncScrollState, { passive: true });
    const ro = new ResizeObserver(syncScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", syncScrollState);
      ro.disconnect();
    };
  }, [syncScrollState]);

  const scroll = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const hasOverflow = scrollState.canPrev || scrollState.canNext;

  return (
    <section className="pt-9 pb-3" aria-labelledby={`row-${row.id}`}>
      <div className="wrap">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionTitle>
              <span id={`row-${row.id}`}>{text.title}</span>
            </SectionTitle>
            <SectionSub>{text.sub}</SectionSub>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`#${SECTION.products}`}
              onClick={(e) => {
                e.preventDefault();
                showProducts(row.id);
              }}
              className={moreLinkCls}
            >
              {t.seeAll} ({items.length}) →
            </a>
            {hasOverflow && (
              <>
                <button
                  type="button"
                  aria-label={t.prev}
                  disabled={!scrollState.canPrev}
                  onClick={() => scroll(-1)}
                  className={arrowCls}
                >
                  <ChevronLeft size={18} strokeWidth={2.6} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={t.next}
                  disabled={!scrollState.canNext}
                  onClick={() => scroll(1)}
                  className={arrowCls}
                >
                  <ChevronRight size={18} strokeWidth={2.6} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
        <div
          ref={scroller}
          className="grid scrollbar-none snap-x snap-mandatory auto-cols-[calc((100%-64px)/5)] grid-flow-col gap-4 overflow-x-auto px-0.5 pt-1 pb-3 *:snap-start max-[1100px]:auto-cols-[calc((100%-48px)/4)] max-[820px]:auto-cols-[calc((100%-32px)/3)] max-[600px]:-mx-6 max-[600px]:scroll-px-6 max-[600px]:auto-cols-[46%] max-[600px]:gap-3 max-[600px]:px-6"
        >
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
