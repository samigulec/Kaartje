import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Pastel } from "@/data/types";
import { t } from "@/i18n";

/*
 * Open Graph-afbeelding (1200×630) voor delen op WhatsApp, Instagram, Facebook …
 * Satori (next/og) kent alleen flexbox en inline styles. Kleuren = designtokens.
 * Lettertype: Fredoka SemiBold (SIL Open Font License), lokaal zodat de build geen netwerk nodig heeft.
 */

export const OG_SIZE = { width: 1200, height: 630 };

/** Pasteltinten uit het design (CLAUDE.md §2). */
export const PASTEL_HEX: Record<Pastel, string> = {
  sand: "#F7EBDA",
  mint: "#DDF3E6",
  rose: "#FBE1EA",
  henna: "#F9D8CE",
  sky: "#DCEBFF",
  sun: "#FFF0C4",
  lilac: "#ECE6FB",
  peach: "#FFE3D6",
};

const NAVY = "#1E2A44";
const ORANGE = "#E5532F";
const BODY = "#3D4862";

let fontData: Promise<Buffer> | null = null;
function loadFont() {
  fontData ??= readFile(join(process.cwd(), "src/assets/fonts/Fredoka-SemiBold.ttf"));
  return fontData;
}

export async function renderOgImage({
  title,
  background,
  accent = "#C9952F",
  subtitle = t.top1,
}: {
  title: string;
  background: string;
  accent?: string;
  /** Regel onder de titel (standaard: "Eerst een proefdruk, dan beslissen"). */
  subtitle?: string;
}) {
  const font = await loadFont();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 88px",
          background,
          color: NAVY,
          fontFamily: "Fredoka",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ display: "flex", fontSize: 40 }}>
            <span>{t.brandA}</span>
            <span style={{ color: ORANGE }}>{t.brandB}</span>
          </div>
          <div style={{ display: "flex", marginTop: 48, fontSize: 76, lineHeight: 1.05 }}>{title}</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: BODY }}>{subtitle}</div>
        </div>
        <div
          style={{
            display: "flex",
            width: 300,
            height: 400,
            borderRadius: 24,
            background: "#FFFFFF",
            boxShadow: "0 24px 60px rgba(30,42,68,.18)",
            transform: "rotate(4deg)",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
          }}
        >
          <div style={{ display: "flex", width: 96, height: 96, borderRadius: 48, border: `6px solid ${accent}` }} />
          <div style={{ display: "flex", width: 170, height: 12, borderRadius: 6, background: accent }} />
          <div style={{ display: "flex", width: 130, height: 10, borderRadius: 5, background: "#E3E8F0" }} />
          <div style={{ display: "flex", width: 150, height: 10, borderRadius: 5, background: "#E3E8F0" }} />
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Fredoka", data: font, weight: 600, style: "normal" }] },
  );
}
