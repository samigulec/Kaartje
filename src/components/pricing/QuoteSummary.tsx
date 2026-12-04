"use client";

import type { Product } from "@/data/types";
import { t } from "@/i18n";
import { addPackageToCart, requestCurrentSample } from "@/lib/actions";
import type { Quote } from "@/lib/price";
import { useCart } from "@/store/cart";
import { QuoteLines } from "./QuoteLines";

/** Sticky samenvatting: prijs per stuk, regels, korting, totaal, voordeel. */
export function QuoteSummary({ product, quote, promoApplied }: { product: Product; quote: Quote; promoApplied: boolean }) {
  const hasPkg = useCart((s) => !!s.pkg);
  const catLabel = t.categories[product.cat];

  return (
    <aside
      className="sticky top-[150px] rounded-panel bg-white p-7 max-[960px]:static max-[560px]:rounded-[22px] max-[560px]:p-5"
    >
      <p className="m-0 font-display text-[28px] font-bold">{product.name}</p>
      <p className="mt-0.5 mb-[18px] text-sm font-bold text-muted">
        {catLabel} · {t.styles[product.style]} · {quote.qty} {t.pcs}
      </p>
      <QuoteLines product={product} quote={quote} promoApplied={promoApplied} />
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
