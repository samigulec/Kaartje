import { OG_SIZE, PASTEL_HEX, renderOgImage } from "@/components/og/OgImage";
import { getCategory } from "@/data/categories";
import { getLanding } from "@/data/landings";
import { CATALOG_SLUGS, resolveCatalogSlug } from "@/lib/routes";
import { getCatalogSeo } from "@/lib/seo";
import { t } from "@/i18n";

export const alt = t.seo.homeTitle;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return CATALOG_SLUGS.map((categorie) => ({ categorie }));
}

export default async function Image({ params }: { params: Promise<{ categorie: string }> }) {
  const page = resolveCatalogSlug((await params).categorie) ?? { kind: "all" as const };
  const background =
    page.kind === "category"
      ? PASTEL_HEX[getCategory(page.cat).pastel]
      : page.kind === "landing"
        ? PASTEL_HEX[getLanding(page.id).pastel]
        : page.kind === "sets"
          ? PASTEL_HEX.sun
          : "#EAF2FF";
  return renderOgImage({ title: getCatalogSeo(page).h1, background });
}
