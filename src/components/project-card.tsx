import Link from "next/link";

import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { projectCategoryLabels, projectTierLabels } from "@/content/projects";
import { siteCopy } from "@/content/site";
import type { Locale, MergedProject } from "@/lib/types";

type ProjectCardVariant = "featured" | "standard" | "condensed";

interface ProjectCardProps {
  locale: Locale;
  project: MergedProject;
  variant?: ProjectCardVariant;
}

function formatProjectDate(locale: Locale, value: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-GT", {
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function ProjectCard({
  locale,
  project,
  variant = "standard",
}: ProjectCardProps) {
  const copy = siteCopy[locale].projectCard;
  const categoryLabel = projectCategoryLabels[project.category][locale];
  const tierLabel = projectTierLabels[locale][project.tier];

  return (
    <article className={`project-card project-card--${variant}`}>
      <div className="project-card__topline">
        <div className="project-card__labels">
          <span className="pill">{tierLabel}</span>
          <span className="pill pill--muted">{categoryLabel}</span>
        </div>
        <p className="project-card__updated">{formatProjectDate(locale, project.updatedAt)}</p>
      </div>

      <div className="project-card__body">
        <div className="project-card__intro">
          <p className="meta-label">{project.role}</p>
          <h3>{project.title}</h3>
          <p className="project-card__tagline">{project.tagline}</p>
        </div>

        {variant !== "condensed" ? (
          <p className="project-card__summary">{project.summary}</p>
        ) : null}

        <div className="tag-list">
          {project.stack.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="project-card__footer">
        <div className="project-card__language">
          <span>{project.primaryLanguage ?? copy.mixedStackLabel}</span>
        </div>

        <div className="project-card__actions">
          {project.hasCaseStudy ? (
            <Link
              className={`button button--secondary${variant === "condensed" ? " button--small" : ""}`}
              href={`/${locale}/projects/${project.slug}`}
            >
              <span>{copy.caseStudyCta}</span>
              <ArrowRightIcon />
            </Link>
          ) : null}

          <Link className="text-link" href={project.url} target="_blank" rel="noreferrer">
            <span>{copy.projectCta}</span>
            <ArrowUpRightIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}
