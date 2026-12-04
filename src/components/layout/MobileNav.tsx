"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { INVITE_CATEGORIES, TABLE_CATEGORIES } from "@/data/categories";
import { t } from "@/i18n";
import { closeMenus, requestCurrentSample } from "@/lib/actions";
import { categoryPath, ROUTES } from "@/lib/routes";
import { SECTION } from "@/lib/scroll";
import { useUi } from "@/store/ui";
import { SectionLink } from "./SectionLink";

const linkCls =
  "flex min-h-[52px] items-center justify-between border-b-2 border-soft2 text-base font-extrabold text-navy no-underline";
const headCls = "mt-[18px] mb-1 font-display text-sm font-semibold text-muted";

function Chevron() {
  return <span aria-hidden="true">›</span>;
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} onClick={closeMenus} className={linkCls}>
      {children} <Chevron />
    </Link>
  );
}

/** Mobiel menu: lade van links. */
export function MobileNav() {
  const open = useUi((s) => s.mobileNavOpen);
  const setOpen = useUi((s) => s.setMobileNavOpen);

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      side="left"
      title={t.menu}
      footer={
        <button type="button" onClick={requestCurrentSample} className="btn btn-blue w-full">
          {t.navSample}
        </button>
      }
    >
      <nav aria-label={t.menu}>
        <h3 className={headCls}>{t.nav1}</h3>
        {INVITE_CATEGORIES.map((c) => (
          <NavLink key={c.id} href={categoryPath(c.id)}>
            {t.categories[c.id]}
          </NavLink>
        ))}
        <h3 className={headCls}>{t.nav2}</h3>
        {TABLE_CATEGORIES.map((c) => (
          <NavLink key={c.id} href={categoryPath(c.id)}>
            {t.categories[c.id]}
          </NavLink>
        ))}
        <h3 className={headCls}>{t.popular}</h3>
        <NavLink href={ROUTES.sets}>{t.navSet}</NavLink>
        <NavLink href={ROUTES.all}>{t.allModels}</NavLink>
        <h3 className={headCls}>{t.help}</h3>
        {[
          [SECTION.planner, t.navPlan],
          [SECTION.calculator, t.navCalc],
          [SECTION.faq, t.faqH],
        ].map(([id, label]) => (
          <SectionLink key={id} id={id} className={linkCls}>
            {label} <Chevron />
          </SectionLink>
        ))}
      </nav>
    </Drawer>
  );
}
