"use server";

import { saveInquiry } from "@/lib/inquiry-store";
import type { InquiryFieldName, InquiryFormState } from "@/lib/inquiry-form";
import type { Locale } from "@/lib/types";

function getLocale(value: FormDataEntryValue | null): Locale {
  return value === "es" ? "es" : "en";
}

function getTextValue(formData: FormData, key: string, maxLength: number) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getValidationMessage(locale: Locale, field: InquiryFieldName) {
  const messages = {
    en: {
      name: "Enter your name.",
      email: "Enter a valid email address.",
      projectType: "Choose the conversation type.",
      budget: "Choose a budget range.",
      timeline: "Choose a timeline.",
      message: "Add a short project summary or hiring context.",
    },
    es: {
      name: "Ingresa tu nombre.",
      email: "Ingresa un correo valido.",
      projectType: "Elige el tipo de conversacion.",
      budget: "Elige un rango de presupuesto.",
      timeline: "Elige un tiempo estimado.",
      message: "Agrega un resumen corto del proyecto o contexto de contratacion.",
    },
  } as const;

  return messages[locale][field];
}

function getStatusMessage(locale: Locale, kind: "success" | "unconfigured") {
  const messages = {
    en: {
      success: "Inquiry saved. Yehosua can follow up by email.",
      unconfigured:
        "Lead capture is not configured yet. Add POSTGRES_URL or DATABASE_URL before deploying, or use the direct email link for now.",
    },
    es: {
      success: "Consulta guardada. Yehosua puede responder por correo.",
      unconfigured:
        "La captura de contactos todavia no esta configurada. Agrega POSTGRES_URL o DATABASE_URL antes de desplegar, o usa el enlace de correo por ahora.",
    },
  } as const;

  return messages[locale][kind];
}

export async function submitInquiry(
  _previousState: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const locale = getLocale(formData.get("locale"));
  const honeypot = getTextValue(formData, "website", 200);

  if (honeypot) {
    return {
      status: "success",
      message: getStatusMessage(locale, "success"),
      fieldErrors: {},
      submittedAt: Date.now(),
    };
  }

  const name = getTextValue(formData, "name", 120);
  const email = getTextValue(formData, "email", 160);
  const company = getTextValue(formData, "company", 160);
  const projectType = getTextValue(formData, "projectType", 80);
  const budget = getTextValue(formData, "budget", 80);
  const timeline = getTextValue(formData, "timeline", 80);
  const message = getTextValue(formData, "message", 4000);
  const sourcePath = getTextValue(formData, "sourcePath", 120) || `/${locale}/contact`;

  const fieldErrors: InquiryFormState["fieldErrors"] = {};

  if (!name) {
    fieldErrors.name = getValidationMessage(locale, "name");
  }

  if (!email || !validateEmail(email)) {
    fieldErrors.email = getValidationMessage(locale, "email");
  }

  if (!projectType) {
    fieldErrors.projectType = getValidationMessage(locale, "projectType");
  }

  if (!budget) {
    fieldErrors.budget = getValidationMessage(locale, "budget");
  }

  if (!timeline) {
    fieldErrors.timeline = getValidationMessage(locale, "timeline");
  }

  if (!message) {
    fieldErrors.message = getValidationMessage(locale, "message");
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: locale === "en" ? "Check the highlighted fields." : "Revisa los campos marcados.",
      fieldErrors,
      submittedAt: Date.now(),
    };
  }

  const result = await saveInquiry({
    locale,
    name,
    email,
    company,
    projectType,
    budget,
    timeline,
    message,
    sourcePath,
  });

  if (!result.ok) {
    return {
      status: "error",
      message: getStatusMessage(locale, "unconfigured"),
      fieldErrors: {},
      submittedAt: Date.now(),
    };
  }

  return {
    status: "success",
    message: getStatusMessage(locale, "success"),
    fieldErrors: {},
    submittedAt: Date.now(),
  };
}
