import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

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
          {copy.backLabel}
        </Link>

        <div className="case-study-hero">
          <p className="eyebrow">{caseStudy.role}</p>
          <h1>{caseStudy.title}</h1>
          <p>{caseStudy.tagline}</p>
          <p>{caseStudy.summary}</p>
        </div>

        <div className="case-study-actions">
          <Link
            className="button-secondary"
            href={caseStudy.url}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </Link>
        </div>

        <div className="case-summary-grid" style={{ marginTop: "1.75rem" }}>
          <section className="case-panel panel">
            <p className="label">{copy.repoLabel}</p>
            <h3>{caseStudy.repoName}</h3>
            <p>
              <Link className="inline-link" href={caseStudy.url} target="_blank" rel="noreferrer">
                {caseStudy.url}
              </Link>
            </p>
          </section>

          <section className="case-panel panel">
            <p className="label">{copy.categoryLabel}</p>
            <h3>{projectCategoryLabels[caseStudy.category][locale]}</h3>
            <p>
              {copy.languageLabel}: {caseStudy.primaryLanguage ?? copy.notAvailableLabel}
            </p>
            <p>
              {copy.updatedLabel}: {formatProjectDate(locale, caseStudy.updatedAt)}
            </p>
          </section>

          <section className="case-panel panel">
            <p className="label">{copy.stackLabel}</p>
            <h3>{copy.stackLabel}</h3>
            <div className="chip-row">
              {caseStudy.stack.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="case-summary-grid" style={{ marginTop: "1rem" }}>
          <section className="case-panel panel">
            <p className="label">{copy.problemTitle}</p>
            <h3>{copy.problemTitle}</h3>
            <ul>
              {caseStudy.problem.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-panel panel">
            <p className="label">{copy.approachTitle}</p>
            <h3>{copy.approachTitle}</h3>
            <ul>
              {caseStudy.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-panel panel">
            <p className="label">{copy.outcomesTitle}</p>
            <h3>{copy.outcomesTitle}</h3>
            <ul>
              {caseStudy.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="article-shell">
          <article className="article-panel panel">{caseStudy.body}</article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">{copy.moreLabel}</p>
          <h2>{copy.moreLabel}</h2>
        </div>

        <div className="project-grid">
          {moreProjects.map((project) => (
            <ProjectCard key={project.repoName} locale={locale} project={project} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
