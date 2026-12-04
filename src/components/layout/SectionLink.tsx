"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { closeMenus } from "@/lib/actions";
import { scrollToSection } from "@/lib/scroll";

/**
 * Link naar een sectie (planner, calculator, FAQ). Staat de sectie op deze pagina,
 * dan scrollen we erheen; anders naar de homepage met #sectie.
 */
export function SectionLink({
  id,
  className,
  onMouseEnter,
  children,
}: {
  id: string;
  className?: string;
  onMouseEnter?: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={`/#${id}`}
      className={className}
      onMouseEnter={onMouseEnter}
      onClick={(e) => {
        closeMenus();
        if (document.getElementById(id)) {
          e.preventDefault();
          scrollToSection(id);
        }
      }}
    >
      {children}
    </Link>
  );
}
