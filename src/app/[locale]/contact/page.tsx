import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/contact-form";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { contactLinks, profile, siteCopy } from "@/content/site";
import { isLocale, pickLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return {
    title: locale === "en" ? "Contact" : "Contacto",
    description: siteCopy[locale].contactPage.description,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = siteCopy[locale].contactPage;

  return (
    <div className="shell">
      <section className="section">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        <div className="contact-page-layout">
          <ContactForm locale={locale} email={profile.email} phone={profile.phone} />

          <div className="contact-page-layout__rail">
            <article className="contact-card">
              <div className="contact-card__copy">
                <p className="label">{copy.opportunitiesTitle}</p>
                <ul className="signal-list">
                  {copy.opportunities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="contact-card__actions">
                {contactLinks.map((link) => (
                  <Link
                    key={link.href}
                    className={link.accent ? "button" : "button button--secondary"}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{pickLocale(link.label, locale)}</span>
                    {link.href.startsWith("mailto:") || link.href.startsWith("tel:") ? (
                      <ArrowRightIcon />
                    ) : (
                      <ArrowUpRightIcon />
                    )}
                  </Link>
                ))}
              </div>
            </article>

            <article className="info-panel info-panel--emphasis">
              <p className="label">{siteCopy[locale].contact.availabilityLabel}</p>
              <p>{profile.availability[locale]}</p>
              <ul className="signal-list">
                {profile.focusAreas.map((item) => (
                  <li key={item.en}>{item[locale]}</li>
                ))}
              </ul>
            </article>

            <article className="info-panel">
              <p className="label">{copy.validationTitle}</p>
              <p>{copy.validationDescription}</p>

              <div className="utility-links">
                <Link className="text-link" href={`/${locale}/resume`}>
                  <span>{copy.secondaryCta}</span>
                  <ArrowRightIcon />
                </Link>
                <Link
                  className="text-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </Link>
                <Link className="text-link" href={`/${locale}/projects`}>
                  <span>{siteCopy[locale].hero.primaryCta}</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
