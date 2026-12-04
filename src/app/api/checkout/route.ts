import { NextResponse } from "next/server";
import { PRODUCTS } from "@/data/products";
import { createIdealPayment, isMollieConfigured, isPublicWebhookOrigin } from "@/lib/mollie";
import {
  calculateOrderPricing,
  sanitizeSampleIds,
  validateCustomer,
  type CustomerAddress,
  type OrderPackageInput,
  type OrderRecord,
} from "@/lib/order";
import {
  generateOrderId,
  generateOrderNumber,
  generateStatusToken,
  saveOrder,
  updateOrder,
} from "@/lib/orderStore";
import { BRAND } from "@/lib/seo";

function asString(v: unknown): string {
  return typeof v === "string" ? v : "";
}

function parseCustomer(raw: unknown): CustomerAddress {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    firstName: asString(o.firstName),
    lastName: asString(o.lastName),
    email: asString(o.email),
    phone: asString(o.phone),
    postcode: asString(o.postcode),
    houseNumber: asString(o.houseNumber),
    addition: asString(o.addition),
    street: asString(o.street),
    city: asString(o.city),
    notes: asString(o.notes),
    acceptTerms: o.acceptTerms === true,
  };
}

function parsePackage(raw: unknown): OrderPackageInput | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const productId = asString(o.productId);
  if (!PRODUCTS.some((p) => p.id === productId)) return null;
  const qty = typeof o.qty === "number" ? o.qty : Number(o.qty);
  const rawAddons = (o.addons && typeof o.addons === "object" ? o.addons : {}) as Record<string, unknown>;
  const addons: OrderPackageInput["addons"] = {};
  for (const key of ["env", "seal", "label", "foilname", "stand", "ribbon", "vellum"] as const) {
    if (rawAddons[key] === true) addons[key] = true;
  }
  const ribbonColor =
    typeof o.ribbonColor === "string" && ["chocolate", "cream", "bordeaux", "emerald", "black"].includes(o.ribbonColor)
      ? (o.ribbonColor as OrderPackageInput["ribbonColor"])
      : undefined;
  let personalization: OrderPackageInput["personalization"];
  if (o.personalization && typeof o.personalization === "object") {
    const p = o.personalization as Record<string, unknown>;
    personalization = {
      eyebrow: asString(p.eyebrow).slice(0, 60),
      names: asString(p.names).slice(0, 60),
      date: asString(p.date).slice(0, 40),
      time: asString(p.time).slice(0, 30),
      venue: asString(p.venue).slice(0, 80),
      note: asString(p.note).slice(0, 200),
      ...(ribbonColor ? { ribbonColor } : {}),
    };
  }
  return { productId, qty, addons, ribbonColor, personalization };
}

function getRequestOrigin(req: Request): string {
  const originHeader = req.headers.get("origin");
  if (originHeader) {
    try {
      return new URL(originHeader).origin;
    } catch {
      // Fallback naar host-header hieronder.
    }
  }
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (host) {
    const proto = req.headers.get("x-forwarded-proto") ?? (new URL(req.url).protocol === "https:" ? "https" : "http");
    return `${proto}://${host}`;
  }
  return new URL(req.url).origin;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object") {
      return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Ongeldige JSON-gegevens." }, { status: 400 });
  }

  const samples = Array.isArray(body.samples)
    ? sanitizeSampleIds(body.samples.filter((x): x is string => typeof x === "string"))
    : [];
  const pkg = parsePackage(body.pkg);
  const promoCode = typeof body.promoCode === "string" ? body.promoCode : null;

  if (samples.length === 0 && !pkg) {
    return NextResponse.json({ error: "Je winkelmand is leeg." }, { status: 400 });
  }

  const validated = validateCustomer(parseCustomer(body.customer));
  if (!validated.ok) {
    return NextResponse.json(
      { error: "Controleer de gemarkeerde velden.", fieldErrors: validated.errors },
      { status: 400 },
    );
  }

  const pricing = calculateOrderPricing({ samples, pkg, promoCode });
  const now = new Date().toISOString();
  const id = generateOrderId();
  const orderNumber = generateOrderNumber();
  const statusToken = generateStatusToken();
  const origin = getRequestOrigin(req);
  const thankYouPath = `/bedankt?order=${encodeURIComponent(id)}&t=${encodeURIComponent(statusToken)}`;
  const redirectUrl = `${origin}${thankYouPath}`;

  const mollieReady = isMollieConfigured();
  if (mollieReady && pricing.totalCents <= 0) {
    return NextResponse.json(
      {
        error:
          "Stel eerst SAMPLE_PRICE in (src/data/pricing.ts) om alleen proefdrukken via Mollie te betalen, of voeg een pakket toe.",
      },
      { status: 400 },
    );
  }

  const { acceptTerms: _, ...customerData } = validated.customer;
  void _;

  const order: OrderRecord = {
    id,
    orderNumber,
    statusToken,
    createdAt: now,
    updatedAt: now,
    status: "open",
    mode: mollieReady ? "mollie-test" : "local-test",
    samples,
    pkg,
    pricing,
    customer: customerData,
  };

  await saveOrder(order);

  if (!mollieReady) {
    return NextResponse.json({
      orderId: id,
      orderNumber,
      mode: order.mode,
      checkoutUrl: thankYouPath,
    });
  }

  try {
    const webhookUrl = isPublicWebhookOrigin(origin) ? `${origin}/api/mollie/webhook` : undefined;
    const payment = await createIdealPayment({
      amount: pricing.mollieAmount,
      description: `Bestelling ${orderNumber} – ${BRAND}`,
      redirectUrl,
      webhookUrl,
      metadata: { orderId: id, orderNumber },
    });
    await updateOrder(id, { molliePaymentId: payment.id, status: payment.status });
    return NextResponse.json({
      orderId: id,
      orderNumber,
      mode: order.mode,
      checkoutUrl: payment.checkoutUrl ?? redirectUrl,
    });
  } catch (err) {
    await updateOrder(id, { status: "failed" });
    const message = err instanceof Error ? err.message : "Betaling starten mislukt.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
