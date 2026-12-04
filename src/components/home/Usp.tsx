import { FileCheck, Layers, MessageCircle, Truck } from "lucide-react";
import { t } from "@/i18n";

const ITEMS = [
  { Icon: Layers, bg: "bg-pastel-sun", title: t.u1, sub: t.u1s },
  { Icon: FileCheck, bg: "bg-pastel-peach", title: t.u2, sub: t.u2s },
  { Icon: Truck, bg: "bg-pastel-sky", title: t.u3, sub: t.u3s },
  { Icon: MessageCircle, bg: "bg-pastel-mint", title: t.u4, sub: t.u4s },
];

export function Usp() {
  return (
    <section className="bg-soft2" aria-label={t.uspAria}>
      <div className="wrap grid grid-cols-4 gap-4 py-7 min-[1288px]:px-0 max-[900px]:grid-cols-2 max-[900px]:gap-5">
        {ITEMS.map(({ Icon, bg, title, sub }) => (
          <div key={title} className="flex items-center gap-3.5 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-2">
            <span className={`flex size-[52px] flex-none items-center justify-center rounded-full text-navy ${bg}`}>
              <Icon size={24} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <b className="block text-[15px] leading-[1.3] font-extrabold">{title}</b>
              <span className="text-[13px] font-semibold text-muted">{sub}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
