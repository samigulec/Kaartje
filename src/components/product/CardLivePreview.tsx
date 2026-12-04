"use client";

import { useId, useRef, useState } from "react";
import { getMonogram } from "@/data/cardTemplates";
import { PASTEL_BG, RIBBON_COLORS } from "@/data/categories";
import type { CardPersonalization, Product, RibbonColorId, TemplateLang } from "@/data/types";
import { t } from "@/i18n";
import { isAddonIncluded, type AddonSelection } from "@/lib/price";

type PreviewTab = "front" | "back" | "envelope";

interface CardLivePreviewProps {
  product: Product;
  text: CardPersonalization;
  addons: AddonSelection;
  ribbonColor: RibbonColorId;
  lang: TemplateLang;
}

const DECKLE_CLIP =
  "polygon(1% 0.6%, 8% 0%, 16% 0.8%, 24% 0.2%, 33% 0.9%, 42% 0.1%, 51% 0.7%, 60% 0.2%, 69% 0.8%, 78% 0.1%, 87% 0.7%, 95% 0.2%, 99.3% 0.8%, 100% 9%, 99.2% 18%, 99.9% 28%, 99.3% 38%, 100% 49%, 99.2% 60%, 99.8% 71%, 99.2% 82%, 99.9% 92%, 99.2% 99.3%, 91% 100%, 82% 99.2%, 72% 99.9%, 62% 99.3%, 51% 100%, 40% 99.2%, 29% 99.9%, 19% 99.3%, 9% 100%, 0.7% 99.2%, 0% 91%, 0.8% 81%, 0.1% 70%, 0.7% 59%, 0% 48%, 0.8% 37%, 0.2% 26%, 0.7% 15%, 0.1% 6%)";

/** Zachte satijnen strik (SVG) in de gekozen lintkleur. */
function SatinBow({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 76" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="bow-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      {/* Lintstaarten */}
      <path d="M56 34 C44 48 34 60 22 72 L36 72 C45 60 52 48 59 38 Z" fill={color} />
      <path d="M64 34 C76 48 86 60 98 72 L84 72 C75 60 68 48 61 38 Z" fill={color} />
      {/* Linker- en rechterlus */}
      <path d="M58 32 C38 8 10 14 14 34 C17 48 40 44 58 36 Z" fill={color} />
      <path d="M62 32 C82 8 110 14 106 34 C103 48 80 44 62 36 Z" fill={color} />
      {/* Satijnglans */}
      <path d="M58 32 C38 8 10 14 14 34 C17 48 40 44 58 36 Z" fill="url(#bow-sheen)" />
      <path d="M62 32 C82 8 110 14 106 34 C103 48 80 44 62 36 Z" fill="url(#bow-sheen)" />
      {/* Knoop in het midden */}
      <rect x="52" y="25" width="16" height="16" rx="6" fill={color} />
      <rect x="52" y="25" width="16" height="16" rx="6" fill="url(#bow-sheen)" />
    </svg>
  );
}

/** Reliëf-lakzegel (SVG) voor kaart of envelop. */
function WaxSeal({ monogram, color = "#B5453A", className = "" }: { monogram: string; color?: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center rounded-full text-white/90 shadow-[0_6px_14px_-4px_rgba(30,20,15,0.45),inset_0_2px_4px_rgba(255,255,255,0.35)] ${className}`}
      style={{
        background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.28), transparent 55%), ${color}`,
      }}
    >
      <span className="flex size-[78%] items-center justify-center rounded-full border border-white/30 font-[family-name:var(--font-card-serif)] text-[11px] font-semibold tracking-wider">
        {monogram.slice(0, 5)}
      </span>
    </div>
  );
}

/**
 * Grote, live bijwerkende kaartvoorvertoning (Voorkant / Achterkant / Envelop).
 * Reageert direct op tekstinvoer, stijl (o.a. geschept papier) en gekozen extra's (lakzegel, lint, etiket).
 */
