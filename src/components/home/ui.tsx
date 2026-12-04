import type { ReactNode } from "react";

/** Sectiekop (.h2 in het ontwerp). */
export function SectionTitle({ children, as: Tag = "h2", className = "" }: { children: ReactNode; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag className={`m-0 font-display text-[32px] leading-[1.1] font-bold max-[640px]:text-[26px] ${className}`}>{children}</Tag>
  );
}

export function SectionSub({ children }: { children: ReactNode }) {
  return <p className="mt-1.5 mb-0 text-[15px] font-semibold text-muted">{children}</p>;
}

/** "Bekijk alles →"-achtige link (.more). */
export const moreLinkCls =
  "inline-flex min-h-11 items-center gap-1.5 border-0 bg-transparent px-1 text-[15px] font-extrabold text-blue no-underline hover:text-[#1E3FA0]";
