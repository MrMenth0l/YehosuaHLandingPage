import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { projectCategoryLabels } from "@/content/projects";
import { siteCopy } from "@/content/site";
import {
  getCaseStudy,
  getCaseStudyParams,
  getRelatedProjects,
} from "@/lib/content";
import { isLocale } from "@/lib/i18n";

export const dynamicParams = false;

function formatProjectDate(locale: "en" | "es", value: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-GT", {
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export async function generateStaticParams() {
  return getCaseStudyParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const caseStudy = await getCaseStudy(locale, slug);

  if (!caseStudy) {
    return {};
  }

  return {
    title: caseStudy.title,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const caseStudy = await getCaseStudy(locale, slug);

  if (!caseStudy) {
    notFound();
  }

  const copy = siteCopy[locale].caseStudy;
  const moreProjects = getRelatedProjects(locale, caseStudy);

  return (
    <div className="shell">
      <section className="section">
        <Link className="text-link back-link" href={`/${locale}/projects`}>
          <ArrowLeftIcon />
          <span>{copy.backLabel}</span>
        </Link>

        <div className="case-study-header">
          <div className="case-study-hero">
            <p className="eyebrow">{caseStudy.role}</p>
            <h1>{caseStudy.title}</h1>
            <p className="case-study-hero__tagline">{caseStudy.tagline}</p>
            <p>{caseStudy.summary}</p>
          </div>
        </div>

        <div className="case-study-layout">
          <div className="case-study-layout__main">
            <section className="content-block">
              <div className="content-block__heading">
                <p className="label">{copy.summaryTitle}</p>
                <h2>{copy.summaryTitle}</h2>
              </div>
              <p>{caseStudy.summary}</p>
            </section>

            <section className="content-block">
              <div className="content-block__heading">
                <p className="label">{copy.problemTitle}</p>
                <h2>{copy.problemTitle}</h2>
              </div>
              <ul className="content-block__list">
                {caseStudy.problem.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="content-block">
              <div className="content-block__heading">
                <p className="label">{copy.approachTitle}</p>
                <h2>{copy.approachTitle}</h2>
              </div>
              <ul className="content-block__list">
                {caseStudy.approach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="content-block">
              <div className="content-block__heading">
                <p className="label">{copy.outcomesTitle}</p>
                <h2>{copy.outcomesTitle}</h2>
              </div>
              <ul className="content-block__list">
                {caseStudy.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <article className="article-panel">{caseStudy.body}</article>
          </div>

          <aside className="case-study-layout__aside">
            <div className="case-facts">
              <div className="case-facts__group">
                <p className="label">{copy.repoLabel}</p>
                <h3>{caseStudy.repoName}</h3>
                <p className="case-facts__value">
                  <Link className="inline-link" href={caseStudy.url} target="_blank" rel="noreferrer">
                    {caseStudy.url}
                  </Link>
                </p>
              </div>

              <div className="case-facts__group">
                <p className="label">{copy.categoryLabel}</p>
                <p className="case-facts__value">{projectCategoryLabels[caseStudy.category][locale]}</p>
              </div>

              <div className="case-facts__group">
                <p className="label">{copy.languageLabel}</p>
                <p className="case-facts__value">{caseStudy.primaryLanguage ?? copy.notAvailableLabel}</p>
              </div>

              <div className="case-facts__group">
                <p className="label">{copy.updatedLabel}</p>
                <p className="case-facts__value">{formatProjectDate(locale, caseStudy.updatedAt)}</p>
              </div>

              <div className="case-facts__group">
                <p className="label">{copy.stackLabel}</p>
                <div className="tag-list">
                  {caseStudy.stack.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="case-facts__actions">
                <Link className="button" href={caseStudy.url} target="_blank" rel="noreferrer">
                  <span>{copy.githubCta}</span>
                  <ArrowUpRightIcon />
                </Link>
                <Link className="button button--secondary" href={`/${locale}/projects`}>
                  <span>{copy.moreProjectsCta}</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>

            <div className="info-panel">
              <p className="label">{copy.nextStepTitle}</p>
              <p>{siteCopy[locale].contact.description}</p>
              <Link className="button button--secondary" href={`/${locale}/contact`}>
                <span>{copy.contactCta}</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section-heading section-heading--start section-heading--compact">
          <div className="section-heading__copy">
            <p className="eyebrow">{copy.moreLabel}</p>
            <h2>{copy.moreLabel}</h2>
          </div>
        </div>

        <div className="project-grid project-grid--related">
          {moreProjects.map((project) => (
            <ProjectCard
              key={project.repoName}
              locale={locale}
              project={project}
              variant="condensed"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
