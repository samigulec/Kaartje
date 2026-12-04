import type { Metadata } from "next";
import { SearchRoute } from "@/components/catalog/SearchRoute";
import { LowerSections } from "@/components/home/LowerSections";
import { MobileBar } from "@/components/layout/MobileBar";
import { t } from "@/i18n";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: t.seo.search, path: ROUTES.search, index: false });

export default function SearchPage() {
  return (
    <>
      <main>
        <SearchRoute />
        <LowerSections />
      </main>
      <MobileBar />
    </>
  );
}
