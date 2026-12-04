import { describe, expect, it } from "vitest";
import { getProduct, PRODUCTS } from "@/data/products";
import { calculateQuote, getUnitPriceRange } from "../price";
import { CATEGORY_IDS } from "@/data/categories";
import { LANDING_IDS } from "@/data/landings";
import { LANDING_SLUGS } from "../routes";
import { t } from "@/i18n";
import { tr } from "@/i18n/tr";
import {
  catalogJsonLd,
  getCatalogContent,
  getCatalogProducts,
  getLandingLinks,
  getProductSeo,
  homeJsonLd,
  productPageJsonLd,
  schemaPrice,
  serializeJsonLd,
} from "../seo";
import { buildCustomPriceMessage, buildQuoteMessage, whatsappHref } from "../whatsapp";

describe("whatsapp", () => {
  it("adds an encoded text parameter", () => {
    expect(whatsappHref("https://wa.me/31600000000", "Hoi & dag\n€1")).toBe(
      "https://wa.me/31600000000?text=Hoi%20%26%20dag%0A%E2%82%AC1",
    );
    expect(whatsappHref("https://wa.me/", "")).toBe("https://wa.me/");
    expect(whatsappHref("https://x.test/?a=1", "b")).toBe("https://x.test/?a=1&text=b");
  });
  it("describes the calculator choice including ribbon color", () => {
    const product = getProduct("mina");
    const addons = { env: true, ribbon: true };
    const quote = calculateQuote({ product, qty: 100, addons, promoApplied: true });
    const msg = buildQuoteMessage({ product, quote, addons, ribbonColor: "chocolate", promoCode: "WELKOM10" });
    const lines = msg.split("\n");
    expect(lines[0]).toBe("Hallo! Ik heb een vraag over model Mina (Bruiloft · Met lakzegel).");
    expect(lines[1]).toBe("Aantal: 100 stuks");
    expect(lines[2]).toBe("Extra’s: Luxe envelop, Lakzegel (inbegrepen), Satijnen lint (Chocoladebruin)");
    expect(lines[3]).toBe("Kortingscode: WELKOM10");
    expect(lines[4]).toMatch(/^Totaal volgens de prijscalculator: €\d+,\d\d$/);
  });
  it("leaves out extras and promo when there are none", () => {
    const product = getProduct("eda");
    const quote = calculateQuote({ product, qty: 50, addons: {}, promoApplied: false });
    expect(buildQuoteMessage({ product, quote, addons: {}, promoCode: null }).split("\n")).toHaveLength(3);
    expect(buildCustomPriceMessage(product, 600)).toBe(
      "Hallo! Ik wil graag een prijs op maat voor meer dan 600 stuks van model Eda (Bruiloft).",
    );
  });
});

