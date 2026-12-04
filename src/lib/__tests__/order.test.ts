import { describe, expect, it } from "vitest";
import { isPublicWebhookOrigin } from "../mollie";
import {
  calculateOrderPricing,
  formatMollieAmount,
  isPromoCodeValid,
  normalizeNlPostcode,
  sanitizeSampleIds,
  validateCustomer,
  type CustomerAddress,
} from "../order";

const validCustomer: CustomerAddress = {
  firstName: "Nesrin",
  lastName: "Yılmaz",
  email: "nesrin@example.nl",
  phone: "0612345678",
  postcode: "7031ew",
  houseNumber: "10",
  addition: "A",
  street: "Nieuwestraat",
  city: "Wehl",
  notes: "Graag eerst proefdruk",
  acceptTerms: true,
};

describe("NL postcode & customer validation", () => {
  it("normalizes Dutch postcodes and rejects invalid formats", () => {
    expect(normalizeNlPostcode("7031ew")).toBe("7031 EW");
    expect(normalizeNlPostcode(" 1234  ab ")).toBe("1234 AB");
    expect(normalizeNlPostcode("0123 AB")).toBeNull();
    expect(normalizeNlPostcode("12345 AB")).toBeNull();
    expect(normalizeNlPostcode("1234 5A")).toBeNull();
  });

  it("validates a complete Dutch customer address", () => {
    const res = validateCustomer(validCustomer);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.customer.postcode).toBe("7031 EW");
      expect(res.customer.houseNumber).toBe("10");
    }
  });

  it("rejects missing required fields, bad postcode, bad huisnummer and unchecked terms", () => {
    const res = validateCustomer({
      ...validCustomer,
      email: "geen-email",
      postcode: "999",
      houseNumber: "abc",
      acceptTerms: false,
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.errors.email).toBeDefined();
      expect(res.errors.postcode).toBeDefined();
      expect(res.errors.houseNumber).toBeDefined();
      expect(res.errors.acceptTerms).toBeDefined();
    }
  });
});

describe("order pricing & Mollie formatting", () => {
  it("recalculates totals authoritatively on the server and applies WELKOM10 only to packages", () => {
    const withPromo = calculateOrderPricing({
      samples: ["ayla", "ayla", "bestaat-niet"],
      pkg: { productId: "ayla", qty: 100, addons: { env: true } },
      promoCode: " welkom10 ",
    });
    expect(withPromo.sampleCount).toBe(1);
    expect(withPromo.promoApplied).toBe(true);
    expect(withPromo.totalCents).toBe(18_900);
    expect(withPromo.mollieAmount).toBe("189.00");

    const samplesOnly = calculateOrderPricing({
      samples: ["nora"],
      pkg: null,
      promoCode: "WELKOM10",
    });
    expect(samplesOnly.promoApplied).toBe(false);
    expect(samplesOnly.sampleCount).toBe(1);
    expect(samplesOnly.mollieAmount).toBe("0.00");
  });

  it("validates promo code, sample deduplication, amount formatting and public webhook origins", () => {
    expect(isPromoCodeValid("welkom10")).toBe(true);
    expect(isPromoCodeValid("FOUT")).toBe(false);
    expect(sanitizeSampleIds(["nora", "nora", "nope", "ayla"])).toEqual(["nora", "ayla"]);
    expect(formatMollieAmount(12345)).toBe("123.45");
    expect(isPublicWebhookOrigin("http://localhost:3000")).toBe(false);
    expect(isPublicWebhookOrigin("https://merk.example")).toBe(false);
    expect(isPublicWebhookOrigin("https://kaartje.nl")).toBe(true);
  });
});
