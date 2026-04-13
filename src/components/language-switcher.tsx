"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { toggleLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

export function LanguageSwitcher({
  locale,
  label,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const nextLocale = toggleLocale(locale);

  const nextPath = (() => {
    const segments = pathname.split("/").filter(Boolean);

    if (segments.length === 0) {
      return `/${nextLocale}`;
    }

    segments[0] = nextLocale;
    return `/${segments.join("/")}`;
  })();

  return (
    <Link className="locale-switcher" href={nextPath} aria-label={label}>
      <span className="locale-switcher__label">{locale.toUpperCase()}</span>
      <span className="locale-switcher__divider" />
      <span className="locale-switcher__next">{nextLocale.toUpperCase()}</span>
    </Link>
  );
}
