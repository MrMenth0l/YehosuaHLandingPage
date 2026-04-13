import type { ReactNode } from "react";

import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteCopy } from "@/content/site";
import { isLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div className="site-root" lang={locale}>
      <SiteHeader locale={locale} switchLabel={siteCopy[locale].switchLabel} />
      <main className="site-main" id="main-content">
        {children}
      </main>
      <SiteFooter locale={locale} note={siteCopy[locale].footer.note} />
    </div>
  );
}
