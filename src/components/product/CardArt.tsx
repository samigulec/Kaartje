import type { CategoryId } from "@/data/types";

const NAVY = "#1E2A44";

interface CardArtProps {
  kind: CategoryId;
  /** Accentkleur (afhankelijk van de stijl). */
  accent: string;
  /** Kleur van de "zon" rechtsboven. */
  sun: string;
  /** Doorzichtigheid van de kaart (acetaat = 0.55). */
  opacity?: number;
  /** Tekst op de kaart: leeftijd, naam of PROGRAM/MENU. */
  main?: string;
  className?: string;
}

/**
 * Illustratie van een productkaart (8 scènes, één per categorie).
 * Later te vervangen door echte foto's via next/image.
 */
export function CardArt({ kind, accent, sun, opacity = 1, main = "", className }: CardArtProps) {
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className ?? "block h-full w-full"}
    >
      <circle cx="222" cy="34" r="16" fill={sun} />
      <path d="M0 168 Q80 146 160 162 T320 156 V200 H0Z" fill="#fff" opacity=".6" />
      <Scene kind={kind} accent={accent} opacity={opacity} main={main} />
    </svg>
  );
}

function Lines({ items }: { items: [number, number, number][] }) {
  return (
    <>
      {items.map(([x, y, w]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height="6" rx="3" fill={NAVY} opacity=".22" />
      ))}
    </>
  );
}

function Scene({ kind, accent, opacity, main }: { kind: CategoryId; accent: string; opacity: number; main: string }) {
  switch (kind) {
    case "wedding":
      return (
        <g transform="rotate(-6 160 104)">
          <rect x="112" y="34" width="96" height="134" rx="8" fill="#fff" fillOpacity={opacity} stroke={NAVY} strokeWidth="3" />
          <circle cx="149" cy="88" r="14" fill="none" stroke={accent} strokeWidth="5" />
          <circle cx="171" cy="88" r="14" fill="none" stroke={accent} strokeWidth="5" />
          <Lines items={[[130, 122, 60], [140, 136, 40]]} />
        </g>
      );
    case "engage":
      return (
        <g transform="rotate(5 160 104)">
          <rect x="110" y="34" width="100" height="134" rx="8" fill="#fff" fillOpacity={opacity} stroke={NAVY} strokeWidth="3" />
          <circle cx="160" cy="100" r="20" fill="none" stroke={accent} strokeWidth="6" />
          <path d="M160 58 170 68 160 78 150 68Z" fill="#BFE3FF" stroke={NAVY} strokeWidth="3" />
          <Lines items={[[134, 136, 52]]} />
        </g>
      );
    case "kina":
      return (
        <g transform="rotate(-5 160 104)">
          <rect x="110" y="34" width="100" height="134" rx="8" fill="#B83A2E" stroke={NAVY} strokeWidth="3" />
          <rect x="120" y="44" width="80" height="114" rx="4" fill="none" stroke={accent} strokeWidth="3" />
          <path d="M160 70c10 10 10 20 0 30-10-10-10-20 0-30z" fill={accent} />
          <rect x="134" y="120" width="52" height="5" rx="2.5" fill="#F7D9A0" />
          <rect x="142" y="132" width="36" height="5" rx="2.5" fill="#F7D9A0" />
        </g>
      );
    case "bday":
      return (
        <>
          <g transform="rotate(4 160 104)">
            <rect x="112" y="40" width="96" height="124" rx="8" fill="#fff" fillOpacity={opacity} stroke={NAVY} strokeWidth="3" />
            <text x="160" y="118" textAnchor="middle" fontFamily="var(--font-fredoka), sans-serif" fontWeight="700" fontSize="58" fill={accent}>
              {main}
            </text>
            <Lines items={[[136, 134, 48]]} />
          </g>
          <ellipse cx="100" cy="64" rx="14" ry="17" fill="#FF9C86" stroke={NAVY} strokeWidth="3" />
          <path d="M100 81q-5 10 1 18" fill="none" stroke={NAVY} strokeWidth="2.5" />
        </>
      );
    case "bach":
      return (
        <>
          <g transform="rotate(-4 160 104)">
            <rect x="112" y="38" width="96" height="130" rx="8" fill="#fff" fillOpacity={opacity} stroke={NAVY} strokeWidth="3" />
            <path d="M132 96V68l14 12 14-20 14 20 14-12v28Z" fill={accent} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
            <Lines items={[[132, 116, 56], [140, 130, 40]]} />
          </g>
          <rect x="94" y="56" width="9" height="9" rx="2" fill="#FF9C86" transform="rotate(20 98 60)" />
          <circle cx="226" cy="120" r="5" fill="#8FD6A8" />
        </>
      );
    case "std":
      return (
        <g transform="rotate(-3 160 104)">
          <rect x="104" y="40" width="112" height="124" rx="10" fill="#fff" fillOpacity={opacity} stroke={NAVY} strokeWidth="3" />
          <rect x="104" y="40" width="112" height="26" rx="10" fill={accent} opacity=".9" />
          <g fill={NAVY} opacity=".22">
            {[
              [126, 88], [148, 88], [170, 88], [192, 88],
              [126, 110], [148, 110], [192, 110],
              [126, 132], [148, 132], [170, 132],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />
            ))}
          </g>
          <path d="M170 118c-5-7-15-3-12 4 1 4 12 10 12 10s11-6 12-10c3-7-7-11-12-4z" fill="#E5532F" />
        </g>
      );
    case "place":
      return (
        <>
          <path d="M92 160 108 96h104l16 64Z" fill="#fff" fillOpacity={opacity} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
          <path d="M108 96 118 70h84l10 26" fill="#F4EFE6" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
          <text x="160" y="140" textAnchor="middle" fontFamily="var(--font-fredoka), sans-serif" fontWeight="600" fontSize="26" fill={accent}>
            {main}
          </text>
        </>
      );
    case "program":
      return (
        <>
          <g transform="rotate(3 160 104)">
            <rect x="128" y="24" width="64" height="152" rx="8" fill="#fff" fillOpacity={opacity} stroke={NAVY} strokeWidth="3" />
            <text
              x="160"
              y="66"
              textAnchor="middle"
              fontFamily="var(--font-fredoka), sans-serif"
              fontWeight="600"
              fontSize={main.length > 5 ? 11 : 14}
              fill={accent}
            >
              {main}
            </text>
            <g fill={NAVY} opacity=".22">
              <rect x="142" y="82" width="36" height="5" rx="2.5" />
              <rect x="146" y="96" width="28" height="5" rx="2.5" />
              <rect x="142" y="112" width="36" height="5" rx="2.5" />
              <rect x="146" y="126" width="28" height="5" rx="2.5" />
              <rect x="142" y="142" width="36" height="5" rx="2.5" />
            </g>
          </g>
          <path d="M160 30 146 18v20Z M160 30 174 18v20Z" fill={accent} stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
        </>
      );
  }
}
