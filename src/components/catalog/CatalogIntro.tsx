import { SectionTitle } from "@/components/home/ui";
import type { CatalogContent } from "@/lib/seo";

/** Korte uitleg onder de productlijst van een categorie-, set- of overzichtspagina (statische HTML). */
export function CatalogIntro({ content }: { content: Pick<CatalogContent, "introH" | "intro"> }) {
  return (
    <section className="pb-4">
      <div className="wrap">
        <div className="max-w-[860px] rounded-[26px] bg-soft2 px-7 py-6 max-[640px]:px-5">
          <SectionTitle className="mb-2 !text-[24px] max-[640px]:!text-[21px]">{content.introH}</SectionTitle>
          <p className="m-0 text-[15px] leading-[1.6] text-body2">{content.intro}</p>
        </div>
      </div>
    </section>
  );
}
