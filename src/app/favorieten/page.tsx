import type { Metadata } from "next";
import { FavoritesRoute } from "@/components/catalog/FavoritesRoute";
import { LowerSections } from "@/components/home/LowerSections";
import { MobileBar } from "@/components/layout/MobileBar";
import { t } from "@/i18n";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: t.seo.favs, path: ROUTES.favorites, index: false });

export default function FavoritesPage() {
  return (
    <>
      <main>
        <FavoritesRoute />
        <LowerSections />
      </main>
      <MobileBar />
    </>
  );
}
