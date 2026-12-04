import { create } from "zustand";
import { DEFAULT_PRODUCT_ID, getProduct } from "@/data/products";
import type { AddonId } from "@/data/types";
import { getPriceType, normalizeQty, type AddonSelection } from "@/lib/price";

interface CalculatorState {
  productId: string;
  qty: number;
  addons: AddonSelection;
  /** true zodra de bezoeker zelf iets kiest (model, aantal, extra's); dan vult WhatsApp de keuze vooraf in. */
  touched: boolean;
  setProduct: (productId: string) => void;
  setQty: (qty: number) => void;
  toggleAddon: (id: AddonId) => void;
}

export const useCalculator = create<CalculatorState>()((set) => ({
  productId: DEFAULT_PRODUCT_ID,
  qty: 100,
  addons: { env: true },
  touched: false,
  setProduct: (productId) =>
    set((s) => ({
      productId,
      qty: normalizeQty(getPriceType(getProduct(productId)), s.qty),
      touched: true,
    })),
  setQty: (qty) => set({ qty, touched: true }),
  toggleAddon: (id) => set((s) => ({ addons: { ...s.addons, [id]: !s.addons[id] }, touched: true })),
}));
