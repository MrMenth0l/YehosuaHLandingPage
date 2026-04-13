import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import {
  communityService,
  contactLinks,
  coreCompetencies,
  education,
  experience,
  leadership,
  profile,
  siteCopy,
  skillGroups,
} from "@/content/site";
import { isLocale, pickLocale } from "@/lib/i18n";

const resumePdfPath = "/assets/resume/Resume_Yehosua_Hercules.pdf";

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
    title: locale === "en" ? "Resume" : "CV",
    description: siteCopy[locale].resumePage.description,
  };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = siteCopy[locale].resumePage;
  const sections = copy.sections;

  return (
    <div className="shell">
      <section className="section">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        <div className="resume-layout">
          <div className="resume-layout__main">
            <article className="info-panel info-panel--emphasis">
              <p className="label">{copy.summaryTitle}</p>
              <p>{copy.summaryDescription}</p>
            </article>

            <article className="resume-summary">
              <div className="resume-summary__header">
                <div>
                  <p className="label">{profile.name}</p>
                  <h2>{profile.headline[locale]}</h2>
                </div>
                <p className="resume-summary__location">{profile.location}</p>
              </div>

              <div className="utility-links">
                {contactLinks.map((link) => (
                  <Link key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">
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

            <div className="resume-sections">
              <article className="content-block">
                <div className="content-block__heading">
                  <p className="label">{sections.educationLabel}</p>
                  <h2>{sections.educationTitle}</h2>
                </div>
                <div className="info-list">
                  {education.map((item) => (
                    <div key={item.institution}>
                      <strong>{item.institution}</strong>
                      <p>{item.degree[locale]}</p>
                      <p>{item.period} | {item.location}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="content-block">
                <div className="content-block__heading">
                  <p className="label">{sections.skillsLabel}</p>
                  <h2>{sections.skillsTitle}</h2>
                </div>

                {skillGroups.map((group) => (
                  <div key={group.label.en} className="stack-group">
                    <p className="meta-label">{group.label[locale]}</p>
                    <div className="tag-list">
                      {group.items.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="stack-group">
                  <p className="meta-label">{siteCopy[locale].skills.competenciesTitle}</p>
                  <div className="tag-list">
                    {coreCompetencies.map((item) => (
                      <span key={item.en} className="tag">
                        {item[locale]}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <article className="content-block">
                <div className="content-block__heading">
                  <p className="label">{sections.experienceLabel}</p>
                  <h2>{sections.experienceTitle}</h2>
                </div>
                <div className="info-list">
                  {experience.map((item) => (
                    <div key={item.company}>
                      <strong>{item.title[locale]}</strong>
                      <p>{item.company} | {item.period}</p>
                      <p>{item.location}</p>
                      <ul className="content-block__list">
                        {item.bullets.map((bullet) => (
                          <li key={bullet.en}>{bullet[locale]}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>

              <article className="content-block">
                <div className="content-block__heading">
                  <p className="label">{sections.leadershipLabel}</p>
                  <h2>{sections.leadershipTitle}</h2>
                </div>
                <div className="info-list">
                  {[...leadership, ...communityService].map((item) => (
                    <div key={item.organization + item.period}>
                      <strong>{item.title[locale]}</strong>
                      <p>{item.organization}</p>
                      <p>{item.location ? `${item.location} | ` : ""}{item.period}</p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>

          <aside className="resume-layout__aside">
            <div className="document-card">
              <p className="label">{copy.previewLabel}</p>
              <p>{copy.documentDescription}</p>

              <div className="resume-actions">
                <Link className="button" href={resumePdfPath} target="_blank" rel="noreferrer">
                  <span>{copy.downloadLabel}</span>
                  <ArrowUpRightIcon />
                </Link>
                <Link className="button button--secondary" href={resumePdfPath} target="_blank" rel="noreferrer">
                  <span>{copy.openLabel}</span>
                  <ArrowUpRightIcon />
                </Link>
              </div>

              <div className="document-card__desktop">
                <iframe src={resumePdfPath} title="Resume PDF preview" />
              </div>

              <details className="document-card__mobile">
                <summary>{copy.previewLabel}</summary>
                <iframe src={resumePdfPath} title="Resume PDF preview mobile" />
              </details>
            </div>

            <div className="info-panel">
              <p className="label">{siteCopy[locale].contact.eyebrow}</p>
              <p>{siteCopy[locale].contact.title}</p>
              <Link className="button button--secondary" href={`/${locale}/contact`}>
                <span>{copy.contactCta}</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
