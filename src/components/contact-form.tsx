"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

import { submitInquiry } from "@/app/actions/submit-inquiry";
import { initialInquiryFormState } from "@/lib/inquiry-form";
import type { Locale } from "@/lib/types";

const formCopy = {
  en: {
    eyebrow: "Inquiry Form",
    title: "Capture the brief before moving into email threads.",
    description:
      "This form is built for hiring teams, collaborators, and founders who already know the work is relevant and want the next step documented clearly.",
    directLabel: "Direct channels",
    nameLabel: "Name",
    namePlaceholder: "Enter your name…",
    emailLabel: "Email",
    emailPlaceholder: "name@company.com…",
    companyLabel: "Company or team",
    companyPlaceholder: "Company, team, or project…",
    projectTypeLabel: "Conversation type",
    projectTypePlaceholder: "Choose one…",
    budgetLabel: "Budget or scope",
    budgetPlaceholder: "Choose one…",
    timelineLabel: "Timeline",
    timelinePlaceholder: "Choose one…",
    messageLabel: "Context",
    messagePlaceholder:
      "Describe the role, project, or problem space in a few sentences…",
    hint:
      "If the database is not configured yet, email remains available as the fallback path.",
    submitLabel: "Save Inquiry",
    submittingLabel: "Saving…",
    options: {
      projectType: [
        "Internship or junior role",
        "Contract or freelance build",
        "Founder / operator conversation",
        "Technical collaboration",
      ],
      budget: [
        "Not budgeted yet",
        "Under $1k",
        "$1k to $5k",
        "$5k+ or long-term role",
      ],
      timeline: [
        "Immediate",
        "This month",
        "This quarter",
        "Exploratory only",
      ],
    },
  },
  es: {
    eyebrow: "Formulario",
    title: "Captura el brief antes de pasar a hilos de correo.",
    description:
      "Este formulario esta hecho para equipos de contratacion, colaboradores y founders que ya saben que el trabajo es relevante y quieren dejar claro el siguiente paso.",
    directLabel: "Canales directos",
    nameLabel: "Nombre",
    namePlaceholder: "Ingresa tu nombre…",
    emailLabel: "Correo",
    emailPlaceholder: "nombre@empresa.com…",
    companyLabel: "Empresa o equipo",
    companyPlaceholder: "Empresa, equipo o proyecto…",
    projectTypeLabel: "Tipo de conversacion",
    projectTypePlaceholder: "Elige uno…",
    budgetLabel: "Presupuesto o alcance",
    budgetPlaceholder: "Elige uno…",
    timelineLabel: "Tiempo estimado",
    timelinePlaceholder: "Elige uno…",
    messageLabel: "Contexto",
    messagePlaceholder:
      "Describe el rol, proyecto o problema en unas cuantas frases…",
    hint:
      "Si la base de datos todavia no esta configurada, el correo sigue disponible como ruta de respaldo.",
    submitLabel: "Guardar Consulta",
    submittingLabel: "Guardando…",
    options: {
      projectType: [
        "Pasantia o rol junior",
        "Proyecto freelance o contrato",
        "Conversacion con founder u operador",
        "Colaboracion tecnica",
      ],
      budget: [
        "Aun sin presupuesto",
        "Menos de $1k",
        "$1k a $5k",
        "$5k+ o rol de largo plazo",
      ],
      timeline: [
        "Inmediato",
        "Este mes",
        "Este trimestre",
        "Solo exploratorio",
      ],
    },
  },
} as const;

interface ContactFormProps {
  locale: Locale;
  email: string;
  phone: string;
}

function SubmitButton({ locale }: Pick<ContactFormProps, "locale">) {
  const { pending } = useFormStatus();
  const copy = formCopy[locale];

  return (
    <button className="button" type="submit" disabled={pending}>
      {pending ? copy.submittingLabel : copy.submitLabel}
    </button>
  );
}

function getErrorId(field: string) {
  return `${field}-error`;
}

