"use client";

import { Copy, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { PROMO } from "@/data/promo";
import { t } from "@/i18n";
import { applyPromo } from "@/lib/actions";
import { ROUTES } from "@/lib/routes";
import { SECTION } from "@/lib/scroll";
import { useUi } from "@/store/ui";

/**
 * Welkomstkorting. Eerste bezoek: open. Sluiten → klein pilletje (blijvend opgeslagen).
 * Pas zichtbaar na het inladen van de opgeslagen status, zodat terugkerende bezoekers hem niet even open zien.
 */
export function PromoWidget() {
  const pathname = usePathname();
  const router = useRouter();
  const hydrated = useUi((s) => s.hydrated);
  const promo = useUi((s) => s.promo);
  const promoApplied = useUi((s) => s.promoApplied);
  const setPromo = useUi((s) => s.setPromo);
  const [copied, setCopied] = useState(false);

  if (!hydrated || pathname === ROUTES.cart || pathname === ROUTES.thankYou) return null;

  if (promo === "min") {
    return (
      <button
        type="button"
        onClick={() => setPromo("open")}
        className="fixed right-6 bottom-24 z-[29] flex min-h-12 animate-pop-in-fast items-center gap-2 rounded-full border-0 bg-orange pr-4 pl-1.5 font-display text-[15px] leading-none font-semibold text-white shadow-promo-pill max-[720px]:right-auto max-[720px]:bottom-[92px] max-[720px]:left-3 max-[720px]:min-h-11 max-[720px]:text-sm"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-white font-display text-[13px] leading-none font-bold text-price">
          {t.promoPct}
        </span>
        {t.promoPill}
      </button>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(PROMO.code);
    } catch {
      // Klembord niet beschikbaar: de code staat zichtbaar in beeld.
    }
    setCopied(true);
  };

  const onApply = () => {
    applyPromo();
    if (!document.getElementById(SECTION.calculator)) {
      router.push(`/#${SECTION.calculator}`);
    }
  };

  return (
    <aside
      aria-label={t.promoAria}
      className="fixed right-6 bottom-24 z-[29] w-[304px] animate-pop-in overflow-hidden rounded-3xl bg-white shadow-promo max-[720px]:right-2.5 max-[720px]:bottom-[86px] max-[720px]:left-2.5 max-[720px]:w-auto"
    >
      <div className="relative flex items-center gap-3 bg-pastel-peach pt-4 pr-12 pb-3.5 pl-4">
        <span className="flex size-[60px] flex-none -rotate-10 items-center justify-center rounded-full bg-orange font-display text-xl leading-none font-bold text-white shadow-[0_0_0_4px_#fff]">
          {t.promoPct}
        </span>
        <div>
          <small className="mb-0.5 block text-xs font-extrabold text-orange-ink">{t.promoEy}</small>
          <b className="block font-display text-[19px] leading-[1.15] font-bold text-navy">{t.promoH}</b>
        </div>
        <button
          type="button"
          aria-label={t.close}
          onClick={() => setPromo("min")}
          className="absolute top-1.5 right-1.5 flex size-11 items-center justify-center rounded-xl border-0 bg-transparent text-navy hover:bg-white/60"
        >
          <X size={18} strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>
      <div className="px-4 pt-3.5 pb-4">
        <p className="m-0 mb-3 text-[13px] leading-[1.45] font-semibold text-body2">{t.promoP}</p>
        <div className="mb-2.5 flex items-center justify-between gap-2 rounded-[14px] border-2 border-dashed border-orange py-1 pr-1 pl-3.5">
          <span className="font-display text-lg leading-none font-bold tracking-[0.06em]">{PROMO.code}</span>
          <button
            type="button"
            onClick={copy}
            className="flex min-h-11 items-center gap-1.5 rounded-[10px] border-0 bg-orange-tint px-3 text-[13px] leading-none font-extrabold text-orange-ink"
          >
            <Copy size={14} strokeWidth={2.4} aria-hidden="true" />
            {copied ? t.promoCopied : t.promoCopy}
          </button>
        </div>
        <button type="button" className="btn btn-blue min-h-[46px] w-full text-base" onClick={onApply}>
          {promoApplied ? t.promoApplied : t.promoApply}
        </button>
        <p className="mt-2 mb-0 text-center text-[11px] leading-[1.4] font-semibold text-muted">{t.promoFine}</p>
      </div>
    </aside>
  );
}
