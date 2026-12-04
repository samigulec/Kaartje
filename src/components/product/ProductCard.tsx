"use client";

import Image from "next/image";
import { PASTEL_BG, STYLE_ACCENT } from "@/data/categories";
import type { Product } from "@/data/types";
import { t } from "@/i18n";
import { customize, requestSample } from "@/lib/actions";
import { formatPrice } from "@/lib/format";
import { getFromPrice } from "@/lib/price";
import { SECTION } from "@/lib/scroll";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { CardArt } from "./CardArt";
import { FavButton } from "./FavButton";

/** Productkaart (.pc): 4:5-illustratie, label, hartje, naam, categorie · stijl, prijs en proefdruk-knop. */
export function ProductCard({ product }: { product: Product }) {
  const sampled = useCart((s) => s.samples.includes(product.id));
  const catLabel = t.categories[product.cat];
  const tag = t.productTags[product.id as keyof typeof t.productTags];
  // Later: link naar de productpagina (/[categorie]/[slug]). De calculator staat op elke overzichtspagina.
  const href = `#${SECTION.calculator}`;

  const onSelect = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    customize(product.id);
  };

  return (
    <article className="relative flex min-w-0 flex-col">
      <a
        href={href}
        onClick={onSelect}
        aria-label={`${product.name}, ${catLabel} – ${tag}`}
        className={`relative block aspect-[4/5] overflow-hidden rounded-card transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-[3px] hover:shadow-card-hover ${PASTEL_BG[product.pastel]}`}
      >
        {product.image ? (
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(max-width: 600px) 46vw, (max-width: 1100px) 25vw, 230px"
            className="object-cover"
          />
        ) : (
          <CardArt
            kind={product.cat}
            accent={STYLE_ACCENT[product.style]}
            sun={product.sun}
            opacity={product.style === "acetate" ? 0.55 : 1}
            main={product.main}
          />
        )}
        <span className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-20px)] overflow-hidden rounded-full bg-white px-2.5 py-[7px] text-[11px] leading-none font-extrabold text-ellipsis whitespace-nowrap text-navy">
          {tag}
        </span>
      </a>
      <FavButton productId={product.id} />
      <div className="flex flex-col gap-0.5 px-1 pt-2.5">
        <a
          href={href}
          onClick={onSelect}
          className="font-display text-[19px] leading-[1.15] font-bold text-navy no-underline hover:text-blue"
        >
          {product.name}
        </a>
        <div className="truncate text-[13px] font-bold text-muted">
          {catLabel} · {t.styles[product.style]}
        </div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-[13px] font-bold whitespace-nowrap text-muted">
            {t.from} <b className="font-display text-lg font-bold text-price">{formatPrice(getFromPrice(product))}</b>
          </span>
          <button
            type="button"
            onClick={() => (sampled ? useUi.getState().setCartOpen(true) : requestSample(product.id))}
            className={`inline-flex min-h-10 items-center gap-1 rounded-full border-0 px-3 text-xs leading-none font-extrabold whitespace-nowrap ${
              sampled ? "bg-pastel-mint text-green-ink" : "bg-soft text-navy hover:bg-soft-hover"
            }`}
          >
            {sampled ? t.sampled : t.sample}
          </button>
        </div>
      </div>
    </article>
  );
}
