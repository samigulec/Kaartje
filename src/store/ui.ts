import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type MegaMenuId = "inv" | "tbl";

interface UiState {
  /** Welkomstkorting-widget: open bij eerste bezoek, daarna klein (blijvend). */
  promo: "open" | "min";
  promoApplied: boolean;

  /** true zodra de opgeslagen status (localStorage) is ingeladen. */
  hydrated: boolean;
  cartOpen: boolean;
  mobileNavOpen: boolean;
  megaMenu: MegaMenuId | null;
  toast: { id: number; message: string } | null;

  setPromo: (promo: "open" | "min") => void;
  setPromoApplied: (applied: boolean) => void;
  setCartOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setMegaMenu: (menu: MegaMenuId | null) => void;
  closeMenus: () => void;
}

export const useUi = create<UiState>()(
  persist(
    (set) => ({
      promo: "open",
      promoApplied: false,
      hydrated: false,
      cartOpen: false,
      mobileNavOpen: false,
      megaMenu: null,
      toast: null,

      setPromo: (promo) => set({ promo }),
      setPromoApplied: (promoApplied) => set({ promoApplied }),
      setCartOpen: (cartOpen) => set({ cartOpen, megaMenu: null }),
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
      setMegaMenu: (megaMenu) => set({ megaMenu }),
      closeMenus: () => set({ megaMenu: null, mobileNavOpen: false }),
    }),
    {
      name: "kaartje-ui",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ promo, promoApplied }) => ({ promo, promoApplied }),
    },
  ),
);
