import { create } from "zustand";
import type { BrowseFilter, BrowseState, SortOrder, StyleFilter } from "@/lib/search";

/*
 * Wat er in de productweergave getoond wordt. Bewust los van de UI-store gehouden:
 * deze status gaat later naar de URL (route + query).
 */
interface BrowseStore extends BrowseState {
  setFilter: (filter: BrowseFilter) => void;
  setStyle: (style: StyleFilter) => void;
  setSort: (sort: SortOrder) => void;
  setQuery: (query: string) => void;
  /** Naar een weergave gaan: filter + stijl, zoekopdracht leeg. */
  open: (filter: BrowseFilter, style?: StyleFilter) => void;
}

export const useBrowse = create<BrowseStore>()((set) => ({
  filter: "home",
  style: "all",
  sort: "rec",
  query: "",
  setFilter: (filter) => set({ filter }),
  setStyle: (style) => set((s) => ({ style, filter: s.filter === "home" ? "all" : s.filter })),
  setSort: (sort) => set({ sort }),
  setQuery: (query) => set({ query }),
  open: (filter, style = "all") => set({ filter, style, query: "" }),
}));
