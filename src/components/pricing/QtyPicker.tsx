"use client";

import { QTY_SLIDER_MAX, QTY_SLIDER_STEP } from "@/data/pricing";
import type { Product } from "@/data/types";
import { t } from "@/i18n";
import { fill } from "@/lib/format";
import { getPriceType, type Quote } from "@/lib/price";

/**
 * Aantal kiezen: groot getal, slider, snelkeuzes en de minimum/600+-notitie.
 * Gedeeld door de prijscalculator (homepage, overzichten) en de productpagina.
 */
export function QtyPicker({
  id,
  product,
  quote,
  onChange,
  customPriceHref,
  compact = false,
}: {
  id: string;
  product: Product;
  quote: Quote;
  onChange: (qty: number) => void;
  /** WhatsApp-link voor een prijs op maat (meer dan het maximum). */
  customPriceHref: string;
  /** Productpagina: iets kleiner getal, zonder schaalverdeling onder de slider. */
  compact?: boolean;
}) {
  const type = getPriceType(product);
  const minQ = quote.minQty;
  const pct = `${(((Math.min(quote.qty, QTY_SLIDER_MAX) - minQ) / (QTY_SLIDER_MAX - minQ)) * 100).toFixed(1)}%`;

  return (
    <div>
      <div className="mb-1.5 flex items-end justify-between">
        <label className="m-0 block text-[13px] font-extrabold text-muted" htmlFor={id}>
          {t.lQty}
        </label>
        <div className={`font-display leading-none font-bold ${compact ? "text-[34px]" : "text-[38px]"}`} aria-hidden="true">
          {quote.qty}
          <small className="ml-1.5 font-sans text-sm font-bold text-muted">{t.pcs}</small>
        </div>
      </div>
      <div className={`${compact ? "pt-3" : "pt-3.5"} pb-1`}>
        <input
          id={id}
          className="range"
          type="range"
          min={minQ}
          max={QTY_SLIDER_MAX}
          step={QTY_SLIDER_STEP}
          value={quote.qty}
          aria-valuetext={`${quote.qty} ${t.pcs}`}
          onChange={(e) => onChange(parseInt(e.target.value, 10) || minQ)}
          style={{ background: `linear-gradient(to right, #2F5BD3 ${pct}, #E3E8F0 ${pct})` }}
        />
      </div>
      {!compact && (
        <div className="mt-2.5 flex justify-between text-xs font-bold text-muted" aria-hidden="true">
          <span>{minQ}</span>
          <span>200</span>
          <span>400</span>
          <span>{QTY_SLIDER_MAX}</span>
        </div>
      )}
      <div className={`${compact ? "mt-3" : "mt-3.5"} flex flex-wrap gap-2`}>
        {type.chips.map((n, i) => {
          const on = quote.qty === n;
          return (
            <button
              key={n}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(n)}
              className={`min-h-11 min-w-[58px] rounded-full border-0 px-3.5 text-sm leading-none font-extrabold ${
                on ? "bg-navy text-white" : "bg-soft text-navy"
              }`}
            >
              {i === type.chips.length - 1 ? `${n}+` : n}
            </button>
          );
        })}
      </div>
      <p className="mt-3 mb-0 text-[13px] font-semibold text-muted">
        {fill(t.minNote, { n: minQ })} {fill(t.bigNote, { n: QTY_SLIDER_MAX })}{" "}
        <a href={customPriceHref} target="_blank" rel="noopener" className="text-inherit underline">
          {t.bigNoteLink}
        </a>
      </p>
    </div>
  );
}
