import type { CardPersonalization, CategoryId, Product, TemplateLang } from "./types";

export const TEMPLATE_LANGS: readonly { id: TemplateLang; label: string }[] = [
  { id: "nl", label: "Nederlands" },
  { id: "tr", label: "Türkçe" },
  { id: "en", label: "English" },
];

type Preset = Omit<CardPersonalization, "ribbonColor">;

const PRESETS: Record<CategoryId, Record<TemplateLang, Preset>> = {
  wedding: {
    nl: {
      eyebrow: "WIJ GAAN TROUWEN",
      names: "Sanne & Thomas",
      note: "Graag vieren wij de mooiste dag van ons leven samen met jullie.",
      date: "12 juni 2027",
      time: "15:00",
      venue: "Kasteel de Haar, Utrecht",
    },
    tr: {
      eyebrow: "THE WEDDING OF",
      names: "Elif & Kerem",
      note: "Hayatımızın en özel gününde sizleri de aramızda görmekten mutluluk duyarız…",
      date: "12 Haziran 2027",
      time: "18:00",
      venue: "Landgoed Te Werve, Rijswijk",
    },
    en: {
      eyebrow: "THE WEDDING OF",
      names: "Emma & Liam",
      note: "Together with our families, we joyfully invite you to celebrate our marriage.",
      date: "June 12, 2027",
      time: "15:00",
      venue: "Orangerie Elswout, Overveen",
    },
  },
  engage: {
    nl: {
      eyebrow: "WIJ ZIJN VERLOOFD",
      names: "Nesrin & Mahsum",
      note: "Op het eerste hoofdstuk van ons verhaal vieren wij dit graag samen met jullie…",
      date: "26 september 2026",
      time: "18:00",
      venue: "Oldebeth Koetshuis, Nieuwestraat 10, 7031 EW Wehl",
    },
    tr: {
      eyebrow: "THE ENGAGEMENT OF",
      names: "Nesrin & Mahsum",
      note: "Birlikte yazacağımız hikâyenin ilk sayfasında sizlerle olmak dileğiyle…",
      date: "26 Eylül 2026 · Cumartesi",
      time: "18:00",
      venue: "Oldebeth Koetshuis, Nieuwestraat 10, 7031 EW Wehl",
    },
    en: {
      eyebrow: "THE ENGAGEMENT OF",
      names: "Nesrin & Mahsum",
      note: "We would love for you to join us on the very first chapter of our story…",
      date: "September 26, 2026",
      time: "18:00",
      venue: "Oldebeth Koetshuis, Nieuwestraat 10, 7031 EW Wehl",
    },
  },
  kina: {
    nl: {
      eyebrow: "KINA-AVOND VAN",
      names: "Selin",
      note: "Kom dansen, zingen en deze bijzondere avond samen met ons vieren.",
      date: "18 september 2026",
      time: "19:00",
      venue: "De Koning Events, Amsterdam",
    },
    tr: {
      eyebrow: "KINA GECEMİZE DAVETLİSİNİZ",
      names: "Selin & Arda",
      note: "Geleneklerimizin en güzel akşamında, kına gecemizde sizleri aramızda görmekten mutluluk duyarız.",
      date: "18 Eylül 2026 · Cuma",
      time: "19:00",
      venue: "De Koning Events, Amsterdam",
    },
    en: {
      eyebrow: "HENNA NIGHT OF",
      names: "Selin",
      note: "Join us for an unforgettable evening of music, laughter and tradition.",
      date: "September 18, 2026",
      time: "19:00",
      venue: "De Koning Events, Amsterdam",
    },
  },
  bday: {
    nl: {
      eyebrow: "UITNODIGING VERJAARDAG",
      names: "Eva wordt 30!",
      note: "Tijd om te proosten! Kom je het samen met mij vieren?",
      date: "14 november 2026",
      time: "20:00",
      venue: "Bar Botanique, Amsterdam",
    },
    tr: {
      eyebrow: "DOĞUM GÜNÜ DAVETİYESİ",
      names: "Deniz 30 Yaşında!",
      note: "Yeni yaşımı sevdiklerimle kutluyorum, seni de bekliyorum!",
      date: "14 Kasım 2026 · Cumartesi",
      time: "20:00",
      venue: "Bar Botanique, Amsterdam",
    },
    en: {
      eyebrow: "BIRTHDAY CELEBRATION",
      names: "Eva turns 30!",
      note: "Let’s raise a glass and celebrate together!",
      date: "November 14, 2026",
      time: "20:00",
      venue: "Bar Botanique, Amsterdam",
    },
  },
  bach: {
    nl: {
      eyebrow: "VRIJGEZELLENFEEST",
      names: "Team Bruid · Leyla",
      note: "Nog één onvergetelijke avond met de meiden vóór de grote dag!",
      date: "5 september 2026",
      time: "16:30",
      venue: "SkyLounge, Rotterdam",
    },
    tr: {
      eyebrow: "BRIDE TO BE",
      names: "Leyla’nın Bekarlığa Vedası",
      note: "Büyük gün öncesi kızlarla unutulmaz bir geceye hazır mısın?",
      date: "5 Eylül 2026 · Cumartesi",
      time: "16:30",
      venue: "SkyLounge, Rotterdam",
    },
    en: {
      eyebrow: "BACHELORETTE PARTY",
      names: "Bride to Be · Leyla",
      note: "One unforgettable girls’ night before she says I do!",
      date: "September 5, 2026",
      time: "16:30",
      venue: "SkyLounge, Rotterdam",
    },
  },
  std: {
    nl: {
      eyebrow: "SAVE THE DATE",
      names: "Mila & Noah",
      note: "Zet deze datum alvast in jullie agenda — de officiële uitnodiging volgt snel.",
      date: "12 juni 2027",
      time: "",
      venue: "Utrecht",
    },
    tr: {
      eyebrow: "SAVE THE DATE",
      names: "Zeynep & Emre",
      note: "Bu tarihi şimdiden ajandanıza not edin — davetiyemiz yakında geliyor.",
      date: "12 Haziran 2027",
      time: "",
      venue: "Rotterdam",
    },
    en: {
      eyebrow: "SAVE THE DATE",
      names: "Mila & Noah",
      note: "Please mark your calendars — formal invitation to follow.",
      date: "June 12, 2027",
      time: "",
      venue: "Utrecht, NL",
    },
  },
  place: {
    nl: {
      eyebrow: "WELKOM AAN TAFEL",
      names: "Ayşe",
      note: "Tafel 4",
      date: "12 juni 2027",
      time: "",
      venue: "",
    },
    tr: {
      eyebrow: "HOŞ GELDİNİZ",
      names: "Nesrin",
      note: "Masa 4",
      date: "26 Eylül 2026",
      time: "",
      venue: "",
    },
    en: {
      eyebrow: "WELCOME",
      names: "Sophie",
      note: "Table 4",
      date: "June 12, 2027",
      time: "",
      venue: "",
    },
  },
  program: {
    nl: {
      eyebrow: "DAGPROGRAMMA",
      names: "Sanne & Thomas",
      note: "15:00 Ontvangst · 16:00 Ceremonie · 18:30 Diner · 21:00 Feestavond",
      date: "12 juni 2027",
      time: "",
      venue: "Kasteel de Haar",
    },
    tr: {
      eyebrow: "GÜNÜN PROGRAMI",
      names: "Nesrin & Mahsum",
      note: "18:00 Karşılama · 19:00 Yüzük Töreni · 20:00 Akşam Yemeği · 21:30 Eğlence",
      date: "26 Eylül 2026",
      time: "",
      venue: "Oldebeth Koetshuis",
    },
    en: {
      eyebrow: "ORDER OF THE DAY",
      names: "Emma & Liam",
      note: "15:00 Welcome · 16:00 Ceremony · 18:30 Dinner · 21:00 Party",
      date: "June 12, 2027",
      time: "",
      venue: "Orangerie Elswout",
    },
  },
};

