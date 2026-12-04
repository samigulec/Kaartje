import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface FavoritesState {
  ids: string[];
  /** Geeft true terug als het product is toegevoegd, false als het is verwijderd. */
  toggle: (id: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const had = get().ids.includes(id);
        set({ ids: had ? get().ids.filter((x) => x !== id) : [...get().ids, id] });
        return !had;
      },
    }),
    {
      name: "kaartje-favorites",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ ids }) => ({ ids }),
    },
  ),
);
