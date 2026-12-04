"use client";

import Link from "next/link";
import { t } from "@/i18n";
import { requestCurrentSample } from "@/lib/actions";
import { browseHref } from "@/lib/routes";
import type { BrowseFilter } from "@/lib/search";

const QUICK: { filter: BrowseFilter; label: string }[] = [
  { filter: "kina", label: t.categories.kina },
  { filter: "wedding", label: t.categories.wedding },
  { filter: "set", label: t.sets },
  { filter: "place", label: t.categories.place },
  { filter: "bday", label: t.categories.bday },
  { filter: "all", label: t.allModels },
];

const pill =
  "flex min-h-11 flex-none items-center gap-1.5 rounded-full border-0 px-4 text-[13px] leading-none font-extrabold whitespace-nowrap no-underline";

export function QuickLinks() {
  return (
    <div className="wrap">
      <div className="flex scrollbar-none gap-2 overflow-x-auto pt-3.5 pb-1">
        <button type="button" onClick={requestCurrentSample} className={`${pill} bg-pastel-peach text-orange-ink`}>
          {t.ql1}
        </button>
        {QUICK.map((q) => (
          <Link key={q.filter} href={browseHref(q.filter)} className={`${pill} bg-soft text-navy hover:bg-soft-hover`}>
            {q.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
