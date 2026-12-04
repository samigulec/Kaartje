import { PriceCalculator } from "@/components/pricing/PriceCalculator";
import type { FaqItem } from "@/lib/seo";
import { SECTION } from "@/lib/scroll";
import { EditorialBlocks } from "./EditorialBlocks";
import { Faq } from "./Faq";
import { PlannerCard } from "./PlannerCard";
import { SetCard } from "./SetCard";
import { Usp } from "./Usp";

/**
 * Planner + set, prijscalculator, USP's, FAQ en redactionele blokken.
 * Staan op de homepage én onder elk productoverzicht (een productkaart kiest het model in de calculator).
 * Categoriepagina's geven hun eigen vragen mee (die komen vóór de algemene vragen).
 */
export function LowerSections({ faqs, faqTitle }: { faqs?: readonly FaqItem[]; faqTitle?: string } = {}) {
  return (
    <>
      <section id={SECTION.planner} className="pt-12 pb-14 max-[640px]:pb-10">
        <div className="wrap grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">
          <PlannerCard />
          <SetCard />
        </div>
      </section>
      <PriceCalculator />
      <Usp />
      <Faq items={faqs} title={faqTitle} />
      <EditorialBlocks />
    </>
  );
}
