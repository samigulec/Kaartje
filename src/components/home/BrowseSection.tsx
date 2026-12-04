"use client";

import { ROWS } from "@/data/categories";
import { isHomeView } from "@/lib/search";
import { useBrowse } from "@/store/browse";
import { HeroCarousel } from "./HeroCarousel";
import { OccasionStrip } from "./OccasionStrip";
import { ProductRow } from "./ProductRow";
import { QuickLinks } from "./QuickLinks";
import { ResultsView } from "./ResultsView";
import { SideBanners } from "./SideBanners";

/** Homepage-blokken, of de resultatenweergave zodra er een filter of zoekopdracht is. */
export function BrowseSection() {
  const home = useBrowse((s) => isHomeView(s));
  if (!home) return <ResultsView />;
  return (
    <>
      <QuickLinks />
      <section className="pt-5 pb-2">
        <div className="wrap grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-4 max-[960px]:grid-cols-1">
          <HeroCarousel />
          <SideBanners />
        </div>
      </section>
      <OccasionStrip />
      {ROWS.map((row) => (
        <ProductRow key={row.id} row={row} />
      ))}
    </>
  );
}
