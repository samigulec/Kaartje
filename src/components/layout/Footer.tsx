"use client";

import Link from "next/link";
import { INVITE_CATEGORIES, TABLE_CATEGORIES } from "@/data/categories";
import { SITE } from "@/data/site";
import { t } from "@/i18n";
import { requestCurrentSample } from "@/lib/actions";
import { useWhatsappHref } from "@/lib/hooks";
import { browseHref } from "@/lib/routes";
import { SECTION } from "@/lib/scroll";
import { landingFilter, type BrowseFilter } from "@/lib/search";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";

const linkCls =
  "block border-0 bg-transparent py-2 text-left text-sm leading-[1.2] font-bold text-footer-text no-underline hover:text-white";

function ProductLink({ filter, children }: { filter: BrowseFilter; children: string }) {
  return (
    <Link href={browseHref(filter)} className={linkCls}>
      {children}
    </Link>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="m-0 mb-2.5 font-display text-[17px] font-semibold text-white">{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  const whatsappHref = useWhatsappHref();
  return (
    <footer className="mt-6 bg-navy pt-[52px] pb-7 text-footer-text max-[720px]:pb-[168px]">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] gap-7 max-[900px]:grid-cols-2">
          <div className="max-[900px]:col-span-full">
            <Logo withMark={false} className="text-white hover:text-white" />
            <p className="mt-3 mb-0 max-w-[300px] text-sm leading-[1.6]">{t.ftTag}</p>
          </div>
          <Column title={t.nav1}>
            {INVITE_CATEGORIES.map((c) => (
              <ProductLink key={c.id} filter={c.id}>
                {t.categories[c.id]}
              </ProductLink>
            ))}
            <ProductLink filter={landingFilter("turkish")}>{t.seo.landings.turkish.link}</ProductLink>
          </Column>
          <Column title={t.nav2}>
            {TABLE_CATEGORIES.map((c) => (
              <ProductLink key={c.id} filter={c.id}>
                {t.categories[c.id]}
              </ProductLink>
            ))}
            <ProductLink filter="set">{t.navSet}</ProductLink>
          </Column>
          <Column title={t.help}>
            <SectionLink id={SECTION.faq} className={linkCls}>
              {t.faqH}
            </SectionLink>
            <SectionLink id={SECTION.planner} className={linkCls}>
              {t.navPlan}
            </SectionLink>
            <SectionLink id={SECTION.calculator} className={linkCls}>
              {t.navCalc}
            </SectionLink>
            <button type="button" onClick={requestCurrentSample} className={linkCls}>
              {t.navSample}
            </button>
          </Column>
          <Column title={t.contact}>
            <a href={whatsappHref} target="_blank" rel="noopener" className={linkCls}>
              WhatsApp
            </a>
            <a href={SITE.emailHref} className={linkCls}>
              {t.email}
            </a>
          </Column>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-3 border-t border-white/14 pt-5 text-[13px] font-semibold">
          <span>
            © {SITE.year} {t.brandA}
            {t.brandB}
          </span>
          <span>{t.vat}</span>
        </div>
      </div>
    </footer>
  );
}