describe("seo", () => {
  it("formats schema prices and price ranges", () => {
    expect(schemaPrice(130)).toBe("1.30");
    for (const p of PRODUCTS) {
      const { low, high } = getUnitPriceRange(p);
      expect(low).toBeGreaterThan(0);
      expect(low).toBeLessThan(high);
    }
  });
  it("lists the products of a catalog page and builds product JSON-LD", () => {
    expect(getCatalogProducts({ kind: "category", cat: "bday" }).map((p) => p.id)).toEqual(["nova", "pia", "zen"]);
    expect(getCatalogProducts({ kind: "all" })).toHaveLength(PRODUCTS.length);
    const ld = catalogJsonLd({ kind: "category", cat: "wedding" }) as { "@graph": Record<string, unknown>[] };
    const page = ld["@graph"][0] as { url: string; mainEntity: { numberOfItems: number } };
    expect(page.url).toMatch(/\/trouwkaarten$/);
    expect(page.mainEntity.numberOfItems).toBe(5);

    const pld = productPageJsonLd(getProduct("nora")) as { "@graph": Record<string, unknown>[] };
    expect(pld["@graph"][0]).toMatchObject({ "@type": "Product", url: expect.stringMatching(/\/verlovingskaarten\/nora$/) });
  });
  it("escapes < in JSON-LD", () => {
    const out = serializeJsonLd({ name: "</script><b>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out)).toEqual({ name: "</script><b>" });
    expect(serializeJsonLd(homeJsonLd())).toContain("SearchAction");
  });
  it("builds descriptive product titles", () => {
    expect(getProductSeo(getProduct("ayla")).title).toBe("Ayla – Trouwkaart met goudfolie");
    expect(getProductSeo(getProduct("nora")).title).toBe("Nora – Verlovingskaart op handgeschept papier");
    expect(getProductSeo(getProduct("lune-mn")).title).toBe("Lune – Programma- & menukaart van transparant acetaat");
  });
  it("adds category FAQs as FAQPage JSON-LD, without placeholders", () => {
    type Graph = { "@graph": { "@type": string; mainEntity?: unknown[] }[] };
    const wedding = catalogJsonLd({ kind: "category", cat: "wedding" }) as Graph;
    const faq = wedding["@graph"].find((n) => n["@type"] === "FAQPage");
    expect(faq?.mainEntity).toHaveLength(3);
    const sets = catalogJsonLd({ kind: "sets" }) as Graph;
    expect(sets["@graph"].some((n) => n["@type"] === "FAQPage")).toBe(false);
    // De algemene vraag over de levertijd bevat nog "[X–Y]" en blijft dus buiten de JSON-LD.
    const home = homeJsonLd() as Graph;
    const homeFaq = home["@graph"].find((n) => n["@type"] === "FAQPage");
    expect(homeFaq?.mainEntity).toHaveLength(t.faqs.length - 1);
  });
  it("has unique intro and FAQ text per category (NL and TR)", () => {
    for (const dict of [t, tr]) {
      const intros = new Set<string>();
      for (const cat of CATEGORY_IDS) {
        const c = getCatalogContent({ kind: "category", cat }, dict);
        expect(c.intro.length).toBeGreaterThan(80);
        expect(c.faqs?.length).toBe(3);
        expect([c.intro, ...(c.faqs ?? []).flatMap((f) => [f.q, f.a])].join(" ")).not.toMatch(/\[[^\]]*\]/);
        intros.add(c.intro);
      }
      expect(intros.size).toBe(CATEGORY_IDS.length);
    }
  });
  it("gives landings their own content, breadcrumb and internal links", () => {
    type Graph = { "@graph": { "@type": string; itemListElement?: { name: string }[]; mainEntity?: unknown }[] };
    for (const id of LANDING_IDS) {
      const page = { kind: "landing", id } as const;
      const c = getCatalogContent(page);
      expect(c.faqs).toHaveLength(3);
      expect(c.intro + JSON.stringify(t.seo.landings[id])).not.toMatch(/\bacryl trouwkaart/i);
      const ld = catalogJsonLd(page) as Graph;
      const crumbs = ld["@graph"].find((n) => n["@type"] === "BreadcrumbList")!.itemListElement!.map((i) => i.name);
      expect(crumbs).toEqual(["Home", "Trouwkaarten", t.seo.landings[id].h1]);
      expect(getLandingLinks(page).map((l) => l.href)).not.toContain(`/${LANDING_SLUGS[id]}`);
      expect(getLandingLinks(page)).toHaveLength(LANDING_IDS.length - 1);
      expect(t.seo.landings[id].title.length).toBeLessThanOrEqual(60);
      expect(t.seo.landings[id].description.length).toBeLessThanOrEqual(160);
    }
    expect(getLandingLinks({ kind: "category", cat: "wedding" })).toHaveLength(LANDING_IDS.length);
    expect(getLandingLinks({ kind: "category", cat: "bday" })).toEqual([]);
  });
  it("keeps meta descriptions within ~160 characters", () => {
    for (const cat of CATEGORY_IDS) {
      expect(t.seo.categories[cat].description.length).toBeLessThanOrEqual(160);
      expect(t.seo.categories[cat].title.length).toBeLessThanOrEqual(60);
    }
    expect(t.seo.homeDescription.length).toBeLessThanOrEqual(160);
  });
});
