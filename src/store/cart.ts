import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CardPersonalization, RibbonColorId } from "@/data/types";
import type { AddonSelection } from "@/lib/price";

/** Eén pakket: momentopname van de calculator of productpagina op het moment van toevoegen. */
export interface CartPackage {
  productId: string;
  qty: number;
  addons: AddonSelection;
  ribbonColor?: RibbonColorId;
  personalization?: CardPersonalization;
}

interface CartState {
  /** Product-id's waarvan een proefdruk in het mandje zit. */
  samples: string[];
  pkg: CartPackage | null;
  addSample: (productId: string) => void;
  removeSample: (productId: string) => void;
  setPackage: (pkg: CartPackage) => void;
  updatePackage: (patch: Partial<CartPackage>) => void;
  removePackage: () => void;
  clearCart: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      samples: [],
      pkg: null,
      addSample: (id) => set((s) => (s.samples.includes(id) ? s : { samples: [...s.samples, id] })),
      removeSample: (id) => set((s) => ({ samples: s.samples.filter((x) => x !== id) })),
      setPackage: (pkg) => set({ pkg }),
      updatePackage: (patch) => set((s) => (s.pkg ? { pkg: { ...s.pkg, ...patch } } : s)),
      removePackage: () => set({ pkg: null }),
      clearCart: () => set({ samples: [], pkg: null }),
    }),
    {
      name: "kaartje-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ samples, pkg }) => ({ samples, pkg }),
    },
  ),
);

export const selectCartCount = (s: Pick<CartState, "samples" | "pkg">) => s.samples.length + (s.pkg ? 1 : 0);
