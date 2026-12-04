"use client";

import { Check, Heart, MessageCircleMore, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SectionSub, SectionTitle } from "@/components/home/ui";
import { AddonList } from "@/components/pricing/AddonList";
import { TierTable } from "@/components/pricing/TierTable";
import { getCardPreset, TEMPLATE_LANGS } from "@/data/cardTemplates";
import { QTY_SLIDER_MAX, QTY_SLIDER_STEP } from "@/data/pricing";
import { PROMO } from "@/data/promo";
import type { CardPersonalization, Product, TemplateLang } from "@/data/types";
import { t } from "@/i18n";
import { addPackageToCart, requestSample, toggleFavorite } from "@/lib/actions";
import { fill, formatPrice } from "@/lib/format";
import { useWhatsappHref } from "@/lib/hooks";
import { calculateQuote, getAddonLines, getFromPrice, getPriceType } from "@/lib/price";
import { categoryPath, ROUTES } from "@/lib/routes";
import { useCalculator } from "@/store/calculator";
import { selectCartCount, useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useUi } from "@/store/ui";
import { CardLivePreview } from "./CardLivePreview";
import { ProductCard } from "./ProductCard";

const labelCls = "mb-1.5 block text-[13px] font-extrabold text-muted";
const inputCls =
  "min-h-12 w-full rounded-[14px] border-2 border-line bg-field px-3.5 text-[15px] font-bold text-navy outline-none transition-[border-color,background] focus:border-blue focus:bg-white";

interface ProductEditorProps {
  product: Product;
  related: { isSet: boolean; items: Product[] };
}

/**
 * Productpagina (/[categorie]/[slug]):
 * - Links: live voorvertoning (voorkant / achterkant / envelop), sticky op desktop.
 * - Rechts: NL/TR/EN voorbeeldtaal + live tekstvelden + aantal, extra's, prijs en knoppen.
 * - Onder: "Bijpassend in deze set" (of vergelijkbare modellen).
 * - Mobiel: voorvertoning boven, formulier onder, vaste balk onderaan met prijs + knop.
 */
