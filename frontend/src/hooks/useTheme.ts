import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "centryx-theme";

function readDocumentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function useTheme() {
  // Null until mounted: the server and first client render both show the dark default,
  // then we adopt whatever the inline head script already applied from localStorage.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(readDocumentTheme());
  }, []);

  useEffect(() => {
    if (theme === null) {
      return;
    }

    document.documentElement.dataset.theme = theme;

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage can be blocked (private mode, embedded webviews); the theme still applies for this visit.
    }

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#08090d" : "#f2eee6");
  }, [theme]);

  const current = theme ?? "dark";
  const toggleTheme = () => setTheme(current === "dark" ? "light" : "dark");

  return { theme: current, toggleTheme };
}
