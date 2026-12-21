/**
 * Rejestr formularzy obsługiwanych przez /api/forms/[form].
 * `required` – pola, bez których zgłoszenie jest odrzucane (oprócz zgody "consent", która jest zawsze wymagana).
 * Tematy maili i komunikaty są treścią zależną od języka: src/data/content/forms-view.ts (PL) i src/data/i18n/<lang>/**.
 */
export const forms = {
  "zgloszenie-serwisowe": {
    required: ["name", "email", "phone", "venue", "city", "issue", "priority"],
  },
  dostawcy: {
    required: ["name", "email", "phone", "www", "region", "categories", "moq", "certificates", "portfolio", "capabilities", "message"],
  },
  media: { required: ["name", "outlet", "email", "phone", "message"] },
  "projekty-3d": { required: ["name", "email", "message"] },
  "kalkulator-roi": { required: ["email"] },
  kariera: { required: ["name", "email"] },
} satisfies Record<string, { required: string[] }>;

export type FormId = keyof typeof forms;

/**
 * Stabilne kody błędów odpowiedzi API (`{ error, code, params? }`). Serwer zwraca polski tekst (`error`),
 * a komponent kliencki pokazuje tekst w języku strony po `code` (src/data/content/forms-view.ts → errors).
 */
export const FORM_ERROR_CODES = [
  "unknown_form",
  "bad_origin",
  "rate_limited",
  "bad_request",
  "missing_fields",
  "invalid_email",
  "too_many_fields",
  "field_too_long",
  "too_many_files",
  "bad_file_type",
  "files_too_large",
  "invalid_roi",
  "delivery_failed",
] as const;
export type FormErrorCode = (typeof FORM_ERROR_CODES)[number];

/** E-mail: ten sam test w przeglądarce (szybka odpowiedź) i na serwerze. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const EMAIL_MAX_LENGTH = 254;

export const isFormId = (id: string): id is FormId => id in forms;
