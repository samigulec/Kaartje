"use client";

import { MessageCircleMore } from "lucide-react";
import { t } from "@/i18n";
import { useWhatsappHref } from "@/lib/hooks";

/** Zwevende WhatsApp-knop; het bericht bevat de keuze uit de prijscalculator (zie useWhatsappHref). */
export function WhatsAppButton() {
  const href = useWhatsappHref();
  return (
    <a
      href={href}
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
