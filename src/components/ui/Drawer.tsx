"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { t } from "@/i18n";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side: "left" | "right";
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  bodyClassName?: string;
}

/**
 * Lade die van links/rechts inschuift (role="dialog", aria-modal).
 * Esc of klik op de overlay sluit; focus blijft in de lade en gaat daarna terug naar de opener.
 */
export function Drawer({ open, onClose, side, title, children, footer, bodyClassName = "" }: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-[rgba(15,23,41,0.45)]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`fixed top-0 bottom-0 z-[51] flex w-[min(420px,92vw)] flex-col bg-white shadow-drawer ${
          side === "right" ? "right-0 rounded-l-[28px]" : "left-0 rounded-r-[28px]"
        }`}
      >
        <div className="flex items-center justify-between border-b-2 border-soft px-[22px] py-5">
          <h2 className="m-0 font-display text-2xl font-bold">{title}</h2>
          <button
            type="button"
            aria-label={t.close}
            onClick={onClose}
            className="flex size-11 items-center justify-center rounded-[14px] border-0 bg-soft text-navy"
          >
            <X size={20} strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>
        <div className={`flex-1 overflow-y-auto px-[22px] py-3.5 ${bodyClassName}`}>{children}</div>
        {footer && <div className="border-t-2 border-soft px-[22px] pt-[18px] pb-[22px]">{footer}</div>}
      </div>
    </>
  );
}