export function ProductEditor({ product, related }: ProductEditorProps) {
  const [templateLang, setTemplateLang] = useState<TemplateLang>("nl");
  const [text, setText] = useState<CardPersonalization>(() => getCardPreset(product, "nl"));

  const qty = useCalculator((s) => s.qty);
  const addons = useCalculator((s) => s.addons);
  const ribbonColor = useCalculator((s) => s.ribbonColor);
  const setQty = useCalculator((s) => s.setQty);
  const toggleAddon = useCalculator((s) => s.toggleAddon);
  const setRibbonColor = useCalculator((s) => s.setRibbonColor);

  const promoApplied = useUi((s) => s.promoApplied);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const isFav = useFavorites((s) => s.ids.includes(product.id));
  const sampled = useCart((s) => s.samples.includes(product.id));
  const hasPkg = useCart((s) => s.pkg?.productId === product.id);
  const cartCount = useCart(selectCartCount);

  // Sync het geopende product naar de calculatorstore (zodat WhatsApp en aantallen kloppen).
  useEffect(() => {
    const state = useCalculator.getState();
    if (state.productId !== product.id) {
      state.setProduct(product.id);
    }
    // Bij geschept papier standaard satijnen lint aanzetten als er nog geen keuze is gemaakt.
    if (product.style === "cotton" && state.addons.ribbon === undefined) {
      useCalculator.setState((s) => ({ addons: { ...s.addons, ribbon: true } }));
    }
  }, [product.id, product.style]);

  const quote = calculateQuote({ product, qty, addons, promoApplied });
  const type = getPriceType(product);
  const minQ = quote.minQty;
  const pct = `${(((Math.min(quote.qty, QTY_SLIDER_MAX) - minQ) / (QTY_SLIDER_MAX - minQ)) * 100).toFixed(1)}%`;

  const waQuoteHref = useWhatsappHref("quote");
  const waCustomHref = useWhatsappHref("custom");

  const catSeo = t.seo.categories[product.cat];
  const catLabel = t.categories[product.cat];
  const tag = t.productTags[product.id as keyof typeof t.productTags];
  const isPlace = product.cat === "place";
  const isProgram = product.cat === "program";

  const switchTemplate = (lang: TemplateLang) => {
    setTemplateLang(lang);
    setText(getCardPreset(product, lang));
  };

  const updateField = (field: keyof Omit<CardPersonalization, "ribbonColor">, value: string) => {
    setText((prev) => ({ ...prev, [field]: value }));
  };

  const onAddPackage = () => {
    useCalculator.getState().setProduct(product.id);
    addPackageToCart(text);
  };

  const onSampleClick = () => {
    if (sampled) setCartOpen(true);
    else requestSample(product.id);
  };

  return (
    <>
      <section className="pt-6 pb-14 max-[640px]:pb-10">
        <div className="wrap">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-3 text-sm font-bold text-muted">
            <Link href={ROUTES.home} className="inline-flex min-h-11 items-center text-blue no-underline">
              {t.home}
            </Link>{" "}
            ›{" "}
            <Link href={categoryPath(product.cat)} className="inline-flex min-h-11 items-center text-blue no-underline">
              {catSeo.h1}
            </Link>{" "}
            › <span aria-current="page">{product.name}</span>
          </nav>

          {/* 2-koloms editor: links sticky preview, rechts formulier + calculator */}
          <div className="grid grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] items-start gap-7 max-[960px]:grid-cols-1">
            {/* Linkerkolom: live voorvertoning */}
            <div className="sticky top-[146px] max-[960px]:static">
              <CardLivePreview
                product={product}
                text={text}
                addons={addons}
                ribbonColor={ribbonColor}
                lang={templateLang}
              />
            </div>

            {/* Rechterkolom: kop + live tekst + aantal/extra's + prijs */}
            <div className="flex flex-col gap-5">
              {/* Modelkop */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-soft px-3 py-1.5 text-xs font-extrabold text-navy">{tag}</span>
                    <span className="text-sm font-bold text-muted">
                      {catLabel} · {t.styles[product.style]}
                    </span>
                  </div>
                  <h1 className="m-0 font-display text-[38px] leading-[1.08] font-bold text-navy max-[640px]:text-[30px]">
                    {product.name}
                  </h1>
                  <p className="mt-1.5 mb-0 text-sm font-bold text-muted">
                    {t.from}{" "}
                    <b className="font-display text-2xl font-bold text-price">{formatPrice(getFromPrice(product))}</b>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={isFav ? t.favRemove : t.favAdd}
                  aria-pressed={isFav}
                  onClick={() => toggleFavorite(product.id)}
                  className={`flex size-12 flex-none items-center justify-center rounded-full border-2 border-line bg-white transition-transform hover:scale-105 ${
                    isFav ? "border-orange/40 text-orange" : "text-navy"
                  }`}
                >
                  <Heart size={22} strokeWidth={2.2} fill={isFav ? "currentColor" : "none"} aria-hidden="true" />
                </button>
              </div>

              {/* Paneel 1: Tekst live aanpassen */}
              <div className="rounded-panel border-2 border-line-soft bg-white p-6 max-[560px]:p-5">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="m-0 font-display text-[22px] leading-[1.15] font-bold text-navy">{t.pdp.editH}</h2>
                    <p className="mt-1 mb-0 text-[13px] leading-[1.45] font-semibold text-muted">{t.pdp.editSub}</p>
                  </div>
                </div>

                {/* Voorbeeldtaal NL / TR / EN */}
                <div className="mb-4">
                  <span className={labelCls}>{t.pdp.templateLbl}</span>
                  <div role="group" aria-label={t.pdp.templateLbl} className="flex flex-wrap gap-2">
                    {TEMPLATE_LANGS.map((l) => {
                      const active = templateLang === l.id;
                      return (
                        <button
                          key={l.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => switchTemplate(l.id)}
                          className={`min-h-11 rounded-full border-2 px-4 text-sm leading-none font-extrabold transition-colors ${
                            active
                              ? "border-blue bg-blue-tint text-blue"
                              : "border-line bg-white text-navy hover:border-navy"
                          }`}
                        >
                          {l.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live invulvelden */}
                <div className="grid grid-cols-2 gap-3.5 max-[560px]:grid-cols-1">
                  <div className="col-span-full">
                    <label htmlFor="pdp-names" className={labelCls}>
                      {t.pdp.namesLbl}
                    </label>
                    <input
                      id="pdp-names"
                      type="text"
                      value={text.names}
                      onChange={(e) => updateField("names", e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="col-span-full">
                    <label htmlFor="pdp-eyebrow" className={labelCls}>
                      {t.pdp.eyebrowLbl}
                    </label>
                    <input
                      id="pdp-eyebrow"
                      type="text"
                      value={text.eyebrow}
                      onChange={(e) => updateField("eyebrow", e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="pdp-date" className={labelCls}>
                      {t.pdp.dateLbl}
                    </label>
                    <input
                      id="pdp-date"
                      type="text"
                      value={text.date}
                      onChange={(e) => updateField("date", e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  {!isPlace && !isProgram && (
                    <div>
                      <label htmlFor="pdp-time" className={labelCls}>
                        {t.pdp.timeLbl}
                      </label>
                      <input
                        id="pdp-time"
                        type="text"
                        value={text.time}
                        onChange={(e) => updateField("time", e.target.value)}
                        className={inputCls}
                      />
                    </div>
                  )}
                  {!isPlace && (
                    <div className="col-span-full">
                      <label htmlFor="pdp-venue" className={labelCls}>
                        {t.pdp.venueLbl}
                      </label>
                      <input
                        id="pdp-venue"
                        type="text"
                        value={text.venue}
                        onChange={(e) => updateField("venue", e.target.value)}
                        className={inputCls}
                      />
                    </div>
                  )}
                  <div className="col-span-full">
                    <label htmlFor="pdp-note" className={labelCls}>
                      {t.pdp.noteLbl}
                    </label>
                    <textarea
                      id="pdp-note"
                      rows={2}
                      value={text.note}
                      onChange={(e) => updateField("note", e.target.value)}
                      className={`${inputCls} min-h-[80px] resize-y py-3`}
                    />
                  </div>
                </div>
              </div>

              {/* Paneel 2: Aantal, staffelprijs, extra's & totaalprijs */}
              <div className="rounded-panel bg-soft2 p-6 max-[560px]:p-5">
                {/* Aantal */}
                <div className="mb-6 rounded-[20px] bg-white p-5">
                  <div className="mb-1.5 flex items-end justify-between">
                    <label className="m-0 block text-[13px] font-extrabold text-muted" htmlFor="pdp-qty">
                      {t.lQty}
                    </label>
                    <div className="font-display text-[34px] leading-none font-bold" aria-hidden="true">
                      {quote.qty}
                      <small className="ml-1.5 font-sans text-sm font-bold text-muted">{t.pcs}</small>
                    </div>
                  </div>
                  <div className="pt-3 pb-1">
                    <input
                      id="pdp-qty"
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
                  <div className="mt-3 flex flex-wrap gap-2">
                    {type.chips.map((n, i) => {
                      const on = quote.qty === n;
                      return (
                        <button
                          key={n}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setQty(n)}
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
                    <a href={waCustomHref} target="_blank" rel="noopener" className="text-inherit underline">
                      {t.bigNoteLink}
                    </a>
                  </p>
                  <div className="mt-5">
                    <span className="mb-2 block text-[13px] font-extrabold text-muted">{t.lTiers}</span>
                    <TierTable product={product} activeIndex={quote.tierIndex} />
                  </div>
                </div>

                {/* Extra's + satijnen lintkleur */}
                <fieldset className="m-0 mb-6 rounded-[20px] border-0 bg-white p-5">
                  <legend className="mb-2.5 p-0 text-[13px] font-extrabold text-muted">{t.lAddons}</legend>
                  <AddonList
                    lines={getAddonLines(product, addons)}
                    onToggle={toggleAddon}
                    ribbonColor={ribbonColor}
                    onRibbonColor={setRibbonColor}
                  />
                </fieldset>

                {/* Prijsoverzicht + knoppen */}
                <div className="rounded-[20px] bg-white p-5" aria-live="polite">
                  <div className="mb-2.5 flex items-baseline justify-between gap-2 rounded-[18px] bg-orange-tint px-4 py-3.5">
                    <span className="text-sm font-extrabold text-orange-ink">{t.perPiece}</span>
                    <b className="font-display text-[38px] leading-none font-bold text-price">{formatPrice(quote.unit)}</b>
                  </div>
                  <div className="flex justify-between gap-3 border-b-2 border-dashed border-line-soft px-0.5 py-2.5 text-sm font-bold text-body2">
                    <span>
                      {catLabel} · {quote.qty} × {formatPrice(quote.unitBase)}
                    </span>
                    <span>{formatPrice(quote.baseTotal)}</span>
                  </div>
                  <div className="flex justify-between gap-3 border-b-2 border-dashed border-line-soft px-0.5 py-2.5 text-sm font-bold text-body2">
                    <span>
                      {t.sumAdd} · {quote.qty} × {formatPrice(quote.addonUnit)}
                    </span>
                    <span>{formatPrice(quote.addonTotal)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between gap-3 border-b-2 border-dashed border-line-soft px-0.5 py-2.5 text-sm font-bold text-green-ink">
                      <span>
                        {t.promoLine} · {PROMO.code}
                      </span>
                      <span>−{formatPrice(quote.discount)}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between px-0.5 pt-3.5 pb-2.5">
                    <span className="text-base font-extrabold">{t.sumTotal}</span>
                    <b className="font-display text-[32px] font-bold">{formatPrice(quote.total)}</b>
                  </div>
                  {quote.savings > 0 && (
                    <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-pastel-mint px-3 py-2 text-[13px] font-extrabold text-green-ink">
                      <Check size={16} strokeWidth={3} aria-hidden="true" />
                      {formatPrice(quote.savings)} {fill(t.saveTxt, { n: quote.minQty })}
                    </div>
                  )}
                  <button type="button" className="btn btn-blue w-full" onClick={onAddPackage}>
                    {hasPkg ? t.ctaPkgDone : t.ctaPkg}
                  </button>
                  <button type="button" className="btn btn-outline mt-2.5 w-full" onClick={onSampleClick}>
                    {sampled ? t.sampled : t.navSample}
                  </button>
                  <a
                    href={waQuoteHref}
                    target="_blank"
                    rel="noopener"
                    className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-extrabold text-whatsapp no-underline hover:bg-soft2"
                  >
                    <MessageCircleMore size={18} strokeWidth={2.3} aria-hidden="true" />
                    {t.pdp.waAsk}
                  </a>
                  <p className="mt-2 mb-0 text-center text-xs font-semibold text-muted">{t.sumFine}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bijpassend in deze set / Vergelijkbare modellen */}
      {related.items.length > 0 && (
        <section className="pt-4 pb-12 max-[640px]:pb-8">
          <div className="wrap">
            <div className="mb-5">
              <SectionTitle>{related.isSet ? t.pdp.relatedSetH : t.pdp.relatedMoreH}</SectionTitle>
              <SectionSub>{related.isSet ? t.pdp.relatedSetSub : t.pdp.relatedMoreSub}</SectionSub>
            </div>
            <div className="grid grid-cols-4 gap-4 max-[960px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-3">
              {related.items.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobiele vaste balk onderaan met live totaal + knop */}
      <div className="hidden max-[720px]:fixed max-[720px]:right-2.5 max-[720px]:bottom-2.5 max-[720px]:left-2.5 max-[720px]:z-[27] max-[720px]:flex max-[720px]:items-center max-[720px]:gap-2.5 max-[720px]:rounded-[22px] max-[720px]:bg-white max-[720px]:py-2.5 max-[720px]:pr-2.5 max-[720px]:pl-4 max-[720px]:shadow-mbar">
        <div className="min-w-0 flex-1">
          <small className="block truncate text-xs font-bold text-muted">
            {quote.qty} {t.pcs} · {product.name}
          </small>
          <b className="font-display text-[21px] font-bold text-price">{formatPrice(quote.total)}</b>
        </div>
        <button
          type="button"
          aria-label={`${t.cart} (${cartCount})`}
          onClick={() => setCartOpen(true)}
          className="btn btn-outline relative min-h-12 rounded-[14px] px-4"
        >
          <ShoppingBag size={18} strokeWidth={2.2} aria-hidden="true" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 h-[18px] min-w-[18px] rounded-full bg-orange px-[5px] text-center font-sans text-[11px] leading-[18px] font-extrabold text-white">
              {cartCount}
            </span>
          )}
        </button>
        <button type="button" onClick={onAddPackage} className="btn btn-blue min-h-12 rounded-[14px] px-4 text-base">
          {hasPkg ? t.ctaPkgDone : t.ctaPkg}
        </button>
      </div>
    </>
  );
}
