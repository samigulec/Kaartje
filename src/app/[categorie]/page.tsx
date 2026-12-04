import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogRoute } from "@/components/catalog/CatalogRoute";
import { LowerSections } from "@/components/home/LowerSections";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/layout/MobileBar";
import { CATALOG_SLUGS, catalogPath, resolveCatalogSlug } from "@/lib/routes";
import { catalogJsonLd, getCatalogSeo, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ categorie: string }> };

/** Alleen de bekende slugs; al het andere is een 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG_SLUGS.map((categorie) => ({ categorie }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = resolveCatalogSlug((await params).categorie);
  if (!page) return {};
  const seo = getCatalogSeo(page);
  return pageMetadata({ title: seo.title, description: seo.description, path: catalogPath(page) });
}

export default async function CatalogPage({ params }: Props) {
  const page = resolveCatalogSlug((await params).categorie);
  if (!page) notFound();
  return (
    <>
      <main>
        <CatalogRoute page={page} />
        <LowerSections />
      </main>
      <MobileBar />
      <JsonLd data={catalogJsonLd(page)} />
    </>
  );
}
