import Link from "next/link";
import { SectionTitle } from "@/components/home/ui";
import { t } from "@/i18n";
import type { CatalogContent } from "@/lib/seo";

/**
 * Korte uitleg onder de productlijst van een catalogus-pagina (statische HTML),
 * met een rij interne links naar de landingspagina's rond de trouwdag.
 */
export function CatalogIntro({
  content,
  links = [],
}: {
  content: Pick<CatalogContent, "introH" | "intro">;
  links?: readonly { label: string; href: string }[];
}) {
  return (
    <section className="pb-4">
      <div className="wrap">
        <div className="max-w-[860px] rounded-[26px] bg-soft2 px-7 py-6 max-[640px]:px-5">
          <SectionTitle className="mb-2 !text-[24px] max-[640px]:!text-[21px]">{content.introH}</SectionTitle>
          <p className="m-0 text-[15px] leading-[1.6] text-body2">{content.intro}</p>
          {links.length > 0 && (
            <nav aria-label={t.seo.landingLinksH} className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-extrabold text-muted">{t.seo.landingLinksH}:</span>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="flex min-h-11 items-center rounded-full bg-white px-4 text-sm leading-none font-extrabold text-navy no-underline"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
