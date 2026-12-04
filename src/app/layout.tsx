import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Fredoka, Great_Vibes, Nunito } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { TopBar } from "@/components/layout/TopBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PromoWidget } from "@/components/promo/PromoWidget";
import { RouteChangeHandler } from "@/components/RouteChangeHandler";
import { StoreHydrator } from "@/components/StoreHydrator";
import { Toast } from "@/components/ui/Toast";
import { SITE } from "@/data/site";
import { t } from "@/i18n";
import { BRAND } from "@/lib/seo";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

/** Serif + kalligrafie (latin-ext: volledige ondersteuning voor NL én TR-tekens in de live kaartvoorvertoning). */
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: { default: `${t.seo.homeTitle} | ${BRAND}`, template: `%s | ${BRAND}` },
  description: t.seo.homeDescription,
  applicationName: BRAND,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1E2A44",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      data-scroll-behavior="smooth"
      className={`${fredoka.variable} ${nunito.variable} ${cormorant.variable} ${greatVibes.variable}`}
    >
      <body>
        <div id="top" className="min-h-screen bg-white text-navy">
          <TopBar />
          <Header />
          {children}
          <Footer />
          <WhatsAppButton />
          <PromoWidget />
          <CartDrawer />
          <MobileNav />
          <Toast />
          <StoreHydrator />
          <RouteChangeHandler />
        </div>
      </body>
    </html>
  );
}
