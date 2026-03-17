import Link from "next/link";

import { LanguageSwitcher } from "@/components/language-switcher";
import { navigation } from "@/content/site";
import type { Locale } from "@/lib/types";

interface SiteHeaderProps {
  locale: Locale;
  switchLabel: string;
}

export function SiteHeader({ locale, switchLabel }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link className="site-mark" href={`/${locale}`}>
          <span className="site-mark__monogram">YH</span>
          <span className="site-mark__text">
            Yehosua Hercules
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navigation[locale].map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <LanguageSwitcher locale={locale} label={switchLabel} />
      </div>
    </header>
  );
}
