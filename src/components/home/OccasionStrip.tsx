"use client";

import { OccasionIcon } from "@/components/illustrations/OccasionIcon";
import { CATEGORIES, PASTEL_BG } from "@/data/categories";
import { t } from "@/i18n";
import { showProducts } from "@/lib/actions";
import { SECTION } from "@/lib/scroll";
import { SectionTitle } from "./ui";

export function OccasionStrip() {
  return (
    <section className="pt-9 pb-3">
      <div className="wrap">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle>{t.occH}</SectionTitle>
        </div>
        <div className="grid grid-cols-8 gap-2.5 max-[960px]:-mx-6 max-[960px]:flex max-[960px]:scrollbar-none max-[960px]:gap-1 max-[960px]:overflow-x-auto max-[960px]:px-6">
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${SECTION.products}`}
              onClick={(e) => {
                e.preventDefault();
                showProducts(c.id);
              }}
              className="group flex flex-col items-center gap-2.5 px-0.5 py-1 text-center text-sm font-extrabold text-navy no-underline max-[960px]:flex-[0_0_88px]"
            >
              <span
                className={`flex size-[84px] items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:-rotate-4 max-[960px]:size-[70px] ${PASTEL_BG[c.pastel]}`}
              >
                <OccasionIcon kind={c.id} />
              </span>
              {t.categories[c.id]}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
