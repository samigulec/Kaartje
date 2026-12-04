"use client";

import { Heart, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { t } from "@/i18n";
import { closeMenus, notifyAccountSoon } from "@/lib/actions";
import { ROUTES } from "@/lib/routes";
import { selectCartCount, useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useUi } from "@/store/ui";

const iconBtnCls =
  "relative flex min-h-12 min-w-14 flex-col items-center justify-center gap-0.5 rounded-[14px] border-0 bg-transparent px-1.5 py-1 text-[11px] leading-none font-bold text-navy no-underline hover:bg-soft max-[960px]:min-w-11";

function IconContent({ text, count, children }: { text: string; count?: number; children: ReactNode }) {
  return (
    <>
      {children}
      <span className="max-[960px]:hidden">{text}</span>
      {!!count && (
        <span className="absolute top-0 right-2 h-[18px] min-w-[18px] rounded-full bg-orange px-[5px] text-center text-[11px] leading-[18px] font-extrabold text-white">
          {count}
        </span>
      )}
    </>
  );
}

function IconButton({
  label,
  text,
  count,
  onClick,
  children,
}: {
  label: string;
  text: string;
  count?: number;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={iconBtnCls}>
      <IconContent text={text} count={count}>
        {children}
      </IconContent>
    </button>
  );
}

export function HeaderActions() {
  const favCount = useFavorites((s) => s.ids.length);
  const cartCount = useCart(selectCartCount);
  const setCartOpen = useUi((s) => s.setCartOpen);

  return (
    <div className="ml-auto flex items-center gap-1.5">
      <Link href={ROUTES.favorites} aria-label={`${t.favs} (${favCount})`} onClick={closeMenus} className={iconBtnCls}>
        <IconContent text={t.favs} count={favCount}>
          <Heart size={22} strokeWidth={2.2} aria-hidden="true" />
        </IconContent>
      </Link>
      {/* TODO: account/inloggen (nog geen functionaliteit) */}
      <IconButton label={t.account} text={t.account} onClick={notifyAccountSoon}>
        <User size={22} strokeWidth={2.2} aria-hidden="true" />
      </IconButton>
      <IconButton label={`${t.cart} (${cartCount})`} text={t.cart} count={cartCount} onClick={() => setCartOpen(true)}>
        <ShoppingBag size={22} strokeWidth={2.2} aria-hidden="true" />
      </IconButton>
    </div>
  );
}
