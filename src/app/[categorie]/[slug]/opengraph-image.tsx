import { OG_SIZE, PASTEL_HEX, renderOgImage } from "@/components/og/OgImage";
import { STYLE_ACCENT } from "@/data/categories";
import { getProductByCategoryAndSlug, PRODUCTS } from "@/data/products";
import { t } from "@/i18n";
import { CATEGORY_SLUGS, resolveCategorySlug } from "@/lib/routes";

export const alt = t.seo.homeTitle;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ categorie: CATEGORY_SLUGS[p.cat], slug: p.slug }));
}

/** Deelafbeelding per model (WhatsApp, Instagram …): modelnaam, categorie · stijl, pasteltint en stijlkleur. */
export default async function Image({ params }: { params: Promise<{ categorie: string; slug: string }> }) {
  const { categorie, slug } = await params;
  const cat = resolveCategorySlug(categorie);
  const product = cat ? getProductByCategoryAndSlug(cat, slug) : null;
  if (!product) return renderOgImage({ title: t.seo.homeTitle, background: "#EAF2FF" });
  return renderOgImage({
    title: product.name,
    subtitle: `${t.seo.categories[product.cat].h1} · ${t.styles[product.style]}`,
    background: PASTEL_HEX[product.pastel],
    accent: STYLE_ACCENT[product.style],
  });
}
