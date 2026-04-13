"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { navigation } from "@/content/site";
import type { Locale } from "@/lib/types";

interface SiteHeaderProps {
  locale: Locale;
  switchLabel: string;
}

export function SiteHeader({ locale, switchLabel }: SiteHeaderProps) {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="site-mark" href={`/${locale}`}>
          <span className="site-mark__monogram">YH</span>
          <span className="site-mark__copy">
            <span className="site-mark__name" translate="no">
              Yehosua Hercules
            </span>
            <span className="site-mark__meta">
              {locale === "en" ? "Evidence-first portfolio" : "Portafolio basado en evidencia"}
            </span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navigation[locale].map((item) => {
            const targetPath = item.href.split("#")[0];
            const isActive = pathname === targetPath && !item.href.includes("#");

            return (
              <Link
                key={item.href}
                className={`site-nav__link${isActive ? " is-active" : ""}`}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__utilities">
          <LanguageSwitcher locale={locale} label={switchLabel} />
          <ThemeToggle locale={locale} />
        </div>
      </div>
    </header>
  );
}