export function CardLivePreview({ product, text, addons, ribbonColor, lang }: CardLivePreviewProps) {
  const [tab, setTab] = useState<PreviewTab>("front");
  const uid = useId();
  const tabRefs = useRef<Partial<Record<PreviewTab, HTMLButtonElement | null>>>({});
  const tabId = (id: PreviewTab) => `${uid}-tab-${id}`;
  const panelId = `${uid}-panel`;

  const isKina = product.cat === "kina";
  const isPlayful = product.cat === "bday" || product.cat === "bach";
  const isCotton = product.style === "cotton";
  const isFoil = product.style === "foil";
  const isAcetate = product.style === "acetate";
  const isSealStyle = product.style === "seal";
  const isPlace = product.cat === "place";
  const isProgram = product.cat === "program";

  const hasSeal = isAddonIncluded(product, "seal") || !!addons.seal;
  const hasRibbon = !!addons.ribbon;
  const hasLabel = !!addons.label;
  const hasEnvelope = product.cat === "place" || product.cat === "program" ? true : !!addons.env;

  const ribbonHex = RIBBON_COLORS.find((c) => c.id === ribbonColor)?.hex ?? "#5A3828";
  const monogram = getMonogram(text.names || product.name);

  const tabs: { id: PreviewTab; label: string }[] = [
    { id: "front", label: t.pdp.tabFront },
    { id: "back", label: t.pdp.tabBack },
    { id: "envelope", label: t.pdp.tabEnvelope },
  ];

  /** ARIA-tabs: pijltjes links/rechts, Home en End wisselen en verplaatsen de focus. */
  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = tabs.findIndex((x) => x.id === tab);
    const next =
      e.key === "ArrowRight" ? (i + 1) % tabs.length
      : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length
      : e.key === "Home" ? 0
      : e.key === "End" ? tabs.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    const id = tabs[next].id;
    setTab(id);
    tabRefs.current[id]?.focus();
  };

  // Kleuren & oppervlak per stijl/categorie
  const paperStyle: React.CSSProperties = isKina
    ? {
        background: "linear-gradient(155deg, #9C2824 0%, #7C1B19 100%)",
        color: "#F8E3B5",
      }
    : isCotton
      ? {
          background:
            "radial-gradient(circle at 20% 15%, rgba(255,255,255,0.7), transparent 60%), linear-gradient(160deg, #FCF9F4 0%, #F4EFE6 100%)",
          color: "#3F3834",
          clipPath: DECKLE_CLIP,
        }
      : isAcetate
        ? {
            background: "rgba(255, 255, 255, 0.58)",
            backdropFilter: "blur(8px)",
            color: "#1E2A44",
          }
        : {
            background: "linear-gradient(165deg, #FFFFFF 0%, #FAF8F5 100%)",
            color: "#1E2A44",
          };

  const accentText = isKina ? "#F2C46D" : isFoil ? "#B88424" : isCotton ? "#5A4E47" : "#1E2A44";
  const subtleText = isKina ? "rgba(248,227,181,0.82)" : "#5E5A57";

  const dateTimeLine = [text.date.trim(), text.time.trim()].filter(Boolean).join(" | ");
  const venueLines = text.venue
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-4">
      {/* Tab-switcher: Voorkant / Achterkant / Envelop */}
      <div
        role="tablist"
        aria-label={t.pdp.previewAria}
        className="inline-flex self-start rounded-full bg-soft p-1"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              id={tabId(item.id)}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(item.id)}
              onKeyDown={onTabKey}
              className={`min-h-11 rounded-full border-0 px-4 text-sm leading-none font-extrabold transition-colors ${
                active ? "bg-navy text-white" : "bg-transparent text-muted hover:text-navy"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Podium met zacht daglicht-effect */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(tab)}
        tabIndex={0}
        lang={lang}
        className={`relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-[30px] p-7 sm:min-h-[540px] sm:p-10 ${PASTEL_BG[product.pastel]}`}
      >
        {/* Subtiele daglicht-schaduw voor diepte */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 45%, rgba(30,42,68,0.08) 100%)",
          }}
        />

        {/* VOORKANT */}
        {tab === "front" && (
          <div
            className="relative z-[1] w-full"
            style={{
              maxWidth: isProgram ? "290px" : isPlace ? "370px" : "356px",
              filter: isCotton
                ? "drop-shadow(0 22px 28px rgba(45, 34, 24, 0.22))"
                : "drop-shadow(0 22px 34px rgba(30, 42, 68, 0.18))",
            }}
          >
            <div
              className={`relative flex flex-col items-center justify-between text-center transition-all duration-200 ${
                isPlace
                  ? "aspect-[4/3] px-7 py-7"
                  : isProgram
                    ? "aspect-[1/2] px-6 py-9"
                    : "aspect-[5/7] px-7 py-9 sm:px-9 sm:py-11"
              } ${isCotton ? "" : "rounded-[10px]"} ${isAcetate ? "border border-white/80" : ""}`}
              style={paperStyle}
            >
              {/* Stijlspecifieke rand of ornament */}
              {(isFoil || isKina) && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 rounded-[6px] border"
                  style={{ borderColor: isKina ? "rgba(242,196,109,0.7)" : "rgba(198,150,52,0.55)" }}
                />
              )}
              {isSealStyle && (
                <WaxSeal
                  monogram={monogram}
                  color={isKina ? "#C9952F" : "#C45B4D"}
                  className="mb-1 size-11 flex-none"
                />
              )}

              {/* Bovenregel */}
              <div className="w-full pt-1">
                {text.eyebrow.trim() && (
                  <p
                    className={`m-0 uppercase ${
                      isPlayful
                        ? "font-display text-xs font-semibold tracking-[0.16em]"
                        : "font-[family-name:var(--font-card-serif)] text-[13px] font-medium tracking-[0.2em]"
                    }`}
                    style={{ color: subtleText }}
                  >
                    {text.eyebrow}
                  </p>
                )}
              </div>

              {/* Hoofdtitel / Namen */}
              <div className="my-auto flex w-full flex-col items-center gap-3 py-3">
                <p
                  className={`m-0 break-words ${
                    isPlayful
                      ? "font-display text-4xl leading-[1.1] font-bold sm:text-[42px]"
                      : product.style === "minimal"
                        ? "font-[family-name:var(--font-card-serif)] text-[34px] leading-[1.15] font-medium tracking-[0.04em] sm:text-[38px]"
                        : "font-[family-name:var(--font-card-script)] text-[44px] leading-[1.12] font-normal sm:text-[52px]"
                  }`}
                  style={{ color: accentText }}
                >
                  {text.names.trim() || product.name}
                </p>

                {text.note.trim() && (
                  <p
                    className={`m-0 max-w-[260px] break-words ${
                      isPlayful
                        ? "text-sm leading-[1.5] font-bold"
                        : "font-[family-name:var(--font-card-serif)] text-[16px] leading-[1.45] italic"
                    }`}
                    style={{ color: subtleText }}
                  >
                    {text.note}
                  </p>
                )}
              </div>

              {/* Datum, tijd & locatie */}
              <div className="flex w-full flex-col items-center gap-1.5 pb-1">
                {dateTimeLine && (
                  <p
                    className={`m-0 ${
                      isPlayful
                        ? "font-display text-sm font-semibold"
                        : "font-[family-name:var(--font-card-serif)] text-[14px] font-semibold tracking-[0.12em] uppercase"
                    }`}
                    style={{ color: accentText }}
                  >
                    {dateTimeLine}
                  </p>
                )}
                {venueLines.length > 0 && (
                  <div
                    className={`${
                      isPlayful
                        ? "text-xs leading-[1.4] font-bold"
                        : "font-[family-name:var(--font-card-serif)] text-[13px] leading-[1.4] tracking-[0.04em]"
                    }`}
                    style={{ color: subtleText }}
                  >
                    {venueLines.map((line, i) => (
                      <div key={i} className={i === 0 ? "font-semibold uppercase tracking-[0.08em]" : ""}>
                        {line}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ACHTERKANT */}
        {tab === "back" && (
          <div
            className="relative z-[1] w-full"
            style={{
              maxWidth: isProgram ? "290px" : isPlace ? "370px" : "356px",
              filter: isCotton
                ? "drop-shadow(0 22px 28px rgba(45, 34, 24, 0.22))"
                : "drop-shadow(0 22px 34px rgba(30, 42, 68, 0.18))",
            }}
          >
            <div
              className={`relative flex flex-col items-center justify-between text-center ${
                isPlace
                  ? "aspect-[4/3] px-7 py-7"
                  : isProgram
                    ? "aspect-[1/2] px-6 py-9"
                    : "aspect-[5/7] px-8 py-11"
              } ${isCotton ? "" : "rounded-[10px]"} ${isAcetate ? "border border-white/80" : ""}`}
              style={paperStyle}
            >
              {(isFoil || isKina) && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 rounded-[6px] border"
                  style={{ borderColor: isKina ? "rgba(242,196,109,0.55)" : "rgba(198,150,52,0.4)" }}
                />
              )}
              <span />
              <div className="flex flex-col items-center gap-3">
                <div
                  className="flex size-20 items-center justify-center rounded-full border"
                  style={{ borderColor: isKina ? "rgba(242,196,109,0.6)" : "rgba(90,78,71,0.28)" }}
                >
                  <span
                    className="font-[family-name:var(--font-card-serif)] text-2xl font-medium tracking-[0.08em]"
                    style={{ color: accentText }}
                  >
                    {monogram}
                  </span>
                </div>
                {text.date.trim() && (
                  <p
                    className="m-0 font-[family-name:var(--font-card-serif)] text-xs tracking-[0.18em] uppercase"
                    style={{ color: subtleText }}
                  >
                    {text.date}
                  </p>
                )}
              </div>
              <p className="m-0 text-[11px] font-semibold opacity-65" style={{ color: subtleText }}>
                {t.pdp.backNote}
              </p>
            </div>
          </div>
        )}

        {/* ENVELOP */}
        {tab === "envelope" && (
          <div className="relative z-[1] flex w-full max-w-[390px] flex-col items-center gap-4">
            <div
              className="relative w-full"
              style={{
                filter: "drop-shadow(0 20px 30px rgba(30, 42, 68, 0.2))",
                opacity: hasEnvelope ? 1 : 0.6,
              }}
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden ${isCotton ? "" : "rounded-[12px]"}`}
                style={{
                  background: isCotton
                    ? "linear-gradient(155deg, #FCF9F4 0%, #F2ECE2 100%)"
                    : "linear-gradient(155deg, #FFFFFF 0%, #F6F4F0 100%)",
                  clipPath: isCotton ? DECKLE_CLIP : undefined,
                }}
              >
                {/* Envelop-klep */}
                <svg
                  viewBox="0 0 400 300"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                >
                  <path d="M0 0 L200 162 L400 0" fill="rgba(30,42,68,0.035)" stroke="#DDD5C9" strokeWidth="2" />
                  <path d="M0 300 L150 165 M400 300 L250 165" stroke="#E7E0D5" strokeWidth="1.5" />
                </svg>

                {/* Satijnen lint + strik als gekozen */}
                {hasRibbon && (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-1/2 -mt-2.5 h-5 shadow-sm"
                      style={{
                        background: `linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(0,0,0,0.18) 100%), ${ribbonHex}`,
                      }}
                    />
                    <SatinBow
                      color={ribbonHex}
                      className="absolute top-1/2 left-1/2 z-[2] w-28 -translate-x-1/2 -translate-y-1/2 drop-shadow-md"
                    />
                  </>
                )}

                {/* Lakzegel op de klep */}
                {hasSeal && (
                  <WaxSeal
                    monogram={monogram}
                    color={isKina ? "#C9952F" : "#B5453A"}
                    className={`absolute left-1/2 z-[3] size-14 -translate-x-1/2 ${
                      hasRibbon ? "top-[28%]" : "top-[47%] -translate-y-1/2"
                    }`}
                  />
                )}

                {/* Naametiket rechtsonder */}
                {hasLabel && (
                  <div className="absolute right-5 bottom-5 z-[3] rounded-[6px] border border-[#DFD8CE] bg-white/95 px-3.5 py-2 text-left shadow-sm">
                    <span className="block font-[family-name:var(--font-card-serif)] text-sm font-medium text-navy">
                      {text.names.trim() || product.name}
                    </span>
                    <span className="block text-[10px] font-semibold text-muted">{t.addons.label}</span>
                  </div>
                )}
              </div>
            </div>

            {!hasEnvelope && (
              <p className="m-0 rounded-full bg-white/90 px-4 py-2 text-center text-xs font-extrabold text-body2 shadow-sm">
                {t.pdp.noEnvelopeHint}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
