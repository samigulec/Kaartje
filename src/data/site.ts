/*
 * Gegevens die de eigenaar nog moet aanleveren (CLAUDE.md §7).
 * Niet verzinnen: laat de placeholders staan tot ze bekend zijn.
 */

/** Placeholder-domein tot het echte domein bekend is (zie .env.example). `.example` is een gereserveerd TLD. */
const PLACEHOLDER_SITE_URL = "https://merk.example";

export const SITE = {
  /** Basis-URL voor canonical, Open Graph, sitemap en JSON-LD. TODO: echt domein via NEXT_PUBLIC_SITE_URL. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || PLACEHOLDER_SITE_URL).replace(/\/+$/, ""),
  /** TODO: https://wa.me/<nummer> */
  whatsappUrl: "https://wa.me/",
  /** TODO: mailto:<adres> */
  emailHref: "#top",
  year: 2026,
} as const;
