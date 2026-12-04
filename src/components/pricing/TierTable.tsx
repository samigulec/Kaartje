import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/format";
import { getTierTable } from "@/lib/price";

export function TierTable({ product, activeIndex }: { product: Product; activeIndex: number }) {
  return (
    <div className="grid grid-cols-5 gap-2 max-[560px]:grid-cols-3">
      {getTierTable(product).map((tier, i) => {
        const on = i === activeIndex;
        return (
          <div
            key={tier.min}
            aria-current={on ? "true" : undefined}
            className={`rounded-[14px] border-2 px-1 py-2.5 text-center text-xs font-bold text-muted ${
              on ? "border-blue bg-blue-tint" : "border-transparent bg-soft2"
            }`}
          >
            {tier.min}+
            <b className={`mt-0.5 block font-display text-base ${on ? "text-blue" : "text-navy"}`}>{formatPrice(tier.unit)}</b>
          </div>
        );
      })}
    </div>
  );
}
