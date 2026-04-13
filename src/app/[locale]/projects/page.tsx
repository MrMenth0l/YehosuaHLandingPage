import type { Metadata } from "next";
import { Suspense } from "react";

import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { ProjectBrowser } from "@/components/project-browser";
import { SectionHeading } from "@/components/section-heading";
import { profile, siteCopy } from "@/content/site";
import { getProjects, getProjectsByTier } from "@/lib/content";
import { isLocale } from "@/lib/i18n";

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
    title: locale === "en" ? "Projects" : "Proyectos",
    description: siteCopy[locale].projectsPage.description,
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = siteCopy[locale].projectsPage;
  const projects = getProjects(locale);
  const flagshipProjects = getProjectsByTier(locale, "flagship");
  const spotlightProjects = getProjectsByTier(locale, "spotlight");

  return (
    <div className="shell">
      <section className="section">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          align="split"
          action={(
            <Link
              className="button button--secondary"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>{copy.githubCta}</span>
              <ArrowUpRightIcon />
            </Link>
          )}
        />
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={siteCopy[locale].flagship.eyebrow}
          title={copy.selectedTitle}
          description={copy.selectedDescription}
        />

        <div className="project-grid project-grid--featured">
          {flagshipProjects.map((project, index) => (
            <ProjectCard
              key={project.repoName}
              locale={locale}
              project={project}
              variant={index === 0 ? "featured" : "standard"}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={siteCopy[locale].spotlight.eyebrow}
          title={copy.currentTitle}
          description={copy.currentDescription}
        />

        <div className="project-grid project-grid--featured">
          {spotlightProjects.map((project) => (
            <ProjectCard
              key={project.repoName}
              locale={locale}
              project={project}
              variant="condensed"
            />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow={siteCopy[locale].archivePreview.eyebrow}
          title={copy.archiveTitle}
          description={copy.archiveDescription}
        />

        <Suspense fallback={<div className="browser-toolbar" aria-hidden="true" />}>
          <ProjectBrowser
            locale={locale}
            projects={projects}
            copy={{
              searchLabel: copy.searchLabel,
              searchPlaceholder: copy.searchPlaceholder,
              tierLabel: copy.tierLabel,
              categoryLabel: copy.categoryLabel,
              resultLabel: copy.resultLabel,
              emptyTitle: copy.emptyTitle,
              emptyDescription: copy.emptyDescription,
              allCategoriesLabel: copy.allCategoriesLabel,
              fullViewHint: copy.fullViewHint,
              tierDescriptions: copy.tierDescriptions,
            }}
          />
        </Suspense>
      </section>

      <section className="section">
        <article className="contact-card contact-card--wide">
          <div className="contact-card__copy">
            <p className="label">{siteCopy[locale].contact.eyebrow}</p>
            <h2>{copy.contactTitle}</h2>
            <p>{copy.contactDescription}</p>
          </div>

          <div className="contact-card__actions">
            <Link className="button" href={`/${locale}/contact`}>
              <span>{copy.contactCta}</span>
              <ArrowRightIcon />
            </Link>
            <Link className="button button--secondary" href={`/${locale}/resume`}>
              <span>{siteCopy[locale].hero.tertiaryCta}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
