import { promises as fs } from "node:fs";
import path from "node:path";

import { compileMDX } from "next-mdx-remote/rsc";

import repoSnapshot from "../../content/github/repos.snapshot.json";
import {
  flagshipRepoNames,
  projectCategoryLabels,
  projectCategoryOrder,
  projectOverlays,
} from "@/content/projects";
import { mdxComponents } from "@/components/mdx-components";
import type {
  CaseStudy,
  GitHubRepoSnapshot,
  Locale,
  MergedProject,
  ProjectOverlay,
  ProjectTier,
} from "@/lib/types";

const CASE_STUDIES_ROOT = path.join(process.cwd(), "content", "case-studies");
const repoSnapshots = repoSnapshot as GitHubRepoSnapshot[];

interface RawCaseStudyData {
  repoName?: unknown;
  slug?: unknown;
  problem?: unknown;
  approach?: unknown;
  outcomes?: unknown;
}

interface CaseStudyFrontmatter {
  repoName: string;
  slug: string;
  problem: string[];
  approach: string[];
  outcomes: string[];
}

const overlayByRepo = new Map(
  projectOverlays.map((overlay) => [overlay.repoName, overlay]),
);

function ensureProjectCoverage() {
  const missingOverlay = repoSnapshots.filter(
    (snapshot) => !overlayByRepo.has(snapshot.name),
  );
  const missingSnapshot = projectOverlays.filter(
    (overlay) => !repoSnapshots.find((snapshot) => snapshot.name === overlay.repoName),
  );

  if (missingOverlay.length || missingSnapshot.length) {
    throw new Error(
      `Project catalog mismatch. Missing overlay: ${missingOverlay
        .map((item) => item.name)
        .join(", ")}. Missing snapshot: ${missingSnapshot
        .map((item) => item.repoName)
        .join(", ")}.`,
    );
  }
}

ensureProjectCoverage();

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function normalizeCaseStudyFrontmatter(
  data: RawCaseStudyData,
): CaseStudyFrontmatter {
  return {
    repoName: typeof data.repoName === "string" ? data.repoName : "",
    slug: typeof data.slug === "string" ? data.slug : "",
    problem: toStringArray(data.problem),
    approach: toStringArray(data.approach),
    outcomes: toStringArray(data.outcomes),
  };
}

function slugifyRepoName(repoName: string) {
  return repoName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getTierRank(tier: ProjectTier) {
  switch (tier) {
    case "flagship":
      return 0;
    case "spotlight":
      return 1;
    case "archive":
    default:
      return 2;
  }
}

function sortProjects(left: MergedProject, right: MergedProject) {
  const tierRank = getTierRank(left.tier) - getTierRank(right.tier);

  if (tierRank !== 0) {
    return tierRank;
  }

  const leftOverlay = overlayByRepo.get(left.repoName);
  const rightOverlay = overlayByRepo.get(right.repoName);
  const leftOrder = leftOverlay?.order ?? Number.MAX_SAFE_INTEGER;
  const rightOrder = rightOverlay?.order ?? Number.MAX_SAFE_INTEGER;

  if (leftOrder !== rightOrder) {
    return leftOrder - rightOrder;
  }

  return (
    new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime()
  );
}

function buildProject(
  locale: Locale,
  snapshot: GitHubRepoSnapshot,
  overlay: ProjectOverlay,
): MergedProject {
  const slug = overlay.slug ?? slugifyRepoName(snapshot.name);
  const stack = overlay.stack?.length
    ? overlay.stack
    : snapshot.primaryLanguage
      ? [snapshot.primaryLanguage]
      : [];

  return {
    repoName: snapshot.name,
    title: snapshot.name,
    slug,
    locale,
    category: overlay.category,
    tier: overlay.tier,
    role: overlay.role[locale],
    tagline: overlay.tagline[locale],
    summary: overlay.summary[locale],
    stack,
    url: snapshot.url,
    description: snapshot.description,
    primaryLanguage: snapshot.primaryLanguage,
    updatedAt: snapshot.updatedAt,
    stars: snapshot.stars,
    hasCaseStudy: flagshipRepoNames.includes(
      snapshot.name as (typeof flagshipRepoNames)[number],
    ),
    links: [
      {
        href: snapshot.url,
        label: "GitHub",
        external: true,
      },
    ],
  };
}

function getOverlayForRepo(repoName: string) {
  const overlay = overlayByRepo.get(repoName);

  if (!overlay) {
    throw new Error(`Missing overlay for repository: ${repoName}`);
  }

  return overlay;
}

export function getProjects(locale: Locale): MergedProject[] {
  return repoSnapshots
    .filter((snapshot) => getOverlayForRepo(snapshot.name).visibility !== "hidden")
    .map((snapshot) => buildProject(locale, snapshot, getOverlayForRepo(snapshot.name)))
    .sort(sortProjects);
}

export function getProjectsByTier(locale: Locale, tier: ProjectTier) {
  return getProjects(locale).filter((project) => project.tier === tier);
}

export function getProjectBySlug(locale: Locale, slug: string) {
  return getProjects(locale).find((project) => project.slug === slug) ?? null;
}

export function getProjectCategoryCounts(locale: Locale) {
  const projects = getProjects(locale);

  return projectCategoryOrder.map((category) => ({
    category,
    label: projectCategoryLabels[category][locale],
    count: projects.filter((project) => project.category === category).length,
  }));
}

async function readCaseStudySource(locale: Locale, slug: string) {
  const filePath = path.join(CASE_STUDIES_ROOT, locale, `${slug}.mdx`);
  return fs.readFile(filePath, "utf8");
}

export async function getCaseStudy(
  locale: Locale,
  slug: string,
): Promise<CaseStudy | null> {
  const project = getProjectBySlug(locale, slug);

  if (!project || !project.hasCaseStudy) {
    return null;
  }

  try {
    const source = await readCaseStudySource(locale, slug);
    const { content, frontmatter } = await compileMDX<RawCaseStudyData>({
      source,
      components: mdxComponents,
      options: {
        parseFrontmatter: true,
      },
    });

    const normalized = normalizeCaseStudyFrontmatter(frontmatter);

    if (normalized.repoName !== project.repoName) {
      throw new Error(
        `Case study repo mismatch for ${slug}: ${normalized.repoName} !== ${project.repoName}`,
      );
    }

    return {
      ...project,
      problem: normalized.problem,
      approach: normalized.approach,
      outcomes: normalized.outcomes,
      body: content,
    };
  } catch {
    return null;
  }
}

export function getCaseStudyParams() {
  return projectOverlays
    .filter((overlay) => overlay.tier === "flagship")
    .flatMap((overlay) =>
      (["en", "es"] as Locale[]).map((locale) => ({
        locale,
        slug: overlay.slug ?? slugifyRepoName(overlay.repoName),
      })),
    );
}

export function getRelatedProjects(
  locale: Locale,
  current: MergedProject,
  limit = 3,
) {
  return getProjects(locale)
    .filter((project) => project.repoName !== current.repoName)
    .sort((left, right) => {
      const categoryBias =
        Number(right.category === current.category) -
        Number(left.category === current.category);

      if (categoryBias !== 0) {
        return categoryBias;
      }

      return sortProjects(left, right);
    })
    .slice(0, limit);
}
