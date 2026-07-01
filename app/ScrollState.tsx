"use client";

import { useEffect } from "react";

export default function ScrollState() {
  useEffect(() => {
    const updateScrollState = () => {
      document.documentElement.dataset.scrolled = window.scrollY > 120 ? "true" : "false";
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      delete document.documentElement.dataset.scrolled;
    };
  }, []);

  return null;
}