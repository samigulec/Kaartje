"use client";

import { ChevronDown } from "lucide-react";
import { SectionSub, SectionTitle } from "@/components/home/ui";
import { QTY_SLIDER_MAX, QTY_SLIDER_STEP } from "@/data/pricing";
import { PRODUCTS } from "@/data/products";
import { t } from "@/i18n";
import { fill } from "@/lib/format";
import { useCalculatorQuote, useWhatsappHref } from "@/lib/hooks";
import { getAddonLines, getPriceType } from "@/lib/price";
import { SECTION } from "@/lib/scroll";
import { useCalculator } from "@/store/calculator";
import { useUi } from "@/store/ui";
import { AddonList } from "./AddonList";
import { QuoteSummary } from "./QuoteSummary";
import { TierTable } from "./TierTable";

const labelCls = "mb-2.5 block text-[13px] font-extrabold text-muted";

export function PriceCalculator() {
  const { product, quote } = useCalculatorQuote();
  const { addons, ribbonColor, setProduct, setQty, toggleAddon, setRibbonColor } = useCalculator();
  const promoApplied = useUi((s) => s.promoApplied);
  const customPriceHref = useWhatsappHref("custom");
  const type = getPriceType(product);
  const minQ = quote.minQty;
  const pct = `${(((Math.min(quote.qty, QTY_SLIDER_MAX) - minQ) / (QTY_SLIDER_MAX - minQ)) * 100).toFixed(1)}%`;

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
                <div className="mb-1.5 flex items-end justify-between">
                  <label className={`${labelCls} !m-0`} htmlFor="c-qty">
                    {t.lQty}
                  </label>
                  <div className="font-display text-[38px] leading-none font-bold" aria-hidden="true">
                    {quote.qty}
                    <small className="ml-1.5 font-sans text-sm font-bold text-muted">{t.pcs}</small>
                  </div>
                </div>
                <div className="pt-3.5 pb-1">
                  <input
                    id="c-qty"
                    className="range"
                    type="range"
                    min={minQ}
                    max={QTY_SLIDER_MAX}
                    step={QTY_SLIDER_STEP}
                    value={quote.qty}
                    aria-valuetext={`${quote.qty} ${t.pcs}`}
                    onChange={(e) => setQty(parseInt(e.target.value, 10) || minQ)}
                    style={{ background: `linear-gradient(to right, #2F5BD3 ${pct}, #E3E8F0 ${pct})` }}
                  />
                </div>
                <div className="mt-2.5 flex justify-between text-xs font-bold text-muted" aria-hidden="true">
                  <span>{minQ}</span>
                  <span>200</span>
                  <span>400</span>
                  <span>{QTY_SLIDER_MAX}</span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {type.chips.map((n, i) => {
                    const on = quote.qty === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setQty(n)}
                        className={`min-h-11 min-w-[60px] rounded-full border-0 px-4 text-sm leading-none font-extrabold ${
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
