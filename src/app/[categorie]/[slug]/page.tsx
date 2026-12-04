import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Faq } from "@/components/home/Faq";
import { Usp } from "@/components/home/Usp";
import { JsonLd } from "@/components/JsonLd";
import { cardFontsClassName } from "@/components/product/cardFonts";
import { ProductEditor } from "@/components/product/ProductEditor";
import { getProductByCategoryAndSlug, getRelatedProducts, PRODUCTS } from "@/data/products";
import { CATEGORY_SLUGS, productPath, resolveCategorySlug } from "@/lib/routes";
import { getProductSeo, pageMetadata, productPageJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ categorie: string; slug: string }> };

/** Alleen bekende productroutes; onbekende combinaties geven een 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ categorie: CATEGORY_SLUGS[p.cat], slug: p.slug }));
}

function resolveProduct(categorie: string, slug: string) {
  const cat = resolveCategorySlug(categorie);
  if (!cat) return null;
  return getProductByCategoryAndSlug(cat, slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorie, slug } = await params;
  const product = resolveProduct(categorie, slug);
  if (!product) return {};
  const seo = getProductSeo(product);
  return pageMetadata({ title: seo.title, description: seo.description, path: productPath(product) });
}

export default async function ProductPage({ params }: Props) {
  const { categorie, slug } = await params;
  const product = resolveProduct(categorie, slug);
  if (!product) notFound();
  const related = getRelatedProducts(product);

  return (
    <>
      <main className={cardFontsClassName}>
        <ProductEditor product={product} related={related} />
        <Usp />
        <Faq />
      </main>
      <JsonLd data={productPageJsonLd(product)} />
    </>
  );
}
