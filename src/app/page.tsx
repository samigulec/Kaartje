import type { Metadata } from "next";
import { HomeSections } from "@/components/home/HomeSections";
import { LowerSections } from "@/components/home/LowerSections";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/layout/MobileBar";
import { t } from "@/i18n";
import { homeJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ path: "/", description: t.seo.homeDescription });

export default function HomePage() {
  return (
    <>
      <main>
        <h1 className="sr-only">{t.seo.homeH1}</h1>
        <HomeSections />
        <LowerSections />
      </main>
      <MobileBar />
      <JsonLd data={homeJsonLd()} />
    </>
  );
}
