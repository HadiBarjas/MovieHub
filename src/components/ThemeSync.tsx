"use client";

import { useEffect } from "react";

/** Applies saved theme mode ("dark" | "light") or falls back to OS/phone preference. */
export function ThemeSync() {
  useEffect(() => {
    const applyTheme = (mode: "dark" | "light") => {
      if (mode === "light") {
        document.documentElement.dataset.theme = "light";
      } else {
        delete document.documentElement.dataset.theme;
      }
    };

    try {
      delete document.documentElement.dataset.accent;
      const savedTheme = localStorage.getItem("moviehub_theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        applyTheme(savedTheme);
        return;
      }

      const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
      applyTheme(mediaQuery.matches ? "light" : "dark");

      const handleChange = (e: MediaQueryListEvent) => {
        if (!localStorage.getItem("moviehub_theme")) {
          applyTheme(e.matches ? "light" : "dark");
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    } catch {
      // Ignore storage or matchMedia errors
    }
  }, []);

  return null;
}
