"use client";

import { ChevronDown } from "lucide-react";
import { SectionSub, SectionTitle } from "@/components/home/ui";
import { PRODUCTS } from "@/data/products";
import { t } from "@/i18n";
import { useCalculatorQuote, useWhatsappHref } from "@/lib/hooks";
import { getAddonLines } from "@/lib/price";
import { SECTION } from "@/lib/scroll";
import { useCalculator } from "@/store/calculator";
import { useUi } from "@/store/ui";
import { AddonList } from "./AddonList";
import { QtyPicker } from "./QtyPicker";
import { QuoteSummary } from "./QuoteSummary";
import { TierTable } from "./TierTable";

const labelCls = "mb-2.5 block text-[13px] font-extrabold text-muted";

export function PriceCalculator() {
  const { product, quote } = useCalculatorQuote();
  const { addons, ribbonColor, setProduct, setQty, toggleAddon, setRibbonColor } = useCalculator();
  const promoApplied = useUi((s) => s.promoApplied);
  const customPriceHref = useWhatsappHref("custom");

  return (
    <section id={SECTION.calculator} className="pt-6 pb-14 max-[640px]:pb-10">
      <div className="wrap">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionTitle>{t.cH}</SectionTitle>
            <SectionSub>{t.cSub}</SectionSub>
          </div>
        </div>
        <div className="rounded-calc bg-soft2 p-7 max-[560px]:-mx-3 max-[560px]:rounded-panel max-[560px]:p-3">
          <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start gap-5 max-[960px]:grid-cols-1">
            <div className="rounded-panel bg-white p-7 max-[560px]:rounded-[22px] max-[560px]:p-5">
              <div className="mb-6">
                <label className={labelCls} htmlFor="c-model">
                  {t.lModel}
                </label>
                <div className="relative">
                  <select
                    id="c-model"
                    value={product.id}
                    onChange={(e) => setProduct(e.target.value)}
                    className="min-h-[54px] w-full cursor-pointer appearance-none rounded-2xl border-0 bg-soft2 pr-11 pl-4 text-base font-extrabold text-navy"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — {t.categories[p.cat]} · {t.styles[p.style]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -mt-2" />
                </div>
              </div>

              <div className="mb-6">
                <QtyPicker id="c-qty" product={product} quote={quote} onChange={setQty} customPriceHref={customPriceHref} />
              </div>

              <div className="mb-6">
                <span className={labelCls}>{t.lTiers}</span>
                <TierTable product={product} activeIndex={quote.tierIndex} />
              </div>

              <fieldset className="m-0 border-0 p-0">
                <legend className={`${labelCls} p-0`}>{t.lAddons}</legend>
                <AddonList
                  lines={getAddonLines(product, addons)}
                  onToggle={toggleAddon}
                  ribbonColor={ribbonColor}
                  onRibbonColor={setRibbonColor}
                />
              </fieldset>
            </div>
            <QuoteSummary product={product} quote={quote} promoApplied={promoApplied} />
          </div>
        </div>
      </div>
    </section>
  );
}
