import type { OrderStatus } from "./order";

/*
 * Mollie (iDEAL) integratie in TEST-modus via de officiële Mollie REST API v2.
 * De API-sleutel komt uitsluitend uit process.env.MOLLIE_API_KEY (.env.local) en mag nooit in code staan.
 */

const MOLLIE_API_BASE = "https://api.mollie.com/v2";

function getTestApiKey(): string | null {
  const key = process.env.MOLLIE_API_KEY?.trim();
  if (!key) return null;
  if (!key.startsWith("test_")) {
    throw new Error("MOLLIE_API_KEY moet in stap 5 een test-sleutel (test_…) zijn.");
  }
  return key;
}

export function isMollieConfigured(): boolean {
  return Boolean(process.env.MOLLIE_API_KEY?.trim());
}

export interface CreateIdealPaymentInput {
  /** Bedrag als string met 2 decimalen, bijv. "189.00". */
  amount: string;
  description: string;
  redirectUrl: string;
  /** Optioneel: lokale URL's (localhost) weigert Mollie als webhookUrl. */
  webhookUrl?: string;
  metadata: Record<string, string>;
}

export interface MolliePaymentResult {
  id: string;
  status: OrderStatus;
  checkoutUrl: string | null;
}

const VALID_STATUSES: ReadonlySet<string> = new Set(["open", "pending", "paid", "failed", "canceled", "expired"]);

function mapStatus(raw: unknown): OrderStatus {
  if (typeof raw === "string" && VALID_STATUSES.has(raw)) return raw as OrderStatus;
  return "pending";
}

export async function createIdealPayment(input: CreateIdealPaymentInput): Promise<MolliePaymentResult> {
  const apiKey = getTestApiKey();
  if (!apiKey) {
    throw new Error("MOLLIE_API_KEY is niet ingesteld.");
  }

  const body: Record<string, unknown> = {
    amount: { currency: "EUR", value: input.amount },
    description: input.description,
    redirectUrl: input.redirectUrl,
    method: "ideal",
    locale: "nl_NL",
    metadata: input.metadata,
  };
  if (input.webhookUrl) {
    body.webhookUrl = input.webhookUrl;
  }

  const res = await fetch(`${MOLLIE_API_BASE}/payments`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const data = (await res.json()) as {
    id?: string;
    status?: string;
    detail?: string;
    _links?: { checkout?: { href?: string } };
  };

  if (!res.ok || !data.id) {
    throw new Error(data.detail || `Mollie-betaling aanmaken mislukt (${res.status}).`);
  }

  return {
    id: data.id,
    status: mapStatus(data.status),
    checkoutUrl: data._links?.checkout?.href ?? null,
  };
}

export async function getMolliePayment(paymentId: string): Promise<MolliePaymentResult> {
  const apiKey = getTestApiKey();
  if (!apiKey) {
    throw new Error("MOLLIE_API_KEY is niet ingesteld.");
  }

  const res = await fetch(`${MOLLIE_API_BASE}/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
    cache: "no-store",
  });

  const data = (await res.json()) as {
    id?: string;
    status?: string;
    detail?: string;
    _links?: { checkout?: { href?: string } };
  };

  if (!res.ok || !data.id) {
    throw new Error(data.detail || `Mollie-betaling ophalen mislukt (${res.status}).`);
  }

  return {
    id: data.id,
    status: mapStatus(data.status),
    checkoutUrl: data._links?.checkout?.href ?? null,
  };
}

/** True als het domein publiek bereikbaar is voor een Mollie-webhook (dus geen localhost/127.0.0.1). */
export function isPublicWebhookOrigin(origin: string): boolean {
  try {
    const u = new URL(origin);
    return (
      u.protocol === "https:" &&
      u.hostname !== "localhost" &&
      u.hostname !== "127.0.0.1" &&
      !u.hostname.endsWith(".example")
    );
  } catch {
    return false;
  }
}
