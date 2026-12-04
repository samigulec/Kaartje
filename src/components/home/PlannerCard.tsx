"use client";

import { useEffect, useState } from "react";
import { DEFAULT_EVENT_DATE } from "@/data/plan";
import { t } from "@/i18n";
import { buildPlan, daysUntil, formatLongDate, todayNoonUtc } from "@/lib/plan";

/** Bestelplanner: feestdatum → aftelling + 5 stappen. Voorbije stappen worden vaag en tonen "voorbij". */
export function PlannerCard() {
  const [date, setDate] = useState(DEFAULT_EVENT_DATE);
  // "Vandaag" pas na mount bepalen: server en browser kunnen een andere datum/tijdzone hebben.
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(todayNoonUtc()), []);

  const plan = buildPlan(date, today);
  const days = today === null ? null : daysUntil(date, today);

  return (
    <div className="rounded-panel-lg bg-pastel-sky-hero p-[30px] max-[520px]:rounded-3xl max-[520px]:p-[22px]">
      <h2 className="m-0 mb-2 font-display text-[28px] leading-[1.1] font-bold">{t.plH}</h2>
      <p className="m-0 mb-[18px] text-[15px] leading-[1.5] font-semibold text-body2">{t.plP}</p>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="pl-date" className="mb-1.5 block text-xs font-extrabold text-muted">
            {t.plDate}
          </label>
          <input
            id="pl-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="min-h-[50px] rounded-[14px] border-2 border-white bg-white px-3.5 text-base font-extrabold text-navy focus:border-blue focus:outline-none"
          />
        </div>
        {days !== null && days > 0 && (
          <div className="flex min-h-[50px] flex-col justify-center rounded-[14px] bg-white px-4 py-2.5" aria-live="polite">
            <b className="font-display text-xl leading-none">{days}</b>
            <span className="text-xs font-bold text-muted">{t.daysLeft}</span>
          </div>
        )}
      </div>
      <ol className="m-0 list-none rounded-[20px] bg-white px-4 py-1.5">
        {plan.map((step) => (
          <li
            key={step.index}
            className={`flex items-center gap-3 border-b-2 border-dashed border-line-soft py-3 last:border-b-0 ${step.past ? "opacity-55" : ""}`}
          >
            <span className="size-3 flex-none rounded-full" style={{ background: step.color }} aria-hidden="true" />
            <span className="flex-1 text-sm font-extrabold">{t.plSteps[step.index]}</span>
            <span className={`text-[13px] font-extrabold whitespace-nowrap ${step.past ? "text-muted" : "text-blue-ink"}`}>
              {step.date === null ? "—" : step.past ? t.plPast : formatLongDate(step.date)}
            </span>
          </li>
        ))}
      </ol>
      {/* In het ontwerp wint `.card-l>p` van `.pl-note`: 15px, body2. */}
      <p className="mt-0 mb-[18px] text-[15px] leading-[1.5] font-semibold text-body2">{t.plNote}</p>
    </div>
  );
}
