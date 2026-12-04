"use client";

import { ShoppingBag } from "lucide-react";
import type { Product } from "@/data/types";
import { t } from "@/i18n";
import { requestCurrentSample } from "@/lib/actions";
import { formatPrice } from "@/lib/format";
import { useCalculatorQuote } from "@/lib/hooks";
import type { Quote } from "@/lib/price";
import { selectCartCount, useCart } from "@/store/cart";
import { useUi } from "@/store/ui";

interface MobileBarProps {
  /** Productpagina: het getoonde model + offerte (anders: wat in de calculator staat). */
  current?: { product: Product; quote: Quote };
  /** Hoofdknop rechts (standaard: proefdruk bestellen). */
  cta?: { label: string; onClick: () => void };
}

/** Vaste balk onderaan (alleen ≤ 720px): totaalprijs, winkelmand en een hoofdknop. */
export function MobileBar({ current, cta }: MobileBarProps = {}) {
  const fromCalculator = useCalculatorQuote();
  const { product, quote } = current ?? fromCalculator;
  const cartCount = useCart(selectCartCount);
  const setCartOpen = useUi((s) => s.setCartOpen);

  return (
    <div className="hidden max-[720px]:fixed max-[720px]:right-2.5 max-[720px]:bottom-2.5 max-[720px]:left-2.5 max-[720px]:z-[27] max-[720px]:flex max-[720px]:items-center max-[720px]:gap-2 max-[720px]:rounded-[22px] max-[720px]:bg-white max-[720px]:py-2.5 max-[720px]:pr-2.5 max-[720px]:pl-3.5 max-[720px]:shadow-mbar">
      <div className="min-w-0 flex-1">
        <small className="block truncate text-xs font-bold text-muted">
          {quote.qty} {t.pcs} · {product.name} · {t.categories[product.cat]}
        </small>
        <b className="block font-display text-[19px] leading-tight font-bold whitespace-nowrap text-price">
          {formatPrice(quote.total)}
        </b>
      </div>
      <button
        type="button"
        aria-label={`${t.cart} (${cartCount})`}
        onClick={() => setCartOpen(true)}
        className="btn btn-outline relative min-h-12 flex-none rounded-[14px] px-3.5"
      >
        <ShoppingBag size={18} strokeWidth={2.2} aria-hidden="true" />
        {cartCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 h-[18px] min-w-[18px] rounded-full bg-orange px-[5px] text-center font-sans text-[11px] leading-[18px] font-extrabold text-white">
            {cartCount}
          </span>
        )}
      </button>
      <button
        type="button"
        onClick={cta?.onClick ?? requestCurrentSample}
        className="btn btn-blue min-h-12 flex-none rounded-[14px] px-4 text-[15px] whitespace-nowrap"
      >
        {cta?.label ?? t.mbarCta}
      </button>
    </div>
  );
}
