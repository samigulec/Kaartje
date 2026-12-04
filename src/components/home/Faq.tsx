"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { t } from "@/i18n";
import { SECTION } from "@/lib/scroll";
import type { FaqItem } from "@/lib/seo";
import { SectionTitle } from "./ui";

/**
 * Accordeon; de eerste vraag staat open.
 * Alle antwoorden staan in de HTML (dichte panelen met `hidden`), zodat zoekmachines
 * en de FAQPage JSON-LD dezelfde, zichtbare tekst hebben.
 */
export function Faq({ items = t.faqs, title = t.faqH }: { items?: readonly FaqItem[]; title?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <section id={SECTION.faq} className="py-14 max-[640px]:py-10">
      <div className="wrap">
        <SectionTitle className="mb-5">{title}</SectionTitle>
        <div className="max-w-[860px] space-y-2.5">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-[20px] bg-soft2">
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 rounded-[20px] border-0 bg-transparent px-[22px] py-[18px] text-left font-display text-[17px] leading-[1.3] font-semibold text-navy"
                  >
                    {f.q}
                    <Plus
                      size={20}
                      strokeWidth={2.6}
                      aria-hidden="true"
                      className={`flex-none transition-transform duration-200 ease-out ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <p
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  hidden={!isOpen}
                  className="m-0 px-[22px] pb-5 text-[15px] leading-[1.6] text-body2"
                >
                  {f.a}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
