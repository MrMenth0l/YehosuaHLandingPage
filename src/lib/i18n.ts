import type { Locale, LocalizedString } from "@/lib/types";

export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function toggleLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function pickLocale(value: LocalizedString, locale: Locale): string {
  return value[locale];
}
