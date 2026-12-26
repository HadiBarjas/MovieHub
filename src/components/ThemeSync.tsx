"use client";

import { useEffect } from "react";

/** Applies saved accent color ("purple" | "crimson" | "ocean" | "rose") on mount. */
export function ThemeSync() {
  useEffect(() => {
    try {
      document.documentElement.classList.remove("light");
      const saved = localStorage.getItem("moviehub_accent");
      if (saved && saved !== "purple") {
        document.documentElement.dataset.accent = saved;
      } else {
        delete document.documentElement.dataset.accent;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  return null;
}
