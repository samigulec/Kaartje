"use client";

import type { AddonId } from "@/data/types";
import { t } from "@/i18n";
import { formatPrice } from "@/lib/format";
import type { AddonLine } from "@/lib/price";

/** Extra's per type. Inbegrepen extra's (lakzegel bij "seal"-modellen) zijn aangevinkt en vergrendeld. */
export function AddonList({ lines, onToggle }: { lines: AddonLine[]; onToggle: (id: AddonId) => void }) {
  return (
    <div className="space-y-2">
      {lines.map((a) => (
        <label
          key={a.id}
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
      ))}
    </div>
  );
}
