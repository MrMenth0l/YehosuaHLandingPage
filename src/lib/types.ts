import type { ReactNode } from "react";

export type Locale = "en" | "es";
export type Theme = "system" | "light" | "dark";

export type LocalizedString = Record<Locale, string>;

export type ProjectCategory =
  | "web-systems-product"
  | "mobile-native"
  | "data-ml"
  | "computer-vision-experiments"
  | "java-cs-foundations"
  | "games-tools-misc";

export type ProjectTier = "flagship" | "spotlight" | "archive";
export type ProjectVisibility = "visible" | "hidden";

export interface ContactLink {
  href: string;
  label: LocalizedString;
  accent?: boolean;
}

export interface Profile {
  name: string;
  headline: LocalizedString;
  location: string;
  email: string;
  phone: string;
  github: string;
  availability: LocalizedString;
  summary: LocalizedString[];
  focusAreas: LocalizedString[];
}

export interface EducationItem {
  institution: string;
  degree: LocalizedString;
  period: string;
  location: string;
}

export interface ExperienceItem {
  company: string;
  title: LocalizedString;
  period: string;
  location: string;
  context?: LocalizedString;
  bullets: LocalizedString[];
}

export interface SkillGroup {
  label: LocalizedString;
  items: string[];
}

export interface AchievementItem {
  title: LocalizedString;
  organization: string;
  period: string;
  detail?: LocalizedString;
  location?: string;
}

export interface ProjectLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface GitHubRepoSnapshot {
  name: string;
  url: string;
  description: string | null;
  primaryLanguage: string | null;
  updatedAt: string;
  stars: number;
}

export interface ProjectOverlay {
  repoName: string;
  slug?: string;
  category: ProjectCategory;
  tier: ProjectTier;
  visibility?: ProjectVisibility;
  order?: number;
  role: LocalizedString;
  tagline: LocalizedString;
  summary: LocalizedString;
  stack?: string[];
}

export interface MergedProject {
  repoName: string;
  title: string;
  slug: string;
  locale: Locale;
  category: ProjectCategory;
  tier: ProjectTier;
  role: string;
  tagline: string;
  summary: string;
  stack: string[];
  url: string;
  description: string | null;
  primaryLanguage: string | null;
  updatedAt: string;
  stars: number;
  hasCaseStudy: boolean;
  links: ProjectLink[];
}

export interface CaseStudy extends MergedProject {
  problem: string[];
  approach: string[];
  outcomes: string[];
  body: ReactNode;
}
