import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { TopBar } from "@/components/layout/TopBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PromoWidget } from "@/components/promo/PromoWidget";
import { StoreHydrator } from "@/components/StoreHydrator";
import { Toast } from "@/components/ui/Toast";
import { t } from "@/i18n";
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

const brand = `${t.brandA}${t.brandB}`;

export const metadata: Metadata = {
  title: `Uitnodigingen en feestkaarten | ${brand}`,
  description: t.ftTag,
};

export const viewport: Viewport = {
  themeColor: "#1E2A44",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" className={`${fredoka.variable} ${nunito.variable}`}>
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
        </div>
      </body>
    </html>
  );
}
