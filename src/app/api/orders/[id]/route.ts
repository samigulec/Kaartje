import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getMolliePayment, isMollieConfigured } from "@/lib/mollie";
import { toPublicOrder, type OrderStatus } from "@/lib/order";
import { getOrderById, updateOrder } from "@/lib/orderStore";

function validToken(expected: string, provided: string | null): boolean {
  if (!provided || expected.length !== provided.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(provided));
}

type Params = { params: Promise<{ id: string }> };

/**
 * Haalt de bestelstatus op voor /bedankt?order=…&t=….
 * Bij echte Mollie-testbetalingen op localhost (zonder publieke webhook) peilen we hier
 * de status direct bij Mollie.
 */
export async function GET(req: Request, { params }: Params) {
  const { id } = await params;
  const token = new URL(req.url).searchParams.get("t");
  const order = await getOrderById(id);

  if (!order || !validToken(order.statusToken, token)) {
    return NextResponse.json({ error: "Bestelling niet gevonden." }, { status: 404 });
  }

  if (
    order.mode === "mollie-test" &&
    order.molliePaymentId &&
    (order.status === "open" || order.status === "pending") &&
    isMollieConfigured()
  ) {
    try {
      const payment = await getMolliePayment(order.molliePaymentId);
      if (payment.status !== order.status) {
        const updated = await updateOrder(order.id, { status: payment.status });
        if (updated) return NextResponse.json({ order: toPublicOrder(updated) });
      }
    } catch {
      // Bij tijdelijke netwerkfout de laatst bekende status teruggeven.
    }
  }

  return NextResponse.json({ order: toPublicOrder(order) });
}

const SIMULATABLE: ReadonlySet<string> = new Set(["paid", "failed", "canceled", "expired"]);

/** Alleen in lokale testmodus (zonder MOLLIE_API_KEY): simuleer het Mollie-testscherm. */
export async function POST(req: Request, { params }: Params) {
  const { id } = await params;
  let body: { token?: string; status?: string };
  try {
    body = (await req.json()) as { token?: string; status?: string };
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  const order = await getOrderById(id);
  if (!order || !validToken(order.statusToken, body.token ?? null)) {
    return NextResponse.json({ error: "Bestelling niet gevonden." }, { status: 404 });
  }
  if (order.mode !== "local-test") {
    return NextResponse.json({ error: "Status simulatie is alleen beschikbaar in lokale testmodus." }, { status: 403 });
  }
  if (!body.status || !SIMULATABLE.has(body.status)) {
    return NextResponse.json({ error: "Ongeldige status." }, { status: 400 });
  }

  const updated = await updateOrder(order.id, { status: body.status as OrderStatus });
  if (!updated) return NextResponse.json({ error: "Bestelling niet gevonden." }, { status: 404 });
  return NextResponse.json({ order: toPublicOrder(updated) });
}
