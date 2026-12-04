"use client";

import { Check } from "lucide-react";
import { useUi } from "@/store/ui";

/** Korte melding (2,4 s). De live-regio staat altijd in de DOM zodat schermlezers hem oppikken. */
export function Toast() {
  const toast = useUi((s) => s.toast);
  return (
    <div role="status" aria-live="polite">
      {toast && (
        <div
          key={toast.id}
          className="fixed top-[170px] left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-navy px-[18px] py-3 text-sm font-extrabold whitespace-nowrap text-white shadow-toast max-[720px]:top-auto max-[720px]:bottom-[170px]"
        >
          <Check size={16} strokeWidth={3} className="text-check" aria-hidden="true" />
          {toast.message}
        </div>
      )}
    </div>
  );
}
