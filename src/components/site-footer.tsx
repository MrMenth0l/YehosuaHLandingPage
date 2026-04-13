import Link from "next/link";

import { contactLinks, profile } from "@/content/site";
import { pickLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface SiteFooterProps {
  locale: Locale;
  note: string;
}

export function SiteFooter({ locale, note }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__intro">
          <p className="footer-title">{profile.name}</p>
          <p className="footer-copy">{note}</p>
        </div>

        <div className="footer-links">
          {contactLinks.map((link) => (
            <Link key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {pickLocale(link.label, locale)}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
