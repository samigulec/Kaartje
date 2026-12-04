import { ROWS } from "@/data/categories";
import { HeroCarousel } from "./HeroCarousel";
import { OccasionStrip } from "./OccasionStrip";
import { ProductRow } from "./ProductRow";
import { QuickLinks } from "./QuickLinks";
import { SideBanners } from "./SideBanners";

/** Bovenste homepage-blokken: snelkoppelingen, hero + banners, gelegenheden en productrijen. */
export function HomeSections() {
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
