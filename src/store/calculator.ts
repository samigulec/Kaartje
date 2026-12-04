import { create } from "zustand";
import { DEFAULT_RIBBON_COLOR } from "@/data/categories";
import { DEFAULT_PRODUCT_ID, getProduct } from "@/data/products";
import type { AddonId, RibbonColorId } from "@/data/types";
import { getPriceType, normalizeQty, type AddonSelection } from "@/lib/price";

interface CalculatorState {
  productId: string;
  qty: number;
  addons: AddonSelection;
  ribbonColor: RibbonColorId;
  /** true zodra de bezoeker zelf iets kiest (model, aantal, extra's); dan vult WhatsApp de keuze vooraf in. */
  touched: boolean;
  setProduct: (productId: string) => void;
  setQty: (qty: number) => void;
  toggleAddon: (id: AddonId) => void;
  setRibbonColor: (color: RibbonColorId) => void;
}

export const useCalculator = create<CalculatorState>()((set) => ({
  productId: DEFAULT_PRODUCT_ID,
  qty: 100,
  addons: { env: true },
  ribbonColor: DEFAULT_RIBBON_COLOR,
  touched: false,
  setProduct: (productId) =>
    set((s) => ({
      productId,
      qty: normalizeQty(getPriceType(getProduct(productId)), s.qty),
      touched: true,
    })),
  setQty: (qty) => set({ qty, touched: true }),
  toggleAddon: (id) => set((s) => ({ addons: { ...s.addons, [id]: !s.addons[id] }, touched: true })),
  setRibbonColor: (ribbonColor) => set({ ribbonColor, touched: true }),
}));
