"use client";

import { SetPieceArt } from "@/components/illustrations";
import { t } from "@/i18n";
import { showProducts } from "@/lib/actions";
import { SECTION } from "@/lib/scroll";

const PIECES = [t.pc1, t.pc2, t.pc3, t.pc4];

export function SetCard() {
  return (
    <div className="flex flex-col rounded-panel-lg bg-pastel-sun p-[30px] max-[520px]:rounded-3xl max-[520px]:p-[22px]">
      <h2 className="m-0 mb-2 font-display text-[28px] leading-[1.1] font-bold">{t.smH}</h2>
      <p className="m-0 mb-[18px] text-[15px] leading-[1.5] font-semibold text-body2">{t.smP}</p>
      <div className="mt-1 mb-5 grid grid-cols-4 gap-2.5 max-[520px]:grid-cols-2">
        {PIECES.map((label, i) => (
          <div key={label} className="rounded-2xl bg-white px-1.5 py-3 text-center text-xs font-extrabold">
            <SetPieceArt index={i} className="mx-auto mb-2 block h-16 w-auto" />
            {label}
          </div>
        ))}
      </div>
      <div className="mt-auto">
        <a
          className="btn btn-navy"
          href={`#${SECTION.products}`}
          onClick={(e) => {
            e.preventDefault();
            showProducts("set");
          }}
        >
          {t.smBtn}
        </a>
      </div>
    </div>
  );
}