/** Geeft een startvoorbeeld voor de live voorvertoning in NL, TR of EN, afgestemd op het model. */
export function getCardPreset(product: Product, lang: TemplateLang): Preset {
  const base = PRESETS[product.cat][lang];
  if (product.cat === "place" && product.main) {
    return { ...base, names: product.main };
  }
  if (product.cat === "bday" && product.main) {
    const names =
      lang === "tr"
        ? `Deniz ${product.main} Yaşında!`
        : lang === "en"
          ? `Eva turns ${product.main}!`
          : `Eva wordt ${product.main}!`;
    return { ...base, names };
  }
  if (product.cat === "program" && product.main === "MENU") {
    const eyebrow = lang === "tr" ? "MENÜ" : "MENU";
    const note =
      lang === "tr"
        ? "Başlangıç: Meze Tabağı · Ana Yemek: Dana Madalyon · Tatlı: Tiramisu"
        : lang === "en"
          ? "Starter: Burrata · Main: Sea Bass · Dessert: Tiramisu"
          : "Voorgerecht: Burrata · Hoofdgerecht: Zeebaars · Nagerecht: Tiramisu";
    return { ...base, eyebrow, note };
  }
  return base;
}

/** Haalt initialen uit een namenveld voor de achterkant van de kaart ("Nesrin & Mahsum" → "N & M"). */
export function getMonogram(names: string): string {
  const parts = names
    .split(/[&+]/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    const a = parts[0].charAt(0).toLocaleUpperCase("tr-TR");
    const b = parts[1].charAt(0).toLocaleUpperCase("tr-TR");
    return `${a} & ${b}`;
  }
  const clean = names.trim();
  return clean ? clean.charAt(0).toLocaleUpperCase("tr-TR") : "♥";
}
