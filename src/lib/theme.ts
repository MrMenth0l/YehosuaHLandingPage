import type { Theme } from "@/lib/types";

export const themeStorageKey = "yehosua-theme";
export const themes: Theme[] = ["system", "light", "dark"];

export function isTheme(value: string | null): value is Theme {
  return value === "system" || value === "light" || value === "dark";
}

export function resolveTheme(theme: Theme, prefersDark: boolean): "light" | "dark" {
  if (theme === "system") {
    return prefersDark ? "dark" : "light";
  }

  return theme;
}

export function getThemeScript() {
  return `
    (() => {
      const storageKey = "${themeStorageKey}";
      const root = document.documentElement;
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const stored = localStorage.getItem(storageKey);
      const theme =
        stored === "light" || stored === "dark" || stored === "system"
          ? stored
          : "system";
      const resolved = theme === "system" ? (mediaQuery.matches ? "dark" : "light") : theme;

      root.dataset.themePreference = theme;
      root.dataset.theme = resolved;
    })();
  `;
}
