import type { CategoryId } from "@/data/types";

/** Ronde gelegenheidsiconen ("Wat ga je vieren?"). */
export function OccasionIcon({ kind }: { kind: CategoryId }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      stroke="#1E2A44"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "wedding" && (
        <>
          <circle cx="15" cy="23" r="8.5" />
          <circle cx="25" cy="23" r="8.5" stroke="#C9952F" />
        </>
      )}
      {kind === "engage" && (
        <>
          <circle cx="20" cy="26" r="9" />
          <path d="M20 6 26 11 20 16 14 11Z" fill="#BFE3FF" />
        </>
      )}
      {kind === "kina" && (
        <>
          <rect x="15" y="17" width="10" height="17" rx="2" fill="#E5532F" />
          <path d="M20 5c4 4 3 8 0 9-3-1-4-5 0-9z" fill="#FFC14D" />
          <path d="M10 34h20" />
        </>
      )}
      {kind === "bday" && (
        <>
          <ellipse cx="20" cy="15" rx="9" ry="11" fill="#FF9C86" />
          <path d="M20 26q-4 4 0 8t0 4" />
        </>
      )}
      {kind === "bach" && <path d="M8 29V13l6 6 6-10 6 10 6-6v16Z" fill="#FFD66B" />}
      {kind === "std" && (
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" />
          <path d="M8 17h24M14 7v6M26 7v6" />
          <path d="M20 28c-2-2-5-3-4-5 1-1.5 3-1 4 .5 1-1.5 3-2 4-.5 1 2-2 3-4 5z" fill="#E5532F" stroke="none" />
        </>
      )}
      {kind === "place" && (
        <>
          <path d="M7 31 12 14h16l5 17Z" fill="#fff" />
          <path d="M15 24h10" />
        </>
      )}
      {kind === "program" && (
        <>
          <rect x="12" y="5" width="16" height="30" rx="3" fill="#fff" />
          <path d="M16 13h8M16 19h8M16 25h5" />
        </>
      )}
    </svg>
  );
}
