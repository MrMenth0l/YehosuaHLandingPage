import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectBrowser } from "@/components/project-browser";
import { siteCopy, profile } from "@/content/site";
import { getProjects } from "@/lib/content";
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

  return (
    <div className="shell">
      <section className="section">
        <div className="page-intro">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>

        <div className="button-row" style={{ marginBottom: "1.5rem" }}>
          <Link
            className="button-secondary"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            {copy.githubCta}
          </Link>
        </div>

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
          }}
        />
      </section>
    </div>
  );
}
