"use client";

import { t } from "@/i18n";
import { showProducts } from "@/lib/actions";
import { SECTION } from "@/lib/scroll";
import type { BrowseFilter } from "@/lib/search";
import { moreLinkCls, SectionTitle } from "./ui";

const BLOCKS: { h: string; p: string; filter: BrowseFilter; link: string }[] = [
  { h: t.ed1h, p: t.ed1p, filter: "invites", link: t.nav1 },
  { h: t.ed2h, p: t.ed2p, filter: "tables", link: t.nav2 },
  { h: t.ed3h, p: t.ed3p, filter: "bday", link: t.categories.bday },
];

export function EditorialBlocks() {
  return (
    <section className="pt-2 pb-14 max-[640px]:pb-10">
      <div className="wrap">
        <SectionTitle className="mb-5">{t.edH}</SectionTitle>
        <div className="grid grid-cols-3 gap-6 max-[820px]:grid-cols-1">
          {BLOCKS.map((b) => (
            <div key={b.h}>
              <h3 className="m-0 mb-2 font-display text-xl font-bold">{b.h}</h3>
              <p className="m-0 mb-2 text-[15px] leading-[1.6] text-body2">{b.p}</p>
              <a
                href={`#${SECTION.products}`}
                onClick={(e) => {
                  e.preventDefault();
                  showProducts(b.filter);
                }}
                className={moreLinkCls}
              >
                {b.link} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
