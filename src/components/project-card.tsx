import Link from "next/link";

import { projectCategoryLabels, projectTierLabels } from "@/content/projects";
import type { Locale, MergedProject } from "@/lib/types";

interface ProjectCardProps {
  locale: Locale;
  project: MergedProject;
  compact?: boolean;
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
  compact = false,
}: ProjectCardProps) {
  const categoryLabel = projectCategoryLabels[project.category][locale];
  const tierLabel = projectTierLabels[locale][project.tier];

  return (
    <article className={`project-card panel${compact ? " project-card--compact" : ""}`}>
      <div className="project-card__eyebrow">
        <span className="meta-label">{tierLabel}</span>
        <span className="meta-label">{categoryLabel}</span>
      </div>

      <div className="project-card__header">
        <div>
          <h3>{project.title}</h3>
          <p className="project-card__role">{project.role}</p>
        </div>
        <div className="project-card__meta">
          {project.primaryLanguage ? <span>{project.primaryLanguage}</span> : null}
          <span>{formatProjectDate(locale, project.updatedAt)}</span>
        </div>
      </div>

      <p className="project-card__tagline">{project.tagline}</p>
      <p className="project-card__summary">{project.summary}</p>

      <div className="chip-row">
        {project.stack.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>

      <div className="project-card__actions">
        {project.hasCaseStudy ? (
          <Link className="text-link" href={`/${locale}/projects/${project.slug}`}>
            {locale === "en" ? "Read case study" : "Leer caso"}
          </Link>
        ) : null}

        <Link
          className="text-link"
          href={project.url}
          target="_blank"
          rel="noreferrer"
        >
          {locale === "en" ? "View repo" : "Ver repo"}
        </Link>
      </div>
    </article>
  );
}
