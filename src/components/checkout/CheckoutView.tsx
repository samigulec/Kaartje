"use client";

import { AlertCircle, Check, Lock, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SectionSub, SectionTitle } from "@/components/home/ui";
import { PASTEL_BG } from "@/data/categories";
import { SAMPLE_PRICE } from "@/data/pricing";
import { getProduct } from "@/data/products";
import { PROMO } from "@/data/promo";
import { t } from "@/i18n";
import { checkoutText as c } from "@/i18n/checkout";
import { fill, formatPrice } from "@/lib/format";
import {
  calculateOrderPricing,
  isPromoCodeValid,
  validateCustomer,
  type CustomerAddress,
  type CustomerFieldError,
} from "@/lib/order";
import { getAddonLines, getPriceType } from "@/lib/price";
import { productPath, ROUTES } from "@/lib/routes";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";

const labelCls = "mb-1.5 block text-[13px] font-extrabold text-muted";
const inputBase =
  "min-h-12 w-full rounded-[14px] border-2 bg-field px-3.5 text-[15px] font-bold text-navy outline-none transition-[border-color,background] focus:border-blue focus:bg-white";

const EMPTY_CUSTOMER: CustomerAddress = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  postcode: "",
  houseNumber: "",
  addition: "",
  street: "",
  city: "",
  notes: "",
  acceptTerms: false,
};

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p role="alert" className="mt-1 mb-0 text-xs font-extrabold text-price">
      {msg}
    </p>
  );
}

/**
 * /winkelmand: winkelmand-overzicht, kortingscode, NL-bezorgadres met postcode + huisnummer
 * validatie en betaling starten via Mollie iDEAL (testmodus).
 */
