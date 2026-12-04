import { BrowseSection } from "@/components/home/BrowseSection";
import { EditorialBlocks } from "@/components/home/EditorialBlocks";
import { Faq } from "@/components/home/Faq";
import { PlannerCard } from "@/components/home/PlannerCard";
import { SetCard } from "@/components/home/SetCard";
import { Usp } from "@/components/home/Usp";
import { MobileBar } from "@/components/layout/MobileBar";
import { PriceCalculator } from "@/components/pricing/PriceCalculator";
import { SECTION } from "@/lib/scroll";

export default function HomePage() {
  return (
    <>
      <main>
        <BrowseSection />
        <section id={SECTION.planner} className="pt-12 pb-14 max-[640px]:pb-10">
          <div className="wrap grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">
            <PlannerCard />
            <SetCard />
          </div>
        </section>
        <PriceCalculator />
        <Usp />
        <Faq />
        <EditorialBlocks />
      </main>
      <MobileBar />
    </>
  );
}
