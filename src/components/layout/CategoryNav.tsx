"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import { INVITE_CATEGORIES, STYLE_IDS, TABLE_CATEGORIES } from "@/data/categories";
import { t } from "@/i18n";
import { requestCurrentSample, showProducts } from "@/lib/actions";
import { SECTION } from "@/lib/scroll";
import type { BrowseFilter, StyleFilter } from "@/lib/search";
import { useUi, type MegaMenuId } from "@/store/ui";

const navItem =
  "flex items-center gap-1.5 border-0 border-b-[3px] border-solid border-transparent bg-transparent px-3.5 text-[15px] leading-none font-extrabold whitespace-nowrap text-navy no-underline hover:border-blue hover:text-blue";

function ProductLink({ filter, style, children }: { filter: BrowseFilter; style?: StyleFilter; children: string }) {
  return (
    <a
      href={`#${SECTION.products}`}
      onClick={(e) => {
        e.preventDefault();
        showProducts(filter, style);
      }}
      className="block py-2 text-[15px] font-bold text-navy no-underline hover:text-blue"
    >
      {children}
    </a>
  );
}

function SectionLink({ id, children }: { id: string; children: string }) {
  return (
    <a
      href={`#${id}`}
      onClick={() => useUi.getState().setMegaMenu(null)}
      className="block py-2 text-[15px] font-bold text-navy no-underline hover:text-blue"
    >
      {children}
    </a>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="m-0 mb-2 font-display text-base font-bold">{title}</h4>
      {children}
    </div>
  );
}

function StyleLinks() {
  return (
    <>
      {STYLE_IDS.map((s) => (
        <ProductLink key={s} filter="all" style={s}>
          {t.styles[s]}
        </ProductLink>
      ))}
    </>
  );
}

function MegaPanel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div id={id} className="absolute top-full right-0 left-0 z-[29] border-t border-line-soft bg-white shadow-mega">
      <div className="wrap grid grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.2fr)] gap-8 pt-7 pb-8">{children}</div>
    </div>
  );
}

function InvitesMenu() {
  return (
    <MegaPanel id="mega-inv">
      <Column title={t.byOcc}>
        {INVITE_CATEGORIES.map((c) => (
          <ProductLink key={c.id} filter={c.id}>
            {t.categories[c.id]}
          </ProductLink>
        ))}
      </Column>
      <Column title={t.byStyle}>
        <StyleLinks />
      </Column>
      <Column title={t.popular}>
        <ProductLink filter="set">{t.navSet}</ProductLink>
        <ProductLink filter="all">{t.allModels}</ProductLink>
        <SectionLink id={SECTION.planner}>{t.navPlan}</SectionLink>
      </Column>
      <div className="rounded-[22px] bg-pastel-peach p-5 text-orange-ink">
        <b className="mb-1.5 block font-display text-xl text-navy">{t.megaH}</b>
        <p className="m-0 mb-3.5 text-sm font-semibold text-body2">{t.megaP}</p>
        <button type="button" className="btn btn-navy" onClick={requestCurrentSample}>
          {t.navSample}
        </button>
      </div>
    </MegaPanel>
  );
}

function TablesMenu() {
  return (
    <MegaPanel id="mega-tbl">
      <Column title={t.nav2}>
        {TABLE_CATEGORIES.map((c) => (
          <ProductLink key={c.id} filter={c.id}>
            {t.categories[c.id]}
          </ProductLink>
        ))}
        <ProductLink filter="set">{t.navSet}</ProductLink>
      </Column>
      <Column title={t.byStyle}>
        <StyleLinks />
      </Column>
      <Column title={t.help}>
        <SectionLink id={SECTION.calculator}>{t.navCalc}</SectionLink>
        <SectionLink id={SECTION.faq}>{t.faqH}</SectionLink>
      </Column>
      <div className="rounded-[22px] bg-pastel-mint p-5 text-green-ink">
        <b className="mb-1.5 block font-display text-xl text-navy">{t.megaH2}</b>
        <p className="m-0 mb-3.5 text-sm font-semibold text-body2">{t.megaP2}</p>
        <a
          className="btn btn-navy"
          href={`#${SECTION.products}`}
          onClick={(e) => {
            e.preventDefault();
            showProducts("set");
          }}
        >
          {t.navSet}
        </a>
      </div>
    </MegaPanel>
  );
}

/** Categoriemenu (desktop). ▾-items openen een megamenu bij hover én klik; Esc sluit. */
export function CategoryNav() {
  const megaMenu = useUi((s) => s.megaMenu);
  const setMegaMenu = useUi((s) => s.setMegaMenu);
  const navRef = useRef<HTMLElement>(null);
  const triggers = useRef<Record<MegaMenuId, HTMLButtonElement | null>>({ inv: null, tbl: null });
  const hoverOpenedAt = useRef<{ id: MegaMenuId; ts: number } | null>(null);

  useEffect(() => {
    if (!megaMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggers.current[megaMenu]?.focus();
        setMegaMenu(null);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMegaMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [megaMenu, setMegaMenu]);

  const close = () => setMegaMenu(null);

  const trigger = (id: MegaMenuId, label: string) => {
    const open = megaMenu === id;
    return (
      <button
        ref={(el) => {
          triggers.current[id] = el;
        }}
        type="button"
        aria-expanded={open}
        aria-controls={`mega-${id}`}
        onMouseEnter={() => {
          if (megaMenu !== id) hoverOpenedAt.current = { id, ts: Date.now() };
          setMegaMenu(id);
        }}
        onClick={() => {
          const recentHover =
            hoverOpenedAt.current?.id === id && Date.now() - hoverOpenedAt.current.ts < 400;
          if (open && recentHover) {
            hoverOpenedAt.current = null;
            return;
          }
          setMegaMenu(open ? null : id);
        }}
        className={`${navItem} ${open ? "border-blue text-blue" : ""}`}
      >
        {label}
        <ChevronDown size={14} strokeWidth={3} aria-hidden="true" />
      </button>
    );
  };

  return (
    <nav
      ref={navRef}
      aria-label={t.navAria}
      onBlur={(e) => {
        if (megaMenu && !e.currentTarget.contains(e.relatedTarget as Node)) setMegaMenu(null);
      }}
      className="relative border-t border-line-soft max-[960px]:hidden"
    >
      <div className="wrap flex min-h-[52px] items-stretch gap-1">
        {trigger("inv", t.nav1)}
        {trigger("tbl", t.nav2)}
        <a
          href={`#${SECTION.products}`}
          onMouseEnter={close}
          onClick={(e) => {
            e.preventDefault();
            showProducts("set");
          }}
          className={navItem}
        >
          {t.navSet}
        </a>
        <a href={`#${SECTION.planner}`} onMouseEnter={close} onClick={close} className={navItem}>
          {t.navPlan}
        </a>
        <a href={`#${SECTION.calculator}`} onMouseEnter={close} onClick={close} className={navItem}>
          {t.navCalc}
        </a>
        <button
          type="button"
          onMouseEnter={close}
          onClick={requestCurrentSample}
          className={`${navItem} !text-price`}
        >
          {t.navSample}
        </button>
      </div>
      {megaMenu === "inv" && <InvitesMenu />}
      {megaMenu === "tbl" && <TablesMenu />}
    </nav>
  );
}
