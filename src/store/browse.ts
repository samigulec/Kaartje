import { create } from "zustand";

/*
 * Live zoekopdracht. Filter, stijl en sortering staan in de URL (lib/routes.ts);
 * alleen de zoektekst staat hier, zodat het invoerveld niet hapert tijdens het typen.
 * De URL (/zoeken?q=…) volgt met een korte vertraging.
 */
interface BrowseStore {
  query: string;
  setQuery: (query: string) => void;
}

export const useBrowse = create<BrowseStore>()((set) => ({
  query: "",
  setQuery: (query) => set({ query }),
}));
