import { Check } from "lucide-react";
import { t } from "@/i18n";

/** Donkerblauwe balk met 3 voordelen; op mobiel alleen de eerste. */
export function TopBar() {
  return (
    <div className="bg-navy text-[13px] font-bold text-white">
      <div className="wrap flex min-h-9 flex-wrap items-center justify-center gap-7 max-[720px]:gap-3.5 max-[720px]:text-xs">
        {[t.top1, t.top2, t.top3].map((text, i) => (
          <span key={text} className={`flex items-center gap-1.5 ${i > 0 ? "max-[720px]:hidden" : ""}`}>
            <Check size={15} strokeWidth={3} className="text-check" aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
