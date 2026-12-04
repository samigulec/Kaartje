import { SAMPLE_PRICE } from "@/data/pricing";
import { getProduct, PRODUCTS } from "@/data/products";
import { PROMO } from "@/data/promo";
import type { CardPersonalization, RibbonColorId } from "@/data/types";
import { calculateQuote, type AddonSelection, type Quote } from "./price";

/*
 * Bestelling, adresvalidatie (NL) en prijsberekening op de server (pure functies).
 * Bedragen worden altijd opnieuw berekend uit data/products + data/pricing;
 * de server vertrouwt nooit op bedragen uit de browser.
 */

export type OrderStatus = "open" | "pending" | "paid" | "failed" | "canceled" | "expired";
export type PaymentMode = "mollie-test" | "local-test";

export interface CustomerAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  postcode: string;
  houseNumber: string;
  addition: string;
  street: string;
  city: string;
  notes: string;
  acceptTerms: boolean;
}

export interface OrderPackageInput {
  productId: string;
  qty: number;
  addons: AddonSelection;
  ribbonColor?: RibbonColorId;
  personalization?: CardPersonalization;
}

export interface OrderDraftInput {
  samples: string[];
  pkg: OrderPackageInput | null;
  promoCode: string | null;
  customer: CustomerAddress;
}

export interface OrderPricing {
  pkgQuote: Quote | null;
  sampleCount: number;
  /** Prijs per proefdruk in cent, of null zolang SAMPLE_PRICE nog niet is ingesteld. */
  sampleUnitCents: number | null;
  sampleTotalCents: number;
  promoApplied: boolean;
  promoCode: string | null;
  /** Te betalen bedrag in hele centen (incl. btw). */
  totalCents: number;
  /** Bedrag in Mollie-formaat ("189.00"). */
  mollieAmount: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  /** Geheim token voor /bedankt?order=...&t=... zodat bestellingen niet te raden zijn. */
  statusToken: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatus;
  mode: PaymentMode;
  molliePaymentId?: string;
  samples: string[];
  pkg: OrderPackageInput | null;
  pricing: OrderPricing;
  customer: Omit<CustomerAddress, "acceptTerms">;
}

/** Publieke weergave voor /bedankt (zonder statusToken). */
export type PublicOrderView = Omit<OrderRecord, "statusToken">;

export type CustomerFieldError = Partial<Record<keyof CustomerAddress, string>>;

const NL_POSTCODE_RE = /^[1-9]\d{3}\s*[A-Za-z]{2}$/;
const HOUSE_NUMBER_RE = /^[1-9]\d{0,4}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "7031ew" → "7031 EW", of null bij ongeldig formaat. */
export function normalizeNlPostcode(raw: string): string | null {
  const trimmed = raw.trim().toUpperCase();
  if (!NL_POSTCODE_RE.test(trimmed)) return null;
  const compact = trimmed.replace(/\s+/g, "");
  return `${compact.slice(0, 4)} ${compact.slice(4)}`;
}

/** Centen → Mollie-string ("189.00"). */
export function formatMollieAmount(cents: number): string {
  return (Math.max(0, Math.round(cents)) / 100).toFixed(2);
}

/** Controleert of een ingevoerde kortingscode overeenkomt met PROMO.code. */
export function isPromoCodeValid(raw: string | null | undefined): boolean {
  return (raw ?? "").trim().toUpperCase() === PROMO.code;
}

/** Valideert het Nederlandse bezorgadres + voorwaarden. Geeft genormaliseerde gegevens of fouten terug. */
export function validateCustomer(input: CustomerAddress): {
  ok: true;
  customer: CustomerAddress;
} | {
  ok: false;
  errors: CustomerFieldError;
} {
  const errors: CustomerFieldError = {};
  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const houseNumber = input.houseNumber.trim();
  const addition = input.addition.trim();
  const street = input.street.trim();
  const city = input.city.trim();
  const notes = input.notes.trim();
  const postcode = normalizeNlPostcode(input.postcode);

  if (firstName.length < 1 || firstName.length > 60) errors.firstName = "Vul je voornaam in.";
  if (lastName.length < 1 || lastName.length > 60) errors.lastName = "Vul je achternaam in.";
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Vul een geldig e-mailadres in.";
  if (phone.length > 30) errors.phone = "Telefoonnummer is te lang.";
  if (!postcode) errors.postcode = "Gebruik een Nederlandse postcode, bijv. 1234 AB.";
  if (!HOUSE_NUMBER_RE.test(houseNumber)) errors.houseNumber = "Vul een geldig huisnummer in (alleen cijfers).";
  if (addition.length > 12) errors.addition = "Toevoeging is te lang.";
  if (street.length < 2 || street.length > 100) errors.street = "Vul de straatnaam in.";
  if (city.length < 2 || city.length > 80) errors.city = "Vul de plaatsnaam in.";
  if (notes.length > 500) errors.notes = "Opmerking mag maximaal 500 tekens zijn.";
  if (!input.acceptTerms) errors.acceptTerms = "Ga akkoord met de algemene voorwaarden om door te gaan.";

  if (Object.keys(errors).length > 0 || !postcode) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    customer: {
      firstName,
      lastName,
      email,
      phone,
      postcode,
      houseNumber,
      addition,
      street,
      city,
      notes,
      acceptTerms: true,
    },
  };
}

/** Filtert onbekende product-id's en duplicaten weg. */
export function sanitizeSampleIds(ids: readonly string[]): string[] {
  const valid = new Set(PRODUCTS.map((p) => p.id));
  const out: string[] = [];
  for (const id of ids) {
    if (valid.has(id) && !out.includes(id)) out.push(id);
  }
  return out;
}

/** Berekent de volledige bestelprijs op basis van de catalogus. */
export function calculateOrderPricing({
  samples,
  pkg,
  promoCode,
}: Pick<OrderDraftInput, "samples" | "pkg" | "promoCode">): OrderPricing {
  const cleanSamples = sanitizeSampleIds(samples);
  const validPkg = pkg && PRODUCTS.some((p) => p.id === pkg.productId) ? pkg : null;
  const promoApplied = Boolean(validPkg && isPromoCodeValid(promoCode));
  const pkgQuote = validPkg
    ? calculateQuote({
        product: getProduct(validPkg.productId),
        qty: validPkg.qty,
        addons: validPkg.addons,
        promoApplied,
      })
    : null;
  const sampleTotalCents = SAMPLE_PRICE === null ? 0 : cleanSamples.length * SAMPLE_PRICE;
  const totalCents = (pkgQuote?.total ?? 0) + sampleTotalCents;

  return {
    pkgQuote,
    sampleCount: cleanSamples.length,
    sampleUnitCents: SAMPLE_PRICE,
    sampleTotalCents,
    promoApplied,
    promoCode: promoApplied ? PROMO.code : null,
    totalCents,
    mollieAmount: formatMollieAmount(totalCents),
  };
}

export function toPublicOrder(order: OrderRecord): PublicOrderView {
  const { statusToken: _, ...rest } = order;
  void _;
  return rest;
}
