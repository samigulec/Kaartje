import { Cormorant_Garamond, Great_Vibes } from "next/font/google";

/*
 * Lettertypen voor de live kaartvoorvertoning. Alleen de productpagina laadt ze
 * (niet in de root-layout), zodat andere pagina's ze niet hoeven te downloaden.
 * Alleen "latin" wordt vooraf geladen; latin-ext (TR-tekens ğ, ş, ı, İ …) blijft in de CSS
 * en wordt pas gedownload als zulke tekens op de kaart staan (unicode-range).
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

/** Op het element dat de voorvertoning omvat zetten; definieert --font-card-serif en --font-card-script. */
export const cardFontsClassName = `${cormorant.variable} ${greatVibes.variable} card-fonts`;
