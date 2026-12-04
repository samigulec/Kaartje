"use client";

import { AlertCircle, CheckCircle2, Clock, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import { SectionTitle } from "@/components/home/ui";
import { SAMPLE_PRICE } from "@/data/pricing";
import { getProduct } from "@/data/products";
import { t } from "@/i18n";
import { checkoutText as c } from "@/i18n/checkout";
import { formatPrice } from "@/lib/format";
import type { OrderStatus, PublicOrderView } from "@/lib/order";
import { ROUTES } from "@/lib/routes";
import { useCart } from "@/store/cart";

function ThankYouInner() {
  const params = useSearchParams();
  const orderId = params.get("order") ?? "";
  const token = params.get("t") ?? "";

  const [order, setOrder] = useState<PublicOrderView | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [updating, setUpdating] = useState(false);

  const loadOrder = useCallback(async () => {
    if (!orderId || !token) {
      setError(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}?t=${encodeURIComponent(token)}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        setError(true);
        setOrder(null);
      } else {
        const data = (await res.json()) as { order: PublicOrderView };
        setOrder(data.order);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [orderId, token]);

  useEffect(() => {
    void loadOrder();
  }, [loadOrder]);

  // Zodra de betaling gelukt is, legen we de winkelmand.
  useEffect(() => {
    if (order?.status === "paid") {
      useCart.getState().clearCart();
    }
  }, [order?.status]);

  const simulateStatus = async (status: Exclude<OrderStatus, "open" | "pending">) => {
    if (!orderId || !token) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, status }),
      });
      if (res.ok) {
        const data = (await res.json()) as { order: PublicOrderView };
        setOrder(data.order);
      }
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-[28px] bg-soft2 px-6 py-12 text-center font-bold text-muted" role="status">
        {c.loading}
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="rounded-[28px] bg-soft2 px-6 py-12 text-center">
        <SectionTitle as="h1" className="mb-2">
          {c.notFoundH}
        </SectionTitle>
        <p className="mx-auto mt-0 mb-6 max-w-[420px] text-[15px] font-semibold text-muted">{c.notFoundP}</p>
        <Link href={ROUTES.home} className="btn btn-navy">
          {c.backToShop}
        </Link>
      </div>
    );
  }

  const isLocalSim = order.mode === "local-test" && (order.status === "open" || order.status === "pending");
  const isPaid = order.status === "paid";
  const isPending = order.mode === "mollie-test" && (order.status === "open" || order.status === "pending");
  const isFailed = order.status === "failed" || order.status === "canceled" || order.status === "expired";

  const statusHeading = isPaid
    ? c.paidH
    : isPending
      ? c.pendingH
      : order.status === "canceled"
        ? c.canceledH
        : order.status === "expired"
          ? c.expiredH
          : isLocalSim
            ? c.simH
            : c.failedH;

  const statusBody = isPaid
    ? c.paidP
    : isPending
      ? c.pendingP
      : order.status === "canceled"
        ? c.canceledP
        : order.status === "expired"
          ? c.expiredP
          : isLocalSim
            ? c.simP
            : c.failedP;

  const pkgProduct = order.pkg ? getProduct(order.pkg.productId) : null;

  return (
    <div className="mx-auto max-w-[720px] space-y-5">
      {/* Statuskaart */}
      <div
        className={`rounded-[30px] p-7 max-[560px]:p-5 ${
          isPaid
            ? "bg-pastel-mint"
            : isFailed
              ? "bg-pastel-peach"
              : "bg-pastel-sky-hero"
        }`}
      >
        <div className="mb-3 flex items-center gap-3">
          {isPaid ? (
            <CheckCircle2 size={32} strokeWidth={2.3} className="flex-none text-green-ink" aria-hidden="true" />
          ) : isFailed ? (
            <AlertCircle size={32} strokeWidth={2.3} className="flex-none text-orange-ink" aria-hidden="true" />
          ) : (
            <Clock size={32} strokeWidth={2.3} className="flex-none text-blue" aria-hidden="true" />
          )}
          <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-navy">
            {c.orderNumberLbl}: {order.orderNumber}
          </span>
        </div>

        <SectionTitle as="h1" className="mb-2">
          {statusHeading}
        </SectionTitle>
        <p className="mt-0 mb-5 text-[15px] leading-[1.55] font-semibold text-body2">{statusBody}</p>

        {/* Lokale Mollie-simulator als er nog geen MOLLIE_API_KEY in .env.local staat */}
        {isLocalSim && (
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={updating}
              onClick={() => simulateStatus("paid")}
              className="btn btn-blue"
            >
              {c.simPaid}
            </button>
            <button
              type="button"
              disabled={updating}
              onClick={() => simulateStatus("failed")}
              className="btn btn-outline"
            >
              {c.simFailed}
            </button>
            <button
              type="button"
              disabled={updating}
              onClick={() => simulateStatus("canceled")}
              className="btn btn-outline"
            >
              {c.simCanceled}
            </button>
          </div>
        )}

        {isPending && (
          <button type="button" onClick={() => void loadOrder()} className="btn btn-blue">
            <RefreshCw size={16} strokeWidth={2.4} aria-hidden="true" />
            {c.refreshStatus}
          </button>
        )}

        {isFailed && (
          <div className="flex flex-wrap gap-2.5">
            <Link href={ROUTES.cart} className="btn btn-blue">
              {c.backToCart}
            </Link>
            <Link href={ROUTES.home} className="btn btn-outline">
              {c.backToShop}
            </Link>
          </div>
        )}

        {isPaid && (
          <Link href={ROUTES.home} className="btn btn-navy">
            {c.backToShop}
          </Link>
        )}
      </div>

      {/* Besteldetails */}
      <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
        <div className="rounded-[24px] border-2 border-line-soft bg-white p-5">
          <h2 className="m-0 mb-2 font-display text-lg font-bold text-navy">{c.deliveryLbl}</h2>
          <p className="m-0 text-sm leading-[1.6] font-semibold text-body2">
            {order.customer.firstName} {order.customer.lastName}
            <br />
            {order.customer.street} {order.customer.houseNumber}
            {order.customer.addition ? ` ${order.customer.addition}` : ""}
            <br />
            {order.customer.postcode} {order.customer.city}
            <br />
            {order.customer.email}
            {order.customer.phone ? (
              <>
                <br />
                {order.customer.phone}
              </>
            ) : null}
          </p>
        </div>

        <div className="rounded-[24px] border-2 border-line-soft bg-white p-5">
          <h2 className="m-0 mb-2 font-display text-lg font-bold text-navy">{c.summaryLbl}</h2>
          <div className="space-y-2 text-sm font-bold text-body2">
            {pkgProduct && order.pricing.pkgQuote && (
              <div className="flex justify-between gap-2 border-b-2 border-dashed border-line-soft pb-2">
                <span>
                  {pkgProduct.name} · {order.pricing.pkgQuote.qty} {t.pcs}
                  {order.pkg?.personalization?.names ? ` (${order.pkg.personalization.names})` : ""}
                </span>
                <span className="whitespace-nowrap">{formatPrice(order.pricing.pkgQuote.total)}</span>
              </div>
            )}
            {order.samples.map((id) => {
              const p = getProduct(id);
              return (
                <div key={id} className="flex justify-between gap-2 border-b-2 border-dashed border-line-soft pb-2">
                  <span>
                    {p.name} · {t.sampleLine}
                  </span>
                  <span className="whitespace-nowrap">
                    {SAMPLE_PRICE === null ? t.samplePrice : formatPrice(SAMPLE_PRICE)}
                  </span>
                </div>
              );
            })}
            <div className="flex items-baseline justify-between pt-1">
              <span className="font-extrabold text-navy">{t.sumTotal}</span>
              <b className="font-display text-2xl font-bold text-navy">{formatPrice(order.pricing.totalCents)}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** /bedankt: bestelstatus na Mollie iDEAL-testbetaling (of lokale testmodus). */
export function ThankYouView() {
  return (
    <section className="pt-8 pb-16">
      <div className="wrap">
        <Suspense fallback={<div className="min-h-[45vh]" />}>
          <ThankYouInner />
        </Suspense>
      </div>
    </section>
  );
}
