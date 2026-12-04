"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ROUTES } from "@/lib/routes";
import { useBrowse } from "@/store/browse";
import { useUi } from "@/store/ui";

/** Bij elke paginawissel: menu's dicht, en buiten /zoeken een leeg zoekveld. */
export function RouteChangeHandler() {
  const pathname = usePathname();
  useEffect(() => {
    useUi.getState().closeMenus();
    if (pathname !== ROUTES.search) useBrowse.getState().setQuery("");
  }, [pathname]);
  return null;
}
