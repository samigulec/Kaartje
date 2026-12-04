import { LOCALE } from "@/i18n";

const numberFmt = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: true,
});

/** 130 → "€1,30"; 123456 → "€1.234,56" (zonder spatie na €, zoals in het ontwerp). */
export function formatPrice(cents: number): string {
  const sign = cents < 0 ? "−" : "";
  // nl-NL groepeert getallen < 10.000 niet standaard; forceer groepering zoals het ontwerp.
  const [int, dec] = numberFmt.format(Math.abs(cents) / 100).split(",");
  const grouped = int.replace(/\./g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}€${grouped},${dec}`;
}

/** Vult `{n}`-achtige placeholders: fill("Minimaal {n} stuks", { n: 50 }). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}
