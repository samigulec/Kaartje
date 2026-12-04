import { PLAN_STEPS } from "@/data/plan";
import { LOCALE } from "@/i18n";

const DAY_MS = 86_400_000;

/** "2027-06-12" → UTC-middag als timestamp, of null bij een ongeldige datum. */
export function parseIsoDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const ms = Date.parse(`${value}T12:00:00Z`);
  return Number.isNaN(ms) ? null : ms;
}

/** Vandaag (lokale kalenderdag) als UTC-middag-timestamp, vergelijkbaar met `parseIsoDate`. */
export function todayNoonUtc(now: Date = new Date()): number {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12);
}

export interface PlanItem {
  index: number;
  color: string;
  /** Timestamp van de stap, of null zonder geldige datum. */
  date: number | null;
  /** Alleen bekend als `today` is meegegeven. */
  past: boolean;
}

export function buildPlan(eventDate: string, today: number | null): PlanItem[] {
  const ev = parseIsoDate(eventDate);
  return PLAN_STEPS.map((step, index) => {
    const date = ev === null ? null : ev + step.days * DAY_MS;
    return { index, color: step.color, date, past: date !== null && today !== null && date < today };
  });
}

export function daysUntil(eventDate: string, today: number): number | null {
  const ev = parseIsoDate(eventDate);
  return ev === null ? null : Math.round((ev - today) / DAY_MS);
}

const dateFmt = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Timestamp → "12 juni 2027". */
export function formatLongDate(ms: number): string {
  return dateFmt.format(ms);
}
