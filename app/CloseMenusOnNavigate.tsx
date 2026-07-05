"use client";

import { useEffect } from "react";

export default function CloseMenusOnNavigate() {
  useEffect(() => {
    const closeMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a");

      if (!link) {
        return;
      }

      const menu = link.closest("details");
      menu?.removeAttribute("open");
    };

    document.addEventListener("click", closeMenu);
    return () => document.removeEventListener("click", closeMenu);
  }, []);

  return null;
}
