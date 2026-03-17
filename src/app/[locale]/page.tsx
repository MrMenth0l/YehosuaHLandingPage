import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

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
  const archiveProjects = getProjectsByTier(locale, "archive").slice(0, 3);
  const categoryCounts = getProjectCategoryCounts(locale);

  return (
    <div className="shell">
      <section className="section hero">
        <div className="hero-grid">
          <div className="hero-copy panel reveal">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>{copy.hero.title}</h1>
            <p className="lede">{copy.hero.description}</p>

            <div className="button-row" style={{ marginTop: "1.5rem" }}>
              <Link className="button" href={`/${locale}/projects`}>
                {copy.hero.primaryCta}
              </Link>
              <Link className="button-secondary" href="#flagship">
                {copy.hero.secondaryCta}
              </Link>
              <Link className="button-ghost" href={`/${locale}/resume`}>
                {copy.hero.tertiaryCta}
              </Link>
            </div>

            <div className="contact-row">
              <Link
                className="text-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                {copy.hero.githubCta}
              </Link>
              {contactLinks.map((link) => (
                <Link
                  key={link.href}
                  className={link.accent ? "button-ghost" : "text-link"}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {pickLocale(link.label, locale)}
                </Link>
              ))}
            </div>
          </div>

          <div className="hero-side">
            <div className="proof-panel panel reveal delay-1">
              <p className="label">{copy.proof.eyebrow}</p>
              <h2>{copy.proof.title}</h2>
              <p>{copy.proof.description}</p>
            </div>

            <div className="stats-grid reveal delay-2">
              {copy.proof.stats.map((stat) => (
                <div key={stat.label} className="stat-card panel">
                  <span className="stat-card__value">{stat.value}</span>
                  <span className="stat-card__label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="signal-card panel reveal delay-3">
              <p className="label">{copy.contact.availabilityLabel}</p>
              <p className="section-copy">{profile.availability[locale]}</p>
              <ul className="signal-list">
                {profile.focusAreas.map((item) => (
                  <li key={item.en}>{item[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="flagship">
        <SectionHeading
          eyebrow={copy.flagship.eyebrow}
          title={copy.flagship.title}
          description={copy.flagship.description}
        />

        <div className="project-grid">
          {flagshipProjects.map((project) => (
            <ProjectCard key={project.repoName} locale={locale} project={project} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={copy.spotlight.eyebrow}
          title={copy.spotlight.title}
          description={copy.spotlight.description}
        />

        <div className="project-grid">
          {spotlightProjects.map((project) => (
            <ProjectCard
              key={project.repoName}
              locale={locale}
              project={project}
              compact
            />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={copy.archivePreview.eyebrow}
          title={copy.archivePreview.title}
          description={copy.archivePreview.description}
        />

        <div className="archive-preview-grid">
          {categoryCounts.map((item) => (
            <div key={item.category} className="archive-count panel">
              <span className="archive-count__value">{item.count}</span>
              <span className="archive-count__label">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="project-grid" style={{ marginTop: "1.5rem" }}>
          {archiveProjects.map((project) => (
            <ProjectCard
              key={project.repoName}
              locale={locale}
              project={project}
              compact
            />
          ))}
        </div>

        <div className="button-row" style={{ marginTop: "1.5rem" }}>
          <Link className="button-secondary" href={`/${locale}/projects`}>
            {copy.archivePreview.cta}
          </Link>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={copy.background.eyebrow}
          title={copy.background.title}
          description={copy.background.description}
        />

        <div className="background-grid">
          <article className="resume-card panel">
            <p className="label">{copy.background.educationTitle}</p>
            {profile.summary.map((paragraph) => (
              <p key={paragraph.en}>{paragraph[locale]}</p>
            ))}
            <div className="resume-list">
              {education.map((item) => (
                <div key={item.institution}>
                  <strong>{item.institution}</strong>
                  <p>{item.degree[locale]}</p>
                  <p>{item.period} | {item.location}</p>
                </div>
              ))}
            </div>
            <div className="resume-list">
              {experience.map((item) => (
                <div key={item.company}>
                  <strong>{item.title[locale]}</strong>
                  <p>{item.company}</p>
                  <p>{item.period} | {item.location}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="resume-card panel">
            <p className="label">{copy.background.skillsTitle}</p>
            {skillGroups.map((group) => (
              <div key={group.label.en}>
                <p className="meta-label">{group.label[locale]}</p>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <p className="meta-label" style={{ marginTop: "0.5rem" }}>
              {copy.skills.competenciesTitle}
            </p>
            <div className="chip-row">
              {coreCompetencies.map((item) => (
                <span key={item.en} className="chip">
                  {item[locale]}
                </span>
              ))}
            </div>
          </article>

          <article className="resume-card panel">
            <p className="label">{copy.leadership.title}</p>
            <div className="resume-list">
              {leadership.map((item) => (
                <div key={item.organization + item.period}>
                  <strong>{item.title[locale]}</strong>
                  <p>{item.organization}</p>
                  <p>{item.period}</p>
                </div>
              ))}
            </div>
            <div className="resume-list">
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
      </section>

      <section className="section" id="contact">
        <SectionHeading
          eyebrow={copy.contact.eyebrow}
          title={copy.contact.title}
          description={copy.contact.description}
        />

        <div className="resume-grid">
          <div className="resume-card panel">
            <p className="label">{copy.contact.availabilityLabel}</p>
            <p>{profile.availability[locale]}</p>
            <div className="contact-row">
              {contactLinks.map((link) => (
                <Link
                  key={link.href}
                  className={link.accent ? "button" : "button-secondary"}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {pickLocale(link.label, locale)}
                </Link>
              ))}
            </div>
          </div>

          <div className="resume-card panel">
            <p className="label">{copy.background.resumeLabel}</p>
            <p>{profile.headline[locale]}</p>
            <div className="resume-actions">
              <Link className="button-secondary" href={`/${locale}/resume`}>
                {copy.background.resumeCta}
              </Link>
              <Link
                className="text-link"
                href={resumePdfPath}
                target="_blank"
                rel="noreferrer"
              >
                PDF
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
