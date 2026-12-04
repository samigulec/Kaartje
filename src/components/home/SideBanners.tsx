"use client";

import { PlannerBannerArt, SetsBannerArt } from "@/components/illustrations";
import { t } from "@/i18n";
import { showProducts } from "@/lib/actions";
import { SECTION } from "@/lib/scroll";

const bannerCls =
  "relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[28px] p-6 text-navy no-underline transition-transform duration-200 hover:-translate-y-[3px] hover:text-navy max-[640px]:min-h-[140px]";

function Text({ title, sub, cta }: { title: string; sub: string; cta: string }) {
  return (
    <>
      <div>
        <b className="block max-w-[70%] font-display text-2xl leading-[1.1] font-bold">{title}</b>
        <small className="mt-1.5 block max-w-[66%] text-sm font-bold text-body2">{sub}</small>
      </div>
      <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-blue-ink">{cta} →</span>
    </>
  );
}

export function SideBanners() {
  return (
    <div className="grid grid-rows-2 gap-4 max-[960px]:grid-cols-2 max-[960px]:grid-rows-none max-[640px]:grid-cols-1">
      <a
        href={`#${SECTION.products}`}
        onClick={(e) => {
          e.preventDefault();
          showProducts("set");
        }}
        className={`${bannerCls} bg-pastel-sun`}
      >
        <Text title={t.sb1} sub={t.sb1s} cta={t.sb1c} />
        <SetsBannerArt className="absolute right-4 bottom-3 h-auto w-[100px]" />
      </a>
      <a href={`#${SECTION.planner}`} className={`${bannerCls} bg-pastel-lilac`}>
        <Text title={t.sb2} sub={t.sb2s} cta={t.sb2c} />
        <PlannerBannerArt className="absolute right-4 bottom-3 h-auto w-[100px]" />
      </a>
    </div>
  );
}
