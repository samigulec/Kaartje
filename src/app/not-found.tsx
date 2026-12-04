import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/home/ui";
import { CATEGORIES } from "@/data/categories";
import { t } from "@/i18n";
import { categoryPath, ROUTES } from "@/lib/routes";

// Next.js zet zelf noindex op een 404.
export const metadata: Metadata = { title: t.seo.notFound };

const pill =
  "flex min-h-11 items-center rounded-full bg-soft px-4 text-sm leading-none font-extrabold whitespace-nowrap text-navy no-underline hover:bg-soft-hover";

export default function NotFound() {
  return (
    <main className="pt-12 pb-16">
      <div className="wrap">
        <SectionTitle as="h1">{t.notFoundH}</SectionTitle>
        <p className="mt-3 mb-5 text-[15px] font-semibold text-muted">{t.notFoundP}</p>
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={categoryPath(c.id)} className={pill}>
              {t.categories[c.id]}
            </Link>
          ))}
          <Link href={ROUTES.sets} className={pill}>
            {t.sets}
          </Link>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href={ROUTES.home} className="btn btn-navy">
            {t.home}
          </Link>
          <Link href={ROUTES.all} className="btn btn-outline">
            {t.allModels}
          </Link>
        </div>
      </div>
    </main>
  );
}
