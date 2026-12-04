"use client";

import { LogoMark } from "@/components/illustrations";
import { t } from "@/i18n";
import { goHome } from "@/lib/actions";

export function Logo({ withMark = true, className = "" }: { withMark?: boolean; className?: string }) {
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        goHome();
      }}
      className={`flex min-h-11 flex-none items-center gap-2 font-display text-[23px] font-bold whitespace-nowrap no-underline ${className}`}
    >
      {withMark && <LogoMark />}
      <span>
        {t.brandA}
        <b className="font-bold text-orange">{t.brandB}</b>
      </span>
    </a>
  );
}
