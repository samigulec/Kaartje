/** Section-id's (anker-links). Nederlands omdat ze in de URL zichtbaar zijn. */
export const SECTION = {
  top: "top",
  products: "producten",
  planner: "planner",
  calculator: "prijs-berekenen",
  faq: "veelgestelde-vragen",
} as const;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scrollt (na de volgende render) naar een sectie; scroll-margin-top houdt rekening met de sticky header. */
export function scrollToSection(id: string) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }, 60);
}
