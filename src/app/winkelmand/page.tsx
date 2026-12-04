import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { checkoutText } from "@/i18n/checkout";
import { isMollieConfigured } from "@/lib/mollie";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: checkoutText.cartTitle,
  path: ROUTES.cart,
  index: false,
});

export default function CartPage() {
  return (
    <main>
      <CheckoutView mollieReady={isMollieConfigured()} />
    </main>
  );
}
