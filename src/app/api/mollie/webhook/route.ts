import { NextResponse } from "next/server";
import { getMolliePayment, isMollieConfigured } from "@/lib/mollie";
import { updateOrderStatusByMollieId } from "@/lib/orderStore";

/**
 * Mollie webhook: Mollie stuurt alleen `id=tr_…` (application/x-www-form-urlencoded).
 * We halen de actuele status altijd zelf op bij de Mollie API en werken de bestelling idempotent bij.
 */
export async function POST(req: Request) {
  if (!isMollieConfigured()) {
    return NextResponse.json({ ok: true });
  }

  let paymentId = "";
  try {
    const raw = await req.text();
    const params = new URLSearchParams(raw);
    paymentId = params.get("id")?.trim() ?? "";
  } catch {
    return NextResponse.json({ error: "Ongeldig webhook-verzoek." }, { status: 400 });
  }

  if (!paymentId) {
    return NextResponse.json({ error: "Ontbrekend betalings-id." }, { status: 400 });
  }

  try {
    const payment = await getMolliePayment(paymentId);
    await updateOrderStatusByMollieId(payment.id, payment.status);
    return NextResponse.json({ ok: true });
  } catch {
    // 500 zorgt ervoor dat Mollie de webhook later opnieuw probeert.
    return NextResponse.json({ error: "Status bijwerken mislukt." }, { status: 500 });
  }
}
