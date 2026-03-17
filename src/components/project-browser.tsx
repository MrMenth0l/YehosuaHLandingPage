"use client";

import { useDeferredValue, useState } from "react";

import { ProjectCard } from "@/components/project-card";
import {
  projectCategoryLabels,
  projectCategoryOrder,
  projectTierLabels,
} from "@/content/projects";
import type { Locale, MergedProject, ProjectCategory, ProjectTier } from "@/lib/types";

type TierFilter = ProjectTier | "all";
type CategoryFilter = ProjectCategory | "all";

interface ProjectBrowserProps {
  locale: Locale;
  projects: MergedProject[];
  copy: {
    searchLabel: string;
    searchPlaceholder: string;
    tierLabel: string;
    categoryLabel: string;
    resultLabel: string;
    emptyTitle: string;
    emptyDescription: string;
  };
}

export function ProjectBrowser({
  locale,
  projects,
  copy,
}: ProjectBrowserProps) {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState<TierFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const visibleProjects = projects.filter((project) => {
    const matchesTier = tier === "all" ? true : project.tier === tier;
    const matchesCategory =
      category === "all" ? true : project.category === category;
    const haystack = [
      project.title,
      project.tagline,
      project.summary,
      project.primaryLanguage ?? "",
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery =
      deferredQuery.length === 0 ? true : haystack.includes(deferredQuery);

    return matchesTier && matchesCategory && matchesQuery;
  });

  return (
    <div className="project-browser">
      <div className="browser-toolbar panel">
        <label className="browser-search">
          <span className="label">{copy.searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.searchPlaceholder}
          />
        </label>

        <div className="browser-group">
          <span className="label">{copy.tierLabel}</span>
          <div className="filter-row">
            {(["all", "flagship", "spotlight", "archive"] as TierFilter[]).map((option) => (
              <button
                key={option}
                className={`filter-chip${tier === option ? " filter-chip--active" : ""}`}
                type="button"
                onClick={() => setTier(option)}
              >
                {projectTierLabels[locale][option]}
              </button>
            ))}
          </div>
        </div>

        <div className="browser-group">
          <span className="label">{copy.categoryLabel}</span>
          <div className="filter-row">
            <button
              className={`filter-chip${category === "all" ? " filter-chip--active" : ""}`}
              type="button"
              onClick={() => setCategory("all")}
            >
              {locale === "en" ? "All categories" : "Todas las categorias"}
            </button>
            {projectCategoryOrder.map((option) => (
              <button
                key={option}
                className={`filter-chip${category === option ? " filter-chip--active" : ""}`}
                type="button"
                onClick={() => setCategory(option)}
              >
                {projectCategoryLabels[option][locale]}
              </button>
            ))}
          </div>
        </div>

        <p className="browser-count">
          <strong>{visibleProjects.length}</strong> {copy.resultLabel}
        </p>
      </div>

      {visibleProjects.length ? (
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.repoName}
              locale={locale}
              project={project}
              compact
            />
          ))}
        </div>
      ) : (
        <div className="empty-state panel">
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyDescription}</p>
        </div>
      )}
    </div>
  );
}
