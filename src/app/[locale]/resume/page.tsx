import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  communityService,
  contactLinks,
  coreCompetencies,
  education,
  experience,
  leadership,
  profile,
  siteCopy,
  skillGroups,
} from "@/content/site";
import { isLocale, pickLocale } from "@/lib/i18n";

const resumePdfPath = "/assets/resume/Resume_Yehosua_Hercules.pdf";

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
    title: locale === "en" ? "Resume" : "CV",
    description: siteCopy[locale].resumePage.description,
  };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = siteCopy[locale].resumePage;

  return (
    <div className="shell">
      <section className="section">
        <div className="resume-intro">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>

        <div className="resume-grid">
          <div className="resume-panel panel">
            <p className="label">{profile.name}</p>
            <p className="section-copy">{profile.headline[locale]}</p>
            <p className="section-copy">{profile.location}</p>
            <div className="resume-actions">
              <Link className="button" href={resumePdfPath} target="_blank" rel="noreferrer">
                {copy.downloadLabel}
              </Link>
              <Link className="button-secondary" href={resumePdfPath} target="_blank" rel="noreferrer">
                {copy.openLabel}
              </Link>
            </div>
            <div className="contact-row">
              {contactLinks.map((link) => (
                <Link key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">
                  {pickLocale(link.label, locale)}
                </Link>
              ))}
            </div>
          </div>

          <div className="resume-panel panel">
            <p className="label">{copy.previewLabel}</p>
            <div className="resume-preview">
              <iframe src={resumePdfPath} title="Resume PDF preview" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="resume-grid">
          <article className="resume-section panel">
            <p className="label">{locale === "en" ? "Education" : "Educacion"}</p>
            <ul>
              {education.map((item) => (
                <li key={item.institution}>
                  <strong>{item.institution}</strong>
                  <br />
                  {item.degree[locale]}
                  <br />
                  {item.period} | {item.location}
                </li>
              ))}
            </ul>
          </article>

          <article className="resume-section panel">
            <p className="label">{locale === "en" ? "Skills" : "Habilidades"}</p>
            <ul>
              {skillGroups.map((group) => (
                <li key={group.label.en}>
                  <strong>{group.label[locale]}:</strong> {group.items.join(", ")}
                </li>
              ))}
              <li>
                <strong>{locale === "en" ? "Core competencies" : "Competencias clave"}:</strong>{" "}
                {coreCompetencies.map((item) => item[locale]).join(", ")}
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="resume-grid">
          <article className="resume-section panel">
            <p className="label">{locale === "en" ? "Experience" : "Experiencia"}</p>
            <ul>
              {experience.map((item) => (
                <li key={item.company}>
                  <strong>{item.title[locale]}</strong>
                  <br />
                  {item.company} | {item.period}
                  <br />
                  {item.location}
                  <br />
                  {item.bullets.map((bullet) => bullet[locale]).join(" ")}
                </li>
              ))}
            </ul>
          </article>

          <article className="resume-section panel">
            <p className="label">{locale === "en" ? "Leadership and service" : "Liderazgo y servicio"}</p>
            <ul>
              {[...leadership, ...communityService].map((item) => (
                <li key={item.organization + item.period}>
                  <strong>{item.title[locale]}</strong>
                  <br />
                  {item.organization}
                  <br />
                  {item.location ? `${item.location} | ` : ""}
                  {item.period}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}
