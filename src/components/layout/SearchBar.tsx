"use client";

import { Search, X } from "lucide-react";
import { t } from "@/i18n";
import { scrollToSection, SECTION } from "@/lib/scroll";
import { useBrowse } from "@/store/browse";
import { useUi } from "@/store/ui";

/** Live zoeken: elke toetsaanslag filtert de catalogus. */
export function SearchBar() {
  const query = useBrowse((s) => s.query);
  const setQuery = useBrowse((s) => s.setQuery);

  return (
    <div role="search" className="relative max-w-[560px] flex-1 max-[960px]:order-5 max-[960px]:max-w-none max-[960px]:basis-full">
      <Search
        size={20}
        strokeWidth={2.4}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 -mt-2.5 text-muted"
      />
      <input
        type="search"
        aria-label={t.searchPh}
        placeholder={t.searchPh}
        value={query}
        onChange={(e) => {
          const next = e.target.value;
          setQuery(next);
          useUi.getState().setMegaMenu(null);
          if (next.trim() && typeof window !== "undefined" && window.scrollY > 120) {
            scrollToSection(SECTION.products);
          }
        }}
        className="min-h-12 w-full rounded-btn border-2 border-line bg-field pr-12 pl-[46px] text-[15px] font-bold text-navy outline-none transition-[border-color,background] duration-150 placeholder:text-placeholder focus:border-blue focus:bg-white"
      />
      {query && (
        <button
          type="button"
          aria-label={t.clear}
          onClick={() => setQuery("")}
          className="absolute top-1/2 right-1 -mt-[22px] flex size-11 items-center justify-center rounded-[10px] border-0 bg-transparent text-muted hover:bg-soft"
        >
          <X size={18} strokeWidth={2.6} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
