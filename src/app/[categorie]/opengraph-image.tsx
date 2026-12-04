import { renderOgImage, OG_SIZE } from "@/components/og/OgImage";
import { getCategory } from "@/data/categories";
import type { Pastel } from "@/data/types";
import { CATALOG_SLUGS, resolveCatalogSlug } from "@/lib/routes";
import { getCatalogSeo } from "@/lib/seo";
import { t } from "@/i18n";

export const alt = t.seo.homeTitle;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Pasteltinten uit het design (CLAUDE.md §2). */
const PASTEL_HEX: Record<Pastel, string> = {
  sand: "#F7EBDA",
  mint: "#DDF3E6",
  rose: "#FBE1EA",
  henna: "#F9D8CE",
  sky: "#DCEBFF",
  sun: "#FFF0C4",
  lilac: "#ECE6FB",
  peach: "#FFE3D6",
};

export function generateStaticParams() {
  return CATALOG_SLUGS.map((categorie) => ({ categorie }));
}

export default async function Image({ params }: { params: Promise<{ categorie: string }> }) {
  const page = resolveCatalogSlug((await params).categorie) ?? { kind: "all" as const };
  const background =
    page.kind === "category" ? PASTEL_HEX[getCategory(page.cat).pastel] : page.kind === "sets" ? PASTEL_HEX.sun : "#EAF2FF";
  return renderOgImage({ title: getCatalogSeo(page).h1, background });
}
