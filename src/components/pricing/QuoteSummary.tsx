"use client";

import { Check } from "lucide-react";
import type { Product } from "@/data/types";
import { PROMO } from "@/data/promo";
import { t } from "@/i18n";
import { addPackageToCart, requestCurrentSample } from "@/lib/actions";
import { fill, formatPrice } from "@/lib/format";
import type { Quote } from "@/lib/price";
import { useCart } from "@/store/cart";

const lineCls = "flex justify-between gap-3 border-b-2 border-dashed border-line-soft px-0.5 py-[11px] text-sm font-bold";

/** Sticky samenvatting: prijs per stuk, regels, korting, totaal, voordeel. */
export function QuoteSummary({ product, quote, promoApplied }: { product: Product; quote: Quote; promoApplied: boolean }) {
  const hasPkg = useCart((s) => !!s.pkg);
  const catLabel = t.categories[product.cat];

  return (
    <aside
      aria-live="polite"
      className="sticky top-[150px] rounded-panel bg-white p-7 max-[960px]:static max-[560px]:rounded-[22px] max-[560px]:p-5"
    >
      <p className="m-0 font-display text-[28px] font-bold">{product.name}</p>
      <p className="mt-0.5 mb-[18px] text-sm font-bold text-muted">
        {catLabel} · {t.styles[product.style]} · {quote.qty} {t.pcs}
      </p>
      <div className="mb-2.5 flex items-baseline justify-between gap-2 rounded-[20px] bg-orange-tint px-[18px] py-4">
        <span className="text-sm font-extrabold text-orange-ink">{t.perPiece}</span>
        <b className="font-display text-[44px] leading-none font-bold text-price">{formatPrice(quote.unit)}</b>
      </div>
      <div className={`${lineCls} text-body2`}>
        <span>
          {catLabel} · {quote.qty} × {formatPrice(quote.unitBase)}
        </span>
        <span>{formatPrice(quote.baseTotal)}</span>
      </div>
      <div className={`${lineCls} text-body2`}>
        <span>
          {t.sumAdd} · {quote.qty} × {formatPrice(quote.addonUnit)}
        </span>
        <span>{formatPrice(quote.addonTotal)}</span>
      </div>
      {promoApplied && (
        <div className={`${lineCls} text-green-ink`}>
          <span>
            {t.promoLine} · {PROMO.code}
          </span>
          <span>−{formatPrice(quote.discount)}</span>
        </div>
      )}
      <div className="flex items-baseline justify-between px-0.5 pt-4 pb-3">
        <span className="text-base font-extrabold">{t.sumTotal}</span>
        <b className="font-display text-[34px] font-bold">{formatPrice(quote.total)}</b>
      </div>
      {quote.savings > 0 && (
        <div className="mb-[18px] inline-flex items-center gap-1.5 rounded-full bg-pastel-mint px-3 py-2 text-[13px] font-extrabold text-green-ink">
          <Check size={16} strokeWidth={3} aria-hidden="true" />
          {formatPrice(quote.savings)} {fill(t.saveTxt, { n: quote.minQty })}
        </div>
      )}
      <button type="button" className="btn btn-blue w-full" onClick={() => addPackageToCart()}>
        {hasPkg ? t.ctaPkgDone : t.ctaPkg}
      </button>
      <button type="button" className="btn btn-outline mt-2.5 w-full" onClick={requestCurrentSample}>
        {t.ctaSample}
      </button>
      <p className="mt-3 mb-0 text-center text-xs font-semibold text-muted">{t.sumFine}</p>
    </aside>
  );
}
