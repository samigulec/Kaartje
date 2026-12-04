/*
 * Illustraties uit het ontwerp (hero, zijbanners, set-onderdelen, logo).
 * Allemaal decoratief: aria-hidden.
 */

const NAVY = "#1E2A44";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg width="40" height="30" viewBox="0 0 160 120" aria-hidden="true" className={className}>
      <rect x="16" y="22" width="128" height="86" rx="16" fill="#fff" stroke={NAVY} strokeWidth="8" />
      <path d="M22 30 L80 74 L138 30" fill="none" stroke={NAVY} strokeWidth="8" strokeLinejoin="round" />
      <path d="M80 66c-6-8-18-4-14 6 2 5 14 12 14 12s12-7 14-12c4-10-8-14-14-6z" fill="#E5532F" />
    </svg>
  );
}

/** Hero-illustraties: 0 = envelop met gezicht, 1 = kaart + envelop, 2 = kına-kaart met kaars. */
export function HeroArt({ index, className }: { index: number; className?: string }) {
  if (index === 1) {
    return (
      <svg viewBox="0 0 180 150" aria-hidden="true" className={className}>
        <g transform="rotate(-8 90 70)">
          <rect x="56" y="10" width="72" height="96" rx="8" fill="#fff" stroke={NAVY} strokeWidth="4" />
          <circle cx="84" cy="48" r="10" fill="none" stroke="#D9A441" strokeWidth="4" />
          <circle cx="100" cy="48" r="10" fill="none" stroke="#D9A441" strokeWidth="4" />
          <rect x="72" y="74" width="40" height="5" rx="2.5" fill={NAVY} opacity=".22" />
        </g>
        <rect x="22" y="70" width="120" height="74" rx="14" fill="#fff" stroke={NAVY} strokeWidth="5" />
        <path d="M28 76 82 114 136 76" fill="none" stroke={NAVY} strokeWidth="5" strokeLinejoin="round" />
        <circle cx="66" cy="126" r="4" fill={NAVY} />
        <circle cx="98" cy="126" r="4" fill={NAVY} />
        <path d="M76 132q6 5 12 0" fill="none" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="56" cy="133" rx="6" ry="3.5" fill="#FFB4A2" />
        <ellipse cx="108" cy="133" rx="6" ry="3.5" fill="#FFB4A2" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true" className={className}>
        <g transform="rotate(-5 90 80)">
          <rect x="46" y="14" width="96" height="128" rx="8" fill="#B83A2E" stroke={NAVY} strokeWidth="4" />
          <rect x="56" y="24" width="76" height="108" rx="4" fill="none" stroke="#F2C46D" strokeWidth="3" />
          <path d="M94 46c11 11 11 22 0 33-11-11-11-22 0-33z" fill="#F2C46D" />
          <rect x="70" y="98" width="48" height="5" rx="2.5" fill="#F7D9A0" />
          <rect x="78" y="110" width="32" height="5" rx="2.5" fill="#F7D9A0" />
        </g>
        <rect x="156" y="88" width="22" height="52" rx="5" fill="#fff" stroke={NAVY} strokeWidth="4" />
        <path d="M167 66c9 9 7 18 0 19-7-1-9-10 0-19z" fill="#FFC14D" stroke={NAVY} strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 150" aria-hidden="true" className={className}>
      <g fill="none" stroke="#9DB3D9" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10">
        <path d="M8 92 H34" />
        <path d="M14 108 H36" />
      </g>
      <path d="M164 30c-3-4-10-2-8 3 1 3 8 7 8 7s7-4 8-7c2-5-5-7-8-3z" fill="#FF9C86" />
      <path d="M182 52c-2-3-7-1-6 2 1 2 6 5 6 5s5-3 6-5c1-3-4-5-6-2z" fill="#FFC2B4" />
      <rect x="40" y="40" width="124" height="92" rx="18" fill="#fff" stroke={NAVY} strokeWidth="6" />
      <path d="M46 48 L102 92 L158 48" fill="none" stroke={NAVY} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M102 84c-6-8-19-4-15 6 2 5 15 13 15 13s13-8 15-13c4-10-9-14-15-6z" fill="#E5532F" stroke={NAVY} strokeWidth="4" />
      <circle cx="78" cy="110" r="5" fill={NAVY} />
      <circle cx="126" cy="110" r="5" fill={NAVY} />
      <ellipse cx="66" cy="118" rx="7" ry="4" fill="#FFB4A2" />
      <ellipse cx="138" cy="118" rx="7" ry="4" fill="#FFB4A2" />
      <path d="M95 116 Q102 123 109 116" fill="none" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function SetsBannerArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className={className}>
      <rect x="10" y="20" width="44" height="62" rx="5" fill="#fff" stroke={NAVY} strokeWidth="3.5" transform="rotate(-8 32 51)" />
      <circle cx="28" cy="46" r="6" fill="none" stroke="#C9952F" strokeWidth="3" />
      <circle cx="38" cy="46" r="6" fill="none" stroke="#C9952F" strokeWidth="3" />
      <rect x="64" y="10" width="26" height="70" rx="4" fill="#fff" stroke={NAVY} strokeWidth="3.5" transform="rotate(6 77 45)" />
      <path d="M56 94 64 70h46l8 24Z" fill="#fff" stroke={NAVY} strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}

export function PlannerBannerArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <rect x="12" y="20" width="76" height="70" rx="14" fill="#fff" stroke={NAVY} strokeWidth="4" />
      <rect x="12" y="20" width="76" height="20" rx="10" fill="#9DBBFF" stroke={NAVY} strokeWidth="4" />
      <path d="M32 12v14M68 12v14" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <circle cx="38" cy="62" r="3.5" fill={NAVY} />
      <circle cx="62" cy="62" r="3.5" fill={NAVY} />
      <path d="M44 70q6 5 12 0" fill="none" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/** Onderdelen van een set: 0 save the date, 1 uitnodiging, 2 programma, 3 tafelkaartje. */
export function SetPieceArt({ index, className }: { index: number; className?: string }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 60 60" aria-hidden="true" className={className}>
          <rect x="8" y="8" width="44" height="44" rx="5" fill="#fff" stroke={NAVY} strokeWidth="3" />
          <rect x="8" y="8" width="44" height="12" rx="5" fill="#C9952F" />
          <path d="M30 44c-3-4-9-6-7-10 2-3 6-2 7 1 1-3 5-4 7-1 2 4-4 6-7 10z" fill="#E5532F" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 50 64" aria-hidden="true" className={className}>
          <rect x="5" y="4" width="40" height="56" rx="5" fill="#fff" stroke={NAVY} strokeWidth="3" />
          <circle cx="20" cy="26" r="6" fill="none" stroke="#C9952F" strokeWidth="3" />
          <circle cx="30" cy="26" r="6" fill="none" stroke="#C9952F" strokeWidth="3" />
          <rect x="14" y="42" width="22" height="4" rx="2" fill={NAVY} opacity=".25" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 36 64" aria-hidden="true" className={className}>
          <rect x="5" y="3" width="26" height="58" rx="4" fill="#fff" stroke={NAVY} strokeWidth="3" />
          <path d="M11 16h14M11 26h14M11 36h14M11 46h10" stroke={NAVY} strokeWidth="3" strokeLinecap="round" opacity=".3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 70 50" aria-hidden="true" className={className}>
          <path d="M5 46 13 22h44l8 24Z" fill="#fff" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
          <path d="M13 22 18 6h34l5 16" fill="#F4EFE6" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
          <path d="M25 36h20" stroke="#C9952F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}
