import { MessageCircleMore } from "lucide-react";
import { SITE } from "@/data/site";
import { t } from "@/i18n";

export function WhatsAppButton() {
  return (
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener"
      aria-label={t.wa}
      className="fixed right-6 bottom-6 z-[28] flex min-h-14 items-center gap-2.5 rounded-full bg-whatsapp pr-[22px] pl-4 font-display text-base leading-none font-semibold text-white no-underline shadow-wa hover:bg-whatsapp-hover hover:text-white max-[720px]:right-3.5 max-[720px]:bottom-24 max-[720px]:size-14 max-[720px]:justify-center max-[720px]:p-0"
    >
      <MessageCircleMore size={24} strokeWidth={2.2} aria-hidden="true" />
      <span className="max-[720px]:sr-only">{t.wa}</span>
    </a>
  );
}
