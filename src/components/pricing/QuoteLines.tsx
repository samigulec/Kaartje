import { Check } from "lucide-react";
import { PROMO } from "@/data/promo";
import type { Product } from "@/data/types";
import { t } from "@/i18n";
import { fill, formatPrice } from "@/lib/format";
import type { Quote } from "@/lib/price";

/**
 * Prijsopbouw: prijs per stuk, kaart- en extra's-regel, korting, totaal en voordeel.
 * Gedeeld door QuoteSummary (calculator) en de productpagina. Alleen het totaal is een live-regio,
 * zodat een schermlezer bij elke wijziging één korte zin voorleest.
 */
export function QuoteLines({
  product,
  quote,
  promoApplied,
  size = "lg",
}: {
  product: Product;
  quote: Quote;
  promoApplied: boolean;
  size?: "lg" | "md";
}) {
  const lg = size === "lg";
  const catLabel = t.categories[product.cat];
  const lineCls = `flex justify-between gap-3 border-b-2 border-dashed border-line-soft px-0.5 ${lg ? "py-[11px]" : "py-2.5"} text-sm font-bold`;

  return (
    <>
      <div
        className={`mb-2.5 flex items-baseline justify-between gap-2 bg-orange-tint ${
          lg ? "rounded-[20px] px-[18px] py-4" : "rounded-[18px] px-4 py-3.5"
        }`}
      >
        <span className="text-sm font-extrabold text-orange-ink">{t.perPiece}</span>
        <b className={`font-display leading-none font-bold text-price ${lg ? "text-[44px]" : "text-[38px]"}`}>
          {formatPrice(quote.unit)}
        </b>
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
      <div
        aria-live="polite"
        aria-atomic="true"
        className={`flex items-baseline justify-between px-0.5 ${lg ? "pt-4 pb-3" : "pt-3.5 pb-2.5"}`}
      >
        <span className="text-base font-extrabold">{t.sumTotal}</span>
        <b className={`font-display font-bold ${lg ? "text-[34px]" : "text-[32px]"}`}>{formatPrice(quote.total)}</b>
      </div>
      {quote.savings > 0 && (
        <div
          className={`${lg ? "mb-[18px]" : "mb-4"} inline-flex items-center gap-1.5 rounded-full bg-pastel-mint px-3 py-2 text-[13px] font-extrabold text-green-ink`}
        >
          <Check size={16} strokeWidth={3} aria-hidden="true" />
          {formatPrice(quote.savings)} {fill(t.saveTxt, { n: quote.minQty })}
        </div>
      )}
    </>
  );
}
