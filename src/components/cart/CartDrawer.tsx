"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { PASTEL_BG } from "@/data/categories";
import { SAMPLE_PRICE } from "@/data/pricing";
import { getProduct } from "@/data/products";
import { PROMO } from "@/data/promo";
import { t } from "@/i18n";
import { formatPrice } from "@/lib/format";
import { calculateQuote } from "@/lib/price";
import { ROUTES } from "@/lib/routes";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={t.remove}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-xl border-0 bg-transparent text-muted hover:bg-soft"
    >
      <X size={18} strokeWidth={2.4} aria-hidden="true" />
    </button>
  );
}

const itemCls = "flex items-center gap-3 border-b-2 border-dashed border-line-soft py-3";
const thumbCls = "flex size-[52px] flex-none items-center justify-center rounded-[14px] font-display text-xl font-bold";

/** Winkelmand: proefdrukken + één pakket (model × aantal). */
export function CartDrawer() {
  const open = useUi((s) => s.cartOpen);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const promoApplied = useUi((s) => s.promoApplied);
  const { samples, pkg, removeSample, removePackage } = useCart();

  const pkgView = useMemo(() => {
    if (!pkg) return null;
    const product = getProduct(pkg.productId);
    return { product, quote: calculateQuote({ product, qty: pkg.qty, addons: pkg.addons, promoApplied }) };
  }, [pkg, promoApplied]);

  const empty = samples.length === 0 && !pkg;

  return (
    <Drawer
      open={open}
      onClose={() => setCartOpen(false)}
      side="right"
      title={t.cart}
      footer={
        empty ? (
          <button type="button" disabled className="btn btn-blue w-full">
            {t.checkout}
          </button>
        ) : (
          <Link href={ROUTES.cart} onClick={() => setCartOpen(false)} className="btn btn-blue w-full">
            {t.checkout}
          </Link>
        )
      }
    >
      {empty && <div className="px-2.5 py-10 text-center font-bold text-muted">{t.cartEmpty}</div>}
      {pkgView && (
        <div className={itemCls}>
          <span className={`${thumbCls} bg-pastel-sky`}>{pkgView.quote.qty}</span>
          <div className="min-w-0 flex-1">
            <b className="block text-[15px]">
              {pkgView.product.name} · {t.categories[pkgView.product.cat]}
            </b>
            <span className="block text-[13px] font-semibold text-muted">
              {pkgView.quote.qty} {t.pcs} · {formatPrice(pkgView.quote.unit)} / {t.pcsOne}
            </span>
            {pkg?.personalization?.names && (
              <span className="mt-0.5 block truncate text-xs font-bold text-body2">
                {t.pdp.cartTextPrefix}: {pkg.personalization.names}
              </span>
            )}
            {pkg?.addons.ribbon && pkg.ribbonColor && (
              <span className="mt-0.5 block text-xs font-semibold text-muted">
                {t.pdp.cartRibbonPrefix}: {t.ribbonColors[pkg.ribbonColor]}
              </span>
            )}
            {promoApplied && pkgView.quote.discount > 0 && (
              <span className="mt-0.5 block text-xs font-extrabold text-green-ink">
                {PROMO.code} (−{formatPrice(pkgView.quote.discount)})
              </span>
            )}
          </div>
          <span className="font-display text-[17px] font-bold whitespace-nowrap">{formatPrice(pkgView.quote.total)}</span>
          <RemoveButton onClick={removePackage} />
        </div>
      )}
      {samples.map((id) => {
        const p = getProduct(id);
        return (
          <div key={id} className={itemCls}>
            <span className={`${thumbCls} ${PASTEL_BG[p.pastel]}`}>1</span>
            <div className="min-w-0 flex-1">
              <b className="block text-[15px]">
                {p.name} · {t.categories[p.cat]}
              </b>
              <span className="text-[13px] font-semibold text-muted">{t.sampleLine}</span>
            </div>
            <span className="font-display text-[17px] font-bold whitespace-nowrap">
              {SAMPLE_PRICE === null ? t.samplePrice : formatPrice(SAMPLE_PRICE)}
            </span>
            <RemoveButton onClick={() => removeSample(id)} />
          </div>
        );
      })}
    </Drawer>
  );
}