export function CheckoutView({ mollieReady }: { mollieReady: boolean }) {
  const hydrated = useUi((s) => s.hydrated);
  const promoApplied = useUi((s) => s.promoApplied);
  const setPromoApplied = useUi((s) => s.setPromoApplied);
  const { samples, pkg, removeSample, updatePackage, removePackage } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState<string | null>(null);
  const [customer, setCustomer] = useState<CustomerAddress>(EMPTY_CUSTOMER);
  const [fieldErrors, setFieldErrors] = useState<CustomerFieldError>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const pkgProduct = useMemo(() => (pkg ? getProduct(pkg.productId) : null), [pkg]);
  const pricing = useMemo(
    () => calculateOrderPricing({ samples, pkg, promoCode: promoApplied ? PROMO.code : null }),
    [samples, pkg, promoApplied],
  );

  const empty = hydrated && samples.length === 0 && !pkg;

  const setField = <K extends keyof CustomerAddress>(key: K, value: CustomerAddress[K]) => {
    setCustomer((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const applyPromoCode = () => {
    setPromoError(null);
    if (!pkg) {
      setPromoError(c.promoSamplesOnly);
      return;
    }
    if (!isPromoCodeValid(promoInput)) {
      setPromoError(c.promoInvalid);
      return;
    }
    setPromoApplied(true);
    setPromoInput("");
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const check = validateCustomer(customer);
    if (!check.ok) {
      setFieldErrors(check.errors);
      setSubmitError("Controleer de gemarkeerde velden.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          samples,
          pkg,
          promoCode: promoApplied ? PROMO.code : null,
          customer: check.customer,
        }),
      });
      const data = (await res.json()) as {
        checkoutUrl?: string;
        error?: string;
        fieldErrors?: CustomerFieldError;
      };

      if (!res.ok || !data.checkoutUrl) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(data.error || c.genericError);
        setSubmitting(false);
        return;
      }

      window.location.assign(data.checkoutUrl);
    } catch {
      setSubmitError(c.genericError);
      setSubmitting(false);
    }
  };

  const fieldCls = (key: keyof CustomerAddress) =>
    `${inputBase} ${fieldErrors[key] ? "border-price bg-orange-tint/40" : "border-line"}`;

  if (!hydrated) {
    return (
      <section className="pt-8 pb-16">
        <div className="wrap min-h-[50vh]" />
      </section>
    );
  }

  return (
    <section className="pt-7 pb-24 max-[640px]:pb-24">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-1.5 text-sm font-bold text-muted">
          <Link href={ROUTES.home} className="inline-flex min-h-11 items-center text-blue no-underline">
            {t.home}
          </Link>{" "}
          › <span aria-current="page">{t.cart}</span>
        </nav>

        <div className="mb-6">
          <SectionTitle as="h1">{c.cartTitle}</SectionTitle>
          <SectionSub>{c.cartSub}</SectionSub>
        </div>

        {empty ? (
          <div className="rounded-[28px] bg-soft2 px-6 py-12 text-center">
            <b className="mb-2 block font-display text-2xl text-navy">{c.emptyH}</b>
            <p className="mx-auto mt-0 mb-6 max-w-[420px] text-[15px] font-semibold text-muted">{c.emptyP}</p>
            <Link href={ROUTES.all} className="btn btn-blue">
              {c.emptyCta}
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] items-start gap-6 max-[960px]:grid-cols-1">
            {/* Linkerkolom: items + kortingscode + adresformulier */}
            <div className="flex flex-col gap-5">
              {/* 1. Items in winkelmand */}
              <div className="rounded-panel border-2 border-line-soft bg-white p-6 max-[560px]:p-5">
                <h2 className="m-0 mb-3 font-display text-2xl font-bold text-navy">{c.itemsH}</h2>

                {pkg && pkgProduct && pricing.pkgQuote && (
                  <div className="border-b-2 border-dashed border-line-soft py-4 first:pt-1 last:border-b-0">
                    <div className="flex items-start gap-3.5">
                      <span className="flex size-14 flex-none items-center justify-center rounded-2xl bg-pastel-sky font-display text-xl font-bold text-navy">
                        {pricing.pkgQuote.qty}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <Link
                            href={productPath(pkgProduct)}
                            className="font-display text-lg font-bold text-navy no-underline hover:text-blue"
                          >
                            {pkgProduct.name} · {t.categories[pkgProduct.cat]}
                          </Link>
                          <b className="font-display text-xl font-bold text-navy">
                            {formatPrice(pricing.pkgQuote.total)}
                          </b>
                        </div>
                        <p className="mt-0.5 mb-0 text-sm font-semibold text-muted">
                          {t.styles[pkgProduct.style]} · {pricing.pkgQuote.qty} {t.pcs} ·{" "}
                          {formatPrice(pricing.pkgQuote.unit)} / {t.pcsOne}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={t.remove}
                        onClick={removePackage}
                        className="flex size-11 flex-none items-center justify-center rounded-xl border-0 bg-transparent text-muted hover:bg-soft"
                      >
                        <X size={18} strokeWidth={2.4} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 pl-[70px] max-[560px]:pl-0">
                      {/* Snel aantal aanpassen */}
                      <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                        {getPriceType(pkgProduct).chips.map((n) => {
                          const active = pricing.pkgQuote?.qty === n;
                          return (
                            <button
                              key={n}
                              type="button"
                              aria-pressed={active}
                              onClick={() => updatePackage({ qty: n })}
                              className={`min-h-10 rounded-full border-0 px-3.5 text-xs leading-none font-extrabold whitespace-nowrap ${
                                active ? "bg-navy text-white" : "bg-soft text-navy hover:bg-soft-hover"
                              }`}
                            >
                              {n} {t.pcs}
                            </button>
                          );
                        })}
                      </div>

                      {/* Gekozen extra's */}
                      {getAddonLines(pkgProduct, pkg.addons).some((l) => l.on) && (
                        <p className="mt-0 mb-1 text-xs font-bold text-body2">
                          {t.sumAdd}:{" "}
                          {getAddonLines(pkgProduct, pkg.addons)
                            .filter((l) => l.on)
                            .map((l) => {
                              if (l.included) return `${t.addons[l.id]} (${t.included.toLowerCase()})`;
                              if (l.id === "ribbon" && pkg.ribbonColor) {
                                return `${t.addons[l.id]} (${t.ribbonColors[pkg.ribbonColor]})`;
                              }
                              return t.addons[l.id];
                            })
                            .join(", ")}
                        </p>
                      )}
                      {pkg.personalization?.names && (
                        <p className="mt-0 mb-1 text-xs font-bold text-body2">
                          {t.pdp.cartTextPrefix}: {pkg.personalization.names}
                        </p>
                      )}
                      <Link
                        href={productPath(pkgProduct)}
                        className="inline-flex min-h-9 items-center text-xs font-extrabold text-blue no-underline hover:underline"
                      >
                        {c.editModel} →
                      </Link>
                    </div>
                  </div>
                )}

                {samples.map((id) => {
                  const p = getProduct(id);
                  return (
                    <div
                      key={id}
                      className="flex items-center gap-3.5 border-b-2 border-dashed border-line-soft py-3.5 last:border-b-0"
                    >
                      <span
                        className={`flex size-14 flex-none items-center justify-center rounded-2xl font-display text-xl font-bold ${PASTEL_BG[p.pastel]}`}
                      >
                        1
                      </span>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={productPath(p)}
                          className="block font-display text-base font-bold text-navy no-underline hover:text-blue"
                        >
                          {p.name} · {t.categories[p.cat]}
                        </Link>
                        <span className="text-[13px] font-semibold text-muted">{t.sampleLine}</span>
                      </div>
                      <span className="font-display text-lg font-bold whitespace-nowrap">
                        {SAMPLE_PRICE === null ? t.samplePrice : formatPrice(SAMPLE_PRICE)}
                      </span>
                      <button
                        type="button"
                        aria-label={t.remove}
                        onClick={() => removeSample(id)}
                        className="flex size-11 flex-none items-center justify-center rounded-xl border-0 bg-transparent text-muted hover:bg-soft"
                      >
                        <X size={18} strokeWidth={2.4} aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}

                {/* Kortingscode */}
                <div className="mt-4 border-t-2 border-soft pt-4">
                  <label htmlFor="promo-code" className={labelCls}>
                    {c.promoH}
                  </label>
                  {promoApplied && pkg ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-pastel-mint px-4 py-3 text-sm font-extrabold text-green-ink">
                      <span className="flex items-center gap-2">
                        <Check size={16} strokeWidth={3} aria-hidden="true" />
                        {PROMO.code} · {c.promoActive}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPromoApplied(false)}
                        className="min-h-9 rounded-full border-0 bg-white/80 px-3 text-xs font-extrabold text-navy hover:bg-white"
                      >
                        {c.promoRemove}
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        id="promo-code"
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            applyPromoCode();
                          }
                        }}
                        placeholder={c.promoPh}
                        maxLength={24}
                        className={`${inputBase} border-line uppercase`}
                      />
                      <button
                        type="button"
                        onClick={applyPromoCode}
                        className="btn btn-navy flex-none px-5 text-base"
                      >
                        {c.promoApply}
                      </button>
                    </div>
                  )}
                  {promoError && (
                    <p role="alert" className="mt-1.5 mb-0 text-xs font-extrabold text-price">
                      {promoError}
                    </p>
                  )}
                </div>
              </div>

              {/* 2. Bezorgadres (NL) */}
              <div className="rounded-panel border-2 border-line-soft bg-white p-6 max-[560px]:p-5">
                <h2 className="m-0 mb-1 font-display text-2xl font-bold text-navy">{c.addressH}</h2>
                <p className="mt-0 mb-5 text-sm font-semibold text-muted">{c.addressSub}</p>

                <div className="grid grid-cols-2 gap-3.5 max-[560px]:grid-cols-1">
                  <div>
                    <label htmlFor="co-first" className={labelCls}>
                      {c.firstName} *
                    </label>
                    <input
                      id="co-first"
                      type="text"
                      autoComplete="given-name"
                      maxLength={60}
                      value={customer.firstName}
                      onChange={(e) => setField("firstName", e.target.value)}
                      className={fieldCls("firstName")}
                    />
                    <FieldError msg={fieldErrors.firstName} />
                  </div>
                  <div>
                    <label htmlFor="co-last" className={labelCls}>
                      {c.lastName} *
                    </label>
                    <input
                      id="co-last"
                      type="text"
                      autoComplete="family-name"
                      maxLength={60}
                      value={customer.lastName}
                      onChange={(e) => setField("lastName", e.target.value)}
                      className={fieldCls("lastName")}
                    />
                    <FieldError msg={fieldErrors.lastName} />
                  </div>
                  <div>
                    <label htmlFor="co-email" className={labelCls}>
                      {c.email} *
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      autoComplete="email"
                      maxLength={120}
                      value={customer.email}
                      onChange={(e) => setField("email", e.target.value)}
                      className={fieldCls("email")}
                    />
                    <FieldError msg={fieldErrors.email} />
                  </div>
                  <div>
                    <label htmlFor="co-phone" className={labelCls}>
                      {c.phone}
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      value={customer.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                      className={fieldCls("phone")}
                    />
                    <FieldError msg={fieldErrors.phone} />
                  </div>

                  {/* NL Postcode + Huisnummer + Toevoeging */}
                  <div className="col-span-full grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,0.8fr)] gap-3 max-[560px]:grid-cols-2">
                    <div>
                      <label htmlFor="co-postcode" className={labelCls}>
                        {c.postcode} *
                      </label>
                      <input
                        id="co-postcode"
                        type="text"
                        autoComplete="postal-code"
                        placeholder={c.postcodePh}
                        maxLength={10}
                        value={customer.postcode}
                        onChange={(e) => setField("postcode", e.target.value)}
                        className={`${fieldCls("postcode")} uppercase`}
                      />
                      <FieldError msg={fieldErrors.postcode} />
                    </div>
                    <div>
                      <label htmlFor="co-huisnr" className={labelCls}>
                        {c.houseNumber} *
                      </label>
                      <input
                        id="co-huisnr"
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        value={customer.houseNumber}
                        onChange={(e) => setField("houseNumber", e.target.value)}
                        className={fieldCls("houseNumber")}
                      />
                      <FieldError msg={fieldErrors.houseNumber} />
                    </div>
                    <div className="max-[560px]:col-span-2">
                      <label htmlFor="co-add" className={labelCls}>
                        {c.addition}
                      </label>
                      <input
                        id="co-add"
                        type="text"
                        maxLength={12}
                        value={customer.addition}
                        onChange={(e) => setField("addition", e.target.value)}
                        className={fieldCls("addition")}
                      />
                      <FieldError msg={fieldErrors.addition} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-street" className={labelCls}>
                      {c.street} *
                    </label>
                    <input
                      id="co-street"
                      type="text"
                      autoComplete="address-line1"
                      maxLength={100}
                      value={customer.street}
                      onChange={(e) => setField("street", e.target.value)}
                      className={fieldCls("street")}
                    />
                    <FieldError msg={fieldErrors.street} />
                  </div>
                  <div>
                    <label htmlFor="co-city" className={labelCls}>
                      {c.city} *
                    </label>
                    <input
                      id="co-city"
                      type="text"
                      autoComplete="address-level2"
                      maxLength={80}
                      value={customer.city}
                      onChange={(e) => setField("city", e.target.value)}
                      className={fieldCls("city")}
                    />
                    <FieldError msg={fieldErrors.city} />
                  </div>

                  <div className="col-span-full">
                    <label htmlFor="co-notes" className={labelCls}>
                      {c.notes}
                    </label>
                    <textarea
                      id="co-notes"
                      rows={2}
                      maxLength={500}
                      placeholder={c.notesPh}
                      value={customer.notes}
                      onChange={(e) => setField("notes", e.target.value)}
                      className={`${fieldCls("notes")} min-h-[82px] resize-y py-3`}
                    />
                    <FieldError msg={fieldErrors.notes} />
                  </div>

                  {/* Voorwaarden (altijd standaard uit) */}
                  <div className="col-span-full pt-1">
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl bg-soft2 p-3.5 text-sm font-bold text-body2">
                      <input
                        type="checkbox"
                        checked={customer.acceptTerms}
                        onChange={(e) => setField("acceptTerms", e.target.checked)}
                        className="mt-0.5 size-5 flex-none cursor-pointer accent-blue"
                      />
                      <span>{c.terms}</span>
                    </label>
                    <FieldError msg={fieldErrors.acceptTerms} />
                  </div>
                </div>
              </div>
            </div>

            {/* Rechterkolom: sticky samenvatting + iDEAL betaalknop */}
            <aside className="sticky top-[146px] rounded-panel bg-soft2 p-6 max-[960px]:static max-[560px]:p-5">
              <div className="rounded-[22px] bg-white p-6 max-[560px]:p-5">
                <h2 className="m-0 mb-4 font-display text-2xl font-bold text-navy">{c.summaryH}</h2>

                {pricing.pkgQuote && pkgProduct && (
                  <>
                    <div className="flex justify-between gap-3 border-b-2 border-dashed border-line-soft py-2.5 text-sm font-bold text-body2">
                      <span>
                        {pkgProduct.name} · {pricing.pkgQuote.qty} × {formatPrice(pricing.pkgQuote.unitBase)}
                      </span>
                      <span>{formatPrice(pricing.pkgQuote.baseTotal)}</span>
                    </div>
                    <div className="flex justify-between gap-3 border-b-2 border-dashed border-line-soft py-2.5 text-sm font-bold text-body2">
                      <span>
                        {t.sumAdd} · {pricing.pkgQuote.qty} × {formatPrice(pricing.pkgQuote.addonUnit)}
                      </span>
                      <span>{formatPrice(pricing.pkgQuote.addonTotal)}</span>
                    </div>
                    {pricing.promoApplied && pricing.pkgQuote.discount > 0 && (
                      <div className="flex justify-between gap-3 border-b-2 border-dashed border-line-soft py-2.5 text-sm font-bold text-green-ink">
                        <span>
                          {t.promoLine} · {PROMO.code}
                        </span>
                        <span>−{formatPrice(pricing.pkgQuote.discount)}</span>
                      </div>
                    )}
                  </>
                )}

                {pricing.sampleCount > 0 && (
                  <div className="flex justify-between gap-3 border-b-2 border-dashed border-line-soft py-2.5 text-sm font-bold text-body2">
                    <span>
                      {c.samplesRow} ({pricing.sampleCount}×)
                    </span>
                    <span>
                      {pricing.sampleUnitCents === null ? t.samplePrice : formatPrice(pricing.sampleTotalCents)}
                    </span>
                  </div>
                )}

                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className="flex items-baseline justify-between pt-4 pb-2"
                >
                  <span className="text-base font-extrabold">{t.sumTotal}</span>
                  <b className="font-display text-[34px] font-bold text-navy">{formatPrice(pricing.totalCents)}</b>
                </div>
                <p className="mt-0 mb-4 text-xs font-bold text-muted">{t.vat}</p>

                {pricing.pkgQuote && pricing.pkgQuote.savings > 0 && (
                  <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-pastel-mint px-3 py-2 text-[13px] font-extrabold text-green-ink">
                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                    {formatPrice(pricing.pkgQuote.savings)} {fill(t.saveTxt, { n: pricing.pkgQuote.minQty })}
                  </div>
                )}

                {pricing.sampleCount > 0 && pricing.sampleUnitCents === null && (
                  <p className="mt-0 mb-4 rounded-2xl bg-pastel-sun px-3.5 py-2.5 text-xs font-bold text-navy">
                    {c.sampleNotice}
                  </p>
                )}

                {/* Betaalmethode: iDEAL via Mollie (testmodus) */}
                <div className="mb-4 flex items-center justify-between gap-2 rounded-2xl border-2 border-blue bg-blue-tint px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck size={20} strokeWidth={2.2} className="text-blue" aria-hidden="true" />
                    <div>
                      <b className="block text-sm font-extrabold text-navy">{c.payMethod}</b>
                      <span className="block text-[11px] font-bold text-muted">
                        {mollieReady ? c.testBadgeMollie : c.testBadgeLocal}
                      </span>
                    </div>
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-4 flex items-start gap-2 rounded-2xl bg-orange-tint px-3.5 py-3 text-xs font-extrabold text-orange-ink"
                  >
                    <AlertCircle size={16} strokeWidth={2.5} className="mt-0.5 flex-none" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button type="submit" disabled={submitting} className="btn btn-blue w-full">
                  <Lock size={17} strokeWidth={2.4} aria-hidden="true" />
                  {submitting ? c.payingCta : c.payCta}
                </button>
                <p className="mt-3 mb-0 text-center text-xs font-semibold text-muted">{c.payFine}</p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
