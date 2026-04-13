"use client";

import { useEffect, useState } from "react";

import { MonitorIcon, MoonIcon, SunIcon } from "@/components/icons";
import { isTheme, resolveTheme, themeStorageKey } from "@/lib/theme";
import type { Theme } from "@/lib/types";

interface ThemeToggleProps {
  locale: "en" | "es";
}

const labels = {
  en: {
    group: "Theme",
    system: "System",
    light: "Light",
    dark: "Dark",
  },
  es: {
    group: "Tema",
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
  },
} as const;

export function ThemeToggle({ locale }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const syncTheme = () => {
      const stored = localStorage.getItem(themeStorageKey);
      const nextTheme = isTheme(stored) ? stored : "system";

      setTheme(nextTheme);
      document.documentElement.dataset.themePreference = nextTheme;
      document.documentElement.dataset.theme = resolveTheme(
        nextTheme,
        window.matchMedia("(prefers-color-scheme: dark)").matches,
      );
    };

    syncTheme();

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => {
      if ((localStorage.getItem(themeStorageKey) ?? "system") === "system") {
        syncTheme();
      }
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === themeStorageKey) {
        syncTheme();
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const setThemePreference = (nextTheme: Theme) => {
    localStorage.setItem(themeStorageKey, nextTheme);
    setTheme(nextTheme);
    document.documentElement.dataset.themePreference = nextTheme;
    document.documentElement.dataset.theme = resolveTheme(
      nextTheme,
      window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
  };

  const copy = labels[locale];

  return (
    <div className="theme-toggle" role="group" aria-label={copy.group}>
      <button
        className={`theme-toggle__button${theme === "system" ? " is-active" : ""}`}
        type="button"
        onClick={() => setThemePreference("system")}
        aria-pressed={theme === "system"}
        title={copy.system}
      >
        <MonitorIcon />
        <span>{copy.system}</span>
      </button>
      <button
        className={`theme-toggle__button${theme === "light" ? " is-active" : ""}`}
        type="button"
        onClick={() => setThemePreference("light")}
        aria-pressed={theme === "light"}
        title={copy.light}
      >
        <SunIcon />
        <span>{copy.light}</span>
      </button>
      <button
        className={`theme-toggle__button${theme === "dark" ? " is-active" : ""}`}
        type="button"
        onClick={() => setThemePreference("dark")}
        aria-pressed={theme === "dark"}
        title={copy.dark}
      >
        <MoonIcon />
        <span>{copy.dark}</span>
      </button>
    </div>
  );
}
