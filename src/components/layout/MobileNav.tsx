"use client";

import { Drawer } from "@/components/ui/Drawer";
import { INVITE_CATEGORIES, TABLE_CATEGORIES } from "@/data/categories";
import { t } from "@/i18n";
import { requestCurrentSample, showProducts } from "@/lib/actions";
import { SECTION } from "@/lib/scroll";
import { useUi } from "@/store/ui";

const linkCls =
  "flex min-h-[52px] items-center justify-between border-b-2 border-soft2 text-base font-extrabold text-navy no-underline";
const headCls = "mt-[18px] mb-1 font-display text-sm font-semibold text-muted";

/** Mobiel menu: lade van links. */
export function MobileNav() {
  const open = useUi((s) => s.mobileNavOpen);
  const setOpen = useUi((s) => s.setMobileNavOpen);
  const close = () => setOpen(false);

  return (
    <Drawer
      open={open}
      onClose={close}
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
          <a
            key={c.id}
            href={`#${SECTION.products}`}
            onClick={(e) => {
              e.preventDefault();
              showProducts(c.id);
            }}
            className={linkCls}
          >
            {t.categories[c.id]} <span aria-hidden="true">›</span>
          </a>
        ))}
        <h3 className={headCls}>{t.nav2}</h3>
        {TABLE_CATEGORIES.map((c) => (
          <a
            key={c.id}
            href={`#${SECTION.products}`}
            onClick={(e) => {
              e.preventDefault();
              showProducts(c.id);
            }}
            className={linkCls}
          >
            {t.categories[c.id]} <span aria-hidden="true">›</span>
          </a>
        ))}
        <a
          href={`#${SECTION.products}`}
          onClick={(e) => {
            e.preventDefault();
            showProducts("set");
          }}
          className={linkCls}
        >
          {t.navSet} <span aria-hidden="true">›</span>
        </a>
        <a
          href={`#${SECTION.products}`}
          onClick={(e) => {
            e.preventDefault();
            showProducts("all");
          }}
          className={linkCls}
        >
          {t.allModels} <span aria-hidden="true">›</span>
        </a>
        <h3 className={headCls}>{t.help}</h3>
        {[
          [SECTION.planner, t.navPlan],
          [SECTION.calculator, t.navCalc],
          [SECTION.faq, t.faqH],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={close} className={linkCls}>
            {label} <span aria-hidden="true">›</span>
          </a>
        ))}
      </nav>
    </Drawer>
  );
}
