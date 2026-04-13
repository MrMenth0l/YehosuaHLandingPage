import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import {
  contactLinks,
  coreCompetencies,
  education,
  experience,
  leadership,
  communityService,
  profile,
  siteCopy,
  skillGroups,
} from "@/content/site";
import {
  getProjectCategoryCounts,
  getProjectsByTier,
} from "@/lib/content";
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
    title: locale === "en" ? "Home" : "Inicio",
    description: profile.headline[locale],
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = siteCopy[locale];
  const flagshipProjects = getProjectsByTier(locale, "flagship");
  const spotlightProjects = getProjectsByTier(locale, "spotlight");
  const archiveProjects = getProjectsByTier(locale, "archive").slice(0, 4);
  const categoryCounts = getProjectCategoryCounts(locale);

  return (
    <div className="shell">
      <section className="section section--hero">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>{copy.hero.title}</h1>
            <p className="lede">{copy.hero.description}</p>

            <div className="metric-strip">
              {copy.proof.stats.map((stat) => (
                <div key={stat.label} className="metric-tile">
                  <span className="metric-tile__value">{stat.value}</span>
                  <span className="metric-tile__label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="path-grid">
              <Link className="path-card path-card--primary" href="#selected-work">
                <div>
                  <span className="path-card__eyebrow">{copy.flagship.eyebrow}</span>
                  <h2>{copy.hero.secondaryCta}</h2>
                  <p>{copy.flagship.description}</p>
                </div>
                <ArrowRightIcon />
              </Link>

              <Link className="path-card" href={`/${locale}/projects`}>
                <div>
                  <span className="path-card__eyebrow">{copy.archivePreview.eyebrow}</span>
                  <h2>{copy.hero.primaryCta}</h2>
                  <p>{copy.archivePreview.description}</p>
                </div>
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="hero-tertiary">
              <Link className="text-link" href={`/${locale}/contact`}>
                <span>{copy.contact.eyebrow}</span>
                <ArrowRightIcon />
              </Link>
              <Link className="text-link" href={`/${locale}/resume`}>
                <span>{copy.hero.tertiaryCta}</span>
                <ArrowRightIcon />
              </Link>
              <Link
                className="text-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <span>{copy.hero.githubCta}</span>
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>

          <aside className="hero-rail">
            <div className="info-panel info-panel--emphasis">
              <p className="label">{copy.proof.eyebrow}</p>
              <h2>{copy.proof.title}</h2>
              <p>{copy.proof.description}</p>
            </div>

            <div className="info-panel">
              <p className="label">{copy.contact.availabilityLabel}</p>
              <p>{profile.availability[locale]}</p>
              <ul className="signal-list">
                {profile.focusAreas.map((item) => (
                  <li key={item.en}>{item[locale]}</li>
                ))}
              </ul>
              <div className="utility-links">
                {contactLinks.map((link) => (
                  <Link
                    key={link.href}
                    className="text-link"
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
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={copy.capability.eyebrow}
          title={copy.capability.title}
          description={copy.capability.description}
        />

        <div className="capability-grid">
          {copy.capability.pillars.map((pillar) => (
            <article key={pillar.title} className="capability-card">
              <p className="label">{copy.capability.eyebrow}</p>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--band" id="selected-work">
        <SectionHeading
          eyebrow={copy.workChapter.eyebrow}
          title={copy.workChapter.title}
          description={copy.workChapter.description}
        />

        <div className="spotlight-bridge">
          <div className="spotlight-bridge__intro">
            <p className="label">{copy.spotlight.eyebrow}</p>
            <h3>{copy.spotlight.title}</h3>
            <p>{copy.spotlight.description}</p>
          </div>

          <div className="spotlight-bridge__grid">
            {spotlightProjects.map((project) => (
              <ProjectCard
                key={project.repoName}
                locale={locale}
                project={project}
                variant="condensed"
              />
            ))}
          </div>
        </div>

        <div className="work-rails">
          <article className="work-rail">
            <SectionHeading
              eyebrow={copy.flagship.eyebrow}
              title={copy.flagship.title}
              description={copy.flagship.description}
              size="compact"
            />

            <div className="project-stack">
              {flagshipProjects.map((project, index) => (
                <ProjectCard
                  key={project.repoName}
                  locale={locale}
                  project={project}
                  variant={index === 0 ? "featured" : "standard"}
                />
              ))}
            </div>

            <Link className="button button--secondary" href={`/${locale}/projects`}>
              <span>{copy.workChapter.primaryCta}</span>
              <ArrowRightIcon />
            </Link>
          </article>

          <article className="work-rail">
            <SectionHeading
              eyebrow={copy.archivePreview.eyebrow}
              title={copy.archivePreview.title}
              description={copy.archivePreview.description}
              size="compact"
              action={(
                <Link className="text-link" href={`/${locale}/projects`}>
                  <span>{copy.archivePreview.cta}</span>
                  <ArrowRightIcon />
                </Link>
              )}
            />

            <div className="category-metrics">
              {categoryCounts.map((item) => (
                <div key={item.category} className="category-metrics__item">
                  <span className="category-metrics__value">{item.count}</span>
                  <span className="category-metrics__label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="project-stack">
              {archiveProjects.map((project) => (
                <ProjectCard
                  key={project.repoName}
                  locale={locale}
                  project={project}
                  variant="condensed"
                />
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={copy.background.eyebrow}
          title={copy.background.title}
          description={copy.background.description}
        />

        <div className="credibility-layout">
          <div className="credibility-layout__main">
            <article className="info-panel info-panel--emphasis">
              <p className="label">{copy.background.educationTitle}</p>
              {profile.summary.map((paragraph) => (
                <p key={paragraph.en}>{paragraph[locale]}</p>
              ))}
              <div className="info-list">
                {education.map((item) => (
                  <div key={item.institution}>
                    <strong>{item.institution}</strong>
                    <p>{item.degree[locale]}</p>
                    <p>{item.period} | {item.location}</p>
                  </div>
                ))}
                {experience.map((item) => (
                  <div key={item.company}>
                    <strong>{item.title[locale]}</strong>
                    <p>{item.company}</p>
                    <p>{item.period} | {item.location}</p>
                  </div>
                ))}
              </div>
            </article>

            <div className="proof-grid">
              <article className="info-panel">
                <p className="label">{copy.background.skillsTitle}</p>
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
                  <p className="meta-label">{copy.skills.competenciesTitle}</p>
                  <div className="tag-list">
                    {coreCompetencies.map((item) => (
                      <span key={item.en} className="tag">
                        {item[locale]}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <article className="info-panel">
                <p className="label">{copy.leadership.title}</p>
                <div className="info-list">
                  {leadership.map((item) => (
                    <div key={item.organization + item.period}>
                      <strong>{item.title[locale]}</strong>
                      <p>{item.organization}</p>
                      <p>{item.period}</p>
                    </div>
                  ))}
                  {communityService.map((item) => (
                    <div key={item.organization + item.period}>
                      <strong>{item.title[locale]}</strong>
                      <p>{item.organization}</p>
                      <p>{item.location ? `${item.location} | ${item.period}` : item.period}</p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>

          <div className="credibility-layout__rail">
            <article className="contact-card">
              <div className="contact-card__copy">
                <p className="label">{copy.credibility.eyebrow}</p>
                <h2>{copy.credibility.title}</h2>
                <p>{copy.credibility.description}</p>
              </div>

              <div className="contact-card__actions">
                <Link className="button" href={`/${locale}/contact`}>
                  <span>{copy.contact.eyebrow}</span>
                  <ArrowRightIcon />
                </Link>
                <Link className="button button--secondary" href={`/${locale}/resume`}>
                  <span>{copy.background.resumeCta}</span>
                  <ArrowRightIcon />
                </Link>
              </div>

              <div className="contact-card__meta">
                <div>
                  <p className="label">{copy.credibility.focusTitle}</p>
                  <ul className="signal-list">
                    {profile.focusAreas.map((item) => (
                      <li key={item.en}>{item[locale]}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="label">{copy.credibility.resumeTitle}</p>
                  <p>{profile.headline[locale]}</p>
                  <div className="utility-links">
                    {contactLinks.map((link) => (
                      <Link
                        key={link.href}
                        className="text-link"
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
                    <Link
                      className="text-link"
                      href={resumePdfPath}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>PDF</span>
                      <ArrowUpRightIcon />
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            <article className="info-panel">
              <p className="label">{copy.contact.eyebrow}</p>
              <p>{copy.contact.title}</p>
              <p>{copy.contact.description}</p>
              <div className="utility-links">
                {contactLinks.map((link) => (
                  <Link
                    key={link.href}
                    className="text-link"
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
          </div>
        </div>
      </section>
    </div>
  );
}
