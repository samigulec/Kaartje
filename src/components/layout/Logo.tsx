"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/illustrations";
import { t } from "@/i18n";
import { closeMenus } from "@/lib/actions";
import { ROUTES } from "@/lib/routes";
import { scrollToSection, SECTION } from "@/lib/scroll";

/** Logo = link naar de homepage; staat je er al, dan terug naar boven. */
export function Logo({ withMark = true, className = "" }: { withMark?: boolean; className?: string }) {
  const pathname = usePathname();
  return (
    <Link
      href={ROUTES.home}
      onClick={(e) => {
        closeMenus();
        if (pathname === ROUTES.home) {
          e.preventDefault();
          scrollToSection(SECTION.top);
        }
      }}
      className={`flex min-h-11 flex-none items-center gap-2 font-display text-[23px] font-bold whitespace-nowrap no-underline ${className}`}
    >
      {withMark && <LogoMark />}
      <span>
        {t.brandA}
        <b className="font-bold text-orange">{t.brandB}</b>
      </span>
    </Link>
  );
}
