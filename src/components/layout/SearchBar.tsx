"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { t } from "@/i18n";
import { ROUTES, searchHref } from "@/lib/routes";
import { currentSearchHref } from "@/lib/search-url";
import { useBrowse } from "@/store/browse";
import { useUi } from "@/store/ui";

/** Zo lang wachten we na de laatste toetsaanslag voordat ?q= in de adresbalk wordt bijgewerkt. */
const URL_DELAY_MS = 300;

/**
 * Live zoeken. De eerste letter opent /zoeken; daarna filtert elke toetsaanslag direct
 * (store) en volgt de URL vertraagd. Wissen (×) brengt je terug naar waar je vandaan kwam.
 */
export function SearchBar() {
  const query = useBrowse((s) => s.query);
  const setQuery = useBrowse((s) => s.setQuery);
  const router = useRouter();
  const pathname = usePathname();
  const onSearchPage = pathname === ROUTES.search;
  const inputRef = useRef<HTMLInputElement>(null);
  const navigating = useRef(false);
  /** Pagina (pad + query) waarvandaan het zoeken begon (null = direct op /zoeken binnengekomen). */
  const origin = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    navigating.current = false;
    if (pathname !== ROUTES.search) origin.current = null;
  }, [pathname]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onChange = (next: string) => {
    setQuery(next);
    useUi.getState().setMegaMenu(null);
    if (onSearchPage) {
      clearTimeout(timer.current);
      timer.current = setTimeout(
        () => router.replace(currentSearchHref(useBrowse.getState().query), { scroll: false }),
        URL_DELAY_MS,
      );
    } else if (next.trim() && !navigating.current) {
      navigating.current = true;
      origin.current = window.location.pathname + window.location.search;
      router.push(searchHref(next));
    }
  };

  const clear = () => {
    clearTimeout(timer.current);
    setQuery("");
    inputRef.current?.focus();
    if (!onSearchPage) return;
    // replace: het zoekresultaat hoeft niet in de geschiedenis te blijven.
    router.replace(origin.current ?? ROUTES.home);
  };

  return (
    <div role="search" className="relative max-w-[560px] flex-1 max-[960px]:order-5 max-[960px]:max-w-none max-[960px]:basis-full">
      <Search
        size={20}
        strokeWidth={2.4}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 -mt-2.5 text-muted"
      />
      <input
        ref={inputRef}
        type="search"
        enterKeyHint="search"
        aria-label={t.searchPh}
        placeholder={t.searchPh}
        value={query}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          // Mobiel: "Zoek" op het toetsenbord sluit het toetsenbord; de resultaten staan er al.
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        className={`min-h-12 w-full rounded-btn border-2 border-line bg-field pl-[46px] text-[15px] font-bold text-navy outline-none transition-[border-color,background] duration-150 placeholder:text-placeholder focus:border-blue focus:bg-white ${query ? "pr-12" : "pr-4"}`}
      />
      {query && (
        <button
          type="button"
          aria-label={t.clear}
          onClick={clear}
          className="absolute top-1/2 right-1 -mt-[22px] flex size-11 items-center justify-center rounded-[10px] border-0 bg-transparent text-muted hover:bg-soft"
        >
          <X size={18} strokeWidth={2.6} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
