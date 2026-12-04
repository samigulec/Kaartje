"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HeroArt } from "@/components/illustrations";
import { t } from "@/i18n";
import { requestCurrentSample, showProducts } from "@/lib/actions";
import { useReducedMotion } from "@/lib/hooks";
import { SECTION } from "@/lib/scroll";
import { isHomeView } from "@/lib/search";
import { useBrowse } from "@/store/browse";

const SLIDE_MS = 7000;
const SWIPE_THRESHOLD = 40;
const SLIDE_BG = ["bg-pastel-sky-hero", "bg-pastel-peach-hero", "bg-pastel-henna-hero"];
const COUNT = t.slides.length;

const arrowCls =
  "absolute top-1/2 z-[2] -mt-[22px] flex size-11 items-center justify-center rounded-full border-0 bg-white text-navy shadow-float max-[640px]:hidden";

/**
 * 3 slides, wisselt elke 7 s. Stopt buiten de homeweergave, tijdens zoeken,
 * bij prefers-reduced-motion en zolang de muis/focus op de carrousel staat.
 */
export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const onHome = useBrowse((s) => isHomeView(s));
  const autoplay = onHome && !reducedMotion && !paused;

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % COUNT), SLIDE_MS);
    return () => clearInterval(id);
  }, [autoplay]);

  const prev = () => setIndex((i) => (i + COUNT - 1) % COUNT);
  const next = () => setIndex((i) => (i + 1) % COUNT);

  const slide = t.slides[index];
  const ctaCls = "btn btn-blue";

  return (
    <div
      className={`relative flex min-h-[380px] items-center gap-6 overflow-hidden rounded-hero px-11 py-10 max-[640px]:min-h-0 max-[640px]:flex-col-reverse max-[640px]:items-start max-[640px]:rounded-[26px] max-[640px]:px-[22px] max-[640px]:pt-[26px] max-[640px]:pb-16 ${SLIDE_BG[index]}`}
      aria-roledescription="carousel"
      aria-label={t.slidesAria}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (dx <= -SWIPE_THRESHOLD) next();
        else if (dx >= SWIPE_THRESHOLD) prev();
      }}
    >
      <div
        className="relative z-[1] min-w-0 flex-1"
        aria-roledescription="slide"
        aria-label={`${t.slideN} ${index + 1} / ${COUNT}`}
        aria-live={autoplay ? "off" : "polite"}
      >
        <span className="mb-4 inline-block rounded-full bg-white px-3.5 py-2 text-[13px] font-extrabold">{slide.ey}</span>
        <h1 className="m-0 mb-3 font-display text-[46px] leading-[1.05] font-bold text-navy max-[640px]:text-[32px]">
          {slide.h}
        </h1>
        <p className="m-0 mb-6 max-w-[420px] text-[17px] leading-[1.55] text-body2 max-[640px]:text-[15px]">{slide.p}</p>
        <div className="flex flex-wrap gap-2.5">
          {index === 1 ? (
            <button type="button" className={ctaCls} onClick={requestCurrentSample}>
              {slide.cta}
            </button>
          ) : (
            <a
              className={ctaCls}
              href={`#${SECTION.products}`}
              onClick={(e) => {
                e.preventDefault();
                showProducts(index === 0 ? "wedding" : "kina");
              }}
            >
              {slide.cta}
            </a>
          )}
        </div>
      </div>
      <HeroArt index={index} className="h-auto w-[260px] flex-none max-[640px]:w-[150px]" />
      <button type="button" aria-label={t.prev} onClick={prev} className={`${arrowCls} left-3.5`}>
        <ChevronLeft size={20} strokeWidth={2.6} aria-hidden="true" />
      </button>
      <button type="button" aria-label={t.next} onClick={next} className={`${arrowCls} right-3.5`}>
        <ChevronRight size={20} strokeWidth={2.6} aria-hidden="true" />
      </button>
      <div className="absolute bottom-[22px] left-11 z-[2] flex items-center gap-1 max-[640px]:left-[22px]">
        {t.slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${t.slideN} ${i + 1}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="flex min-h-11 min-w-9 items-center justify-center border-0 bg-transparent p-0"
          >
            <span
              className={`h-3 rounded-full bg-navy transition-[width,opacity] duration-200 ${
                i === index ? "w-[30px] opacity-100" : "w-3 opacity-20"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
