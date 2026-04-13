"use client";

import { startTransition, useDeferredValue, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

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
    allCategoriesLabel: string;
    fullViewHint: string;
    tierDescriptions: Record<ProjectTier, string>;
  };
}

export function ProjectBrowser({
  locale,
  projects,
  copy,
}: ProjectBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(searchQuery);

  const tierParam = searchParams.get("tier");
  const categoryParam = searchParams.get("category");
  const tier: TierFilter =
    tierParam === "flagship" || tierParam === "spotlight" || tierParam === "archive"
      ? tierParam
      : "all";
  const category: CategoryFilter = projectCategoryOrder.includes(
    categoryParam as ProjectCategory,
  )
    ? (categoryParam as ProjectCategory)
    : "all";
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  useEffect(() => {
    setQuery(searchQuery);
  }, [searchQuery]);

  const updateSearchParams = (updates: {
    q?: string | null;
    tier?: TierFilter;
    category?: CategoryFilter;
  }) => {
    const nextParams = new URLSearchParams(searchParams.toString());

    if ("q" in updates) {
      const nextQuery = updates.q?.trim();

      if (nextQuery) {
        nextParams.set("q", nextQuery);
      } else {
        nextParams.delete("q");
      }
    }

    if ("tier" in updates) {
      if (updates.tier && updates.tier !== "all") {
        nextParams.set("tier", updates.tier);
      } else {
        nextParams.delete("tier");
      }
    }

    if ("category" in updates) {
      if (updates.category && updates.category !== "all") {
        nextParams.set("category", updates.category);
      } else {
        nextParams.delete("category");
      }
    }

    const nextQueryString = nextParams.toString();
    const nextHref = nextQueryString ? `${pathname}?${nextQueryString}` : pathname;

    startTransition(() => {
      router.replace(nextHref, { scroll: false });
    });
  };

  const visibleProjects = projects.filter((project) => {
    const matchesTier = tier === "all" ? true : project.tier === tier;
    const matchesCategory = category === "all" ? true : project.category === category;
    const haystack = [
      project.title,
      project.tagline,
      project.summary,
      project.primaryLanguage ?? "",
      project.role,
      ...project.stack,
    ]
      .join(" ")
      .toLowerCase();

    return matchesTier && matchesCategory && (
      deferredQuery.length === 0 ? true : haystack.includes(deferredQuery)
    );
  });

  const activeFilters = [
    tier !== "all" ? projectTierLabels[locale][tier] : null,
    category !== "all" ? projectCategoryLabels[category][locale] : null,
    deferredQuery ? `"${query.trim()}"` : null,
  ].filter(Boolean);

  const groupedProjects =
    tier === "all"
      ? (["flagship", "spotlight", "archive"] as ProjectTier[]).map((groupTier) => ({
          tier: groupTier,
          label: projectTierLabels[locale][groupTier],
          description: copy.tierDescriptions[groupTier],
          projects: visibleProjects.filter((project) => project.tier === groupTier),
        }))
      : [
          {
            tier,
            label: projectTierLabels[locale][tier],
            description: copy.tierDescriptions[tier],
            projects: visibleProjects,
          },
        ];

  return (
    <div className="project-browser">
      <div className="browser-toolbar">
        <div className="browser-toolbar__top">
          <label className="browser-search">
            <span className="label">{copy.searchLabel}</span>
            <input
              type="search"
              value={query}
              name="q"
              autoComplete="off"
              onChange={(event) => {
                const nextQuery = event.target.value;

                setQuery(nextQuery);
                updateSearchParams({ q: nextQuery });
              }}
              placeholder={copy.searchPlaceholder}
            />
          </label>

          <div className="browser-toolbar__controls">
            <div className="browser-group">
              <span className="label">{copy.tierLabel}</span>
              <div className="segmented-control" role="group" aria-label={copy.tierLabel}>
                {(["all", "flagship", "spotlight", "archive"] as TierFilter[]).map((option) => (
                  <button
                    key={option}
                    className={`segmented-control__button${tier === option ? " is-active" : ""}`}
                    type="button"
                    onClick={() => updateSearchParams({ tier: option })}
                    aria-pressed={tier === option}
                  >
                    {projectTierLabels[locale][option]}
                  </button>
                ))}
              </div>
            </div>

            <div className="browser-group">
              <span className="label">{copy.categoryLabel}</span>
              <div className="filter-row" role="group" aria-label={copy.categoryLabel}>
                <button
                  className={`filter-chip${category === "all" ? " is-active" : ""}`}
                  type="button"
                  onClick={() => updateSearchParams({ category: "all" })}
                  aria-pressed={category === "all"}
                >
                  {copy.allCategoriesLabel}
                </button>
                {projectCategoryOrder.map((option) => (
                  <button
                    key={option}
                    className={`filter-chip${category === option ? " is-active" : ""}`}
                    type="button"
                    onClick={() => updateSearchParams({ category: option })}
                    aria-pressed={category === option}
                  >
                    {projectCategoryLabels[option][locale]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="browser-toolbar__footer">
          <p className="browser-count" aria-live="polite">
            <strong>{visibleProjects.length}</strong> {copy.resultLabel}
          </p>

          <div className="browser-active-filters">
            {activeFilters.length ? (
              activeFilters.map((item) => (
                <span key={item} className="pill pill--muted">
                  {item}
                </span>
              ))
            ) : (
              <span className="browser-active-filters__hint">
                {copy.fullViewHint}
              </span>
            )}
          </div>
        </div>
      </div>

      {visibleProjects.length ? (
        <div className="browser-results">
          {groupedProjects
            .filter((group) => group.projects.length > 0)
            .map((group) => (
              <section key={group.tier} className="browser-results__group">
                <div className="browser-results__intro">
                  <div>
                    <p className="eyebrow">{group.label}</p>
                    <h2>{group.label}</h2>
                  </div>
                  <p>{group.description}</p>
                </div>

                <div className="project-grid project-grid--browser">
                  {group.projects.map((project) => (
                    <ProjectCard
                      key={project.repoName}
                      locale={locale}
                      project={project}
                      variant="condensed"
                    />
                  ))}
                </div>
              </section>
            ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyDescription}</p>
        </div>
      )}
    </div>
  );
}
