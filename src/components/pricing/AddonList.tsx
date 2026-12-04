"use client";

import { useId } from "react";
import { RIBBON_COLORS } from "@/data/categories";
import type { AddonId, RibbonColorId } from "@/data/types";
import { t } from "@/i18n";
import { formatPrice } from "@/lib/format";
import type { AddonLine } from "@/lib/price";

/** Extra's per type. Inbegrepen extra's (lakzegel bij "seal"-modellen) zijn aangevinkt en vergrendeld. */
export function AddonList({
  lines,
  onToggle,
  ribbonColor,
  onRibbonColor,
}: {
  lines: AddonLine[];
  onToggle: (id: AddonId) => void;
  ribbonColor?: RibbonColorId;
  onRibbonColor?: (color: RibbonColorId) => void;
}) {
  const uid = useId();
  return (
    <div className="space-y-2">
      {lines.map((a) => (
        <div key={a.id}>
          <label
            className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-3.5 py-3 ${
              a.on ? "border-blue bg-blue-tint" : "border-transparent bg-soft2"
            }`}
          >
            <input
              type="checkbox"
              checked={a.on}
              disabled={a.included}
              onChange={() => !a.included && onToggle(a.id)}
              className="m-0 size-5 flex-none cursor-pointer accent-blue"
            />
            <span className="flex-1 text-[15px] font-extrabold">{t.addons[a.id]}</span>
            <span className="text-[13px] font-bold whitespace-nowrap text-muted max-[560px]:text-right max-[560px]:whitespace-normal">
              {a.included ? t.included : `+${formatPrice(a.price)} / ${t.pcsOne}`}
            </span>
          </label>
          {a.id === "ribbon" && a.on && ribbonColor && onRibbonColor && (
            <div className="mt-2 rounded-2xl bg-soft2 px-3.5 py-3">
              <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-muted">
                <span>{t.pdp.ribbonColorLbl}</span>
                <span className="text-navy">{t.ribbonColors[ribbonColor]}</span>
              </div>
              <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
                <legend className="sr-only">{t.pdp.ribbonColorLbl}</legend>
                {RIBBON_COLORS.map((c) => {
                  const selected = ribbonColor === c.id;
                  return (
                    <label key={c.id} title={t.ribbonColors[c.id]} className="relative cursor-pointer">
                      {/* Native radio: pijltjestoetsen en schermlezers werken vanzelf. */}
                      <input
                        type="radio"
                        name={`${uid}-ribbon`}
                        value={c.id}
                        checked={selected}
                        onChange={() => onRibbonColor(c.id)}
                        className="peer sr-only"
                      />
                      <span className="sr-only">{t.ribbonColors[c.id]}</span>
                      <span
                        aria-hidden="true"
                        className={`flex size-11 items-center justify-center rounded-full border-2 bg-white transition-transform peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue ${
                          selected ? "scale-105 border-blue ring-2 ring-blue/25" : "border-line hover:border-navy"
                        }`}
                      >
                        <span
                          className="size-7 rounded-full"
                          style={{
                            background: c.hex,
                            boxShadow: c.border ? `inset 0 0 0 1px ${c.border}` : undefined,
                          }}
                        />
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
