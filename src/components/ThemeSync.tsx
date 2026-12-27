"use client";

import { useEffect } from "react";

/** Applies saved theme mode ("dark" | "light") on mount. */
export function ThemeSync() {
  useEffect(() => {
    try {
      delete document.documentElement.dataset.accent;
      const savedTheme = localStorage.getItem("moviehub_theme");
      if (savedTheme === "light") {
        document.documentElement.dataset.theme = "light";
      } else {
        delete document.documentElement.dataset.theme;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  return null;
}
