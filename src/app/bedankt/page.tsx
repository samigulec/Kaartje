import type { Metadata } from "next";
import { ThankYouView } from "@/components/checkout/ThankYouView";
import { checkoutText } from "@/i18n/checkout";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: checkoutText.thankYouTitle,
  path: ROUTES.thankYou,
  index: false,
});

export default function ThankYouPage() {
  return (
    <main>
      <ThankYouView />
    </main>
  );
}
