"use client";

import { Heart } from "lucide-react";
import { t } from "@/i18n";
import { toggleFavorite } from "@/lib/actions";
import { useFavorites } from "@/store/favorites";

export function FavButton({ productId }: { productId: string }) {
  const isFav = useFavorites((s) => s.ids.includes(productId));
  return (
    <button
      type="button"
      aria-label={isFav ? t.favRemove : t.favAdd}
      aria-pressed={isFav}
      onClick={() => toggleFavorite(productId)}
      className={`absolute top-2 right-2 z-[2] flex size-11 items-center justify-center rounded-full border-0 bg-white/92 transition-transform duration-150 hover:scale-[1.08] ${
        isFav ? "text-orange" : "text-navy"
      }`}
    >
      <Heart size={20} strokeWidth={2.2} fill={isFav ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
