"use client";

import { Menu } from "lucide-react";
import { t } from "@/i18n";
import { useUi } from "@/store/ui";
import { CategoryNav } from "./CategoryNav";
import { HeaderActions } from "./HeaderActions";
import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";

export function Header() {
  const setMegaMenu = useUi((s) => s.setMegaMenu);
  const setMobileNavOpen = useUi((s) => s.setMobileNavOpen);

  return (
    <header className="sticky top-0 z-30 bg-white shadow-header" onMouseLeave={() => setMegaMenu(null)}>
      <div className="wrap flex min-h-[72px] items-center gap-5 max-[960px]:min-h-16 max-[960px]:flex-wrap max-[960px]:gap-2.5 max-[960px]:pb-2.5">
        <button
          type="button"
          aria-label={t.menu}
          onClick={() => setMobileNavOpen(true)}
          className="hidden size-11 flex-none items-center justify-center rounded-[14px] border-0 bg-soft text-navy max-[960px]:flex"
        >
          <Menu size={22} strokeWidth={2.4} aria-hidden="true" />
        </button>
        <Logo className="text-navy max-[960px]:text-xl" />
        <SearchBar />
        <HeaderActions />
      </div>
      <CategoryNav />
    </header>
  );
}