export function ContactForm({ locale, email, phone }: ContactFormProps) {
  const copy = formCopy[locale];
  const [state, formAction] = useActionState(submitInquiry, initialInquiryFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status, state.submittedAt]);

  return (
    <article className="contact-form-panel">
      <div className="contact-form-panel__intro">
        <p className="label">{copy.eyebrow}</p>
        <h2>{copy.title}</h2>
        <p>{copy.description}</p>
      </div>

      <div className="contact-direct-list" aria-label={copy.directLabel}>
        <a className="contact-direct-list__item" href={`mailto:${email}`}>
          <span className="label">{locale === "en" ? "Email" : "Correo"}</span>
          <strong>{email}</strong>
        </a>
        <a className="contact-direct-list__item" href={`tel:${phone}`}>
          <span className="label">{locale === "en" ? "Phone" : "Telefono"}</span>
          <strong>{phone}</strong>
        </a>
      </div>

      <form ref={formRef} action={formAction} className="contact-form" noValidate>
        <input name="locale" type="hidden" value={locale} />
        <input name="sourcePath" type="hidden" value={`/${locale}/contact`} />
        <input
          aria-hidden="true"
          autoComplete="off"
          className="contact-form__honeypot"
          name="website"
          tabIndex={-1}
          type="text"
        />

        <div className="contact-form__grid">
          <label className="contact-field">
            <span>{copy.nameLabel}</span>
            <input
              aria-describedby={state.fieldErrors.name ? getErrorId("name") : undefined}
              aria-invalid={Boolean(state.fieldErrors.name)}
              autoComplete="name"
              name="name"
              placeholder={copy.namePlaceholder}
              required
              type="text"
            />
            {state.fieldErrors.name ? (
              <p className="contact-field__error" id={getErrorId("name")}>
                {state.fieldErrors.name}
              </p>
            ) : null}
          </label>

          <label className="contact-field">
            <span>{copy.emailLabel}</span>
            <input
              aria-describedby={state.fieldErrors.email ? getErrorId("email") : undefined}
              aria-invalid={Boolean(state.fieldErrors.email)}
              autoComplete="email"
              inputMode="email"
              name="email"
              placeholder={copy.emailPlaceholder}
              required
              spellCheck={false}
              type="email"
            />
            {state.fieldErrors.email ? (
              <p className="contact-field__error" id={getErrorId("email")}>
                {state.fieldErrors.email}
              </p>
            ) : null}
          </label>

          <label className="contact-field">
            <span>{copy.companyLabel}</span>
            <input
              autoComplete="organization"
              name="company"
              placeholder={copy.companyPlaceholder}
              type="text"
            />
          </label>

          <label className="contact-field">
            <span>{copy.projectTypeLabel}</span>
            <select
              aria-describedby={state.fieldErrors.projectType ? getErrorId("projectType") : undefined}
              aria-invalid={Boolean(state.fieldErrors.projectType)}
              defaultValue=""
              name="projectType"
              required
            >
              <option value="">{copy.projectTypePlaceholder}</option>
              {copy.options.projectType.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {state.fieldErrors.projectType ? (
              <p className="contact-field__error" id={getErrorId("projectType")}>
                {state.fieldErrors.projectType}
              </p>
            ) : null}
          </label>

          <label className="contact-field">
            <span>{copy.budgetLabel}</span>
            <select
              aria-describedby={state.fieldErrors.budget ? getErrorId("budget") : undefined}
              aria-invalid={Boolean(state.fieldErrors.budget)}
              defaultValue=""
              name="budget"
              required
            >
              <option value="">{copy.budgetPlaceholder}</option>
              {copy.options.budget.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {state.fieldErrors.budget ? (
              <p className="contact-field__error" id={getErrorId("budget")}>
                {state.fieldErrors.budget}
              </p>
            ) : null}
          </label>

          <label className="contact-field">
            <span>{copy.timelineLabel}</span>
            <select
              aria-describedby={state.fieldErrors.timeline ? getErrorId("timeline") : undefined}
              aria-invalid={Boolean(state.fieldErrors.timeline)}
              defaultValue=""
              name="timeline"
              required
            >
              <option value="">{copy.timelinePlaceholder}</option>
              {copy.options.timeline.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {state.fieldErrors.timeline ? (
              <p className="contact-field__error" id={getErrorId("timeline")}>
                {state.fieldErrors.timeline}
              </p>
            ) : null}
          </label>

          <label className="contact-field contact-field--full">
            <span>{copy.messageLabel}</span>
            <textarea
              aria-describedby={state.fieldErrors.message ? getErrorId("message") : undefined}
              aria-invalid={Boolean(state.fieldErrors.message)}
              name="message"
              placeholder={copy.messagePlaceholder}
              required
              rows={6}
            />
            {state.fieldErrors.message ? (
              <p className="contact-field__error" id={getErrorId("message")}>
                {state.fieldErrors.message}
              </p>
            ) : null}
          </label>
        </div>

        <div className="contact-form__footer">
          <p className="contact-form__hint">{copy.hint}</p>
          <SubmitButton locale={locale} />
        </div>

        <p
          className={`contact-form__status${
            state.status === "success" ? " is-success" : state.status === "error" ? " is-error" : ""
          }`}
          role="status"
          aria-live="polite"
        >
          {state.message}
        </p>
      </form>
    </article>
  );
}
