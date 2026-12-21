import type { FormsViewContent } from "@/data/content/forms-view";
import { fmt } from "@/lib/fmt";
import type { FormErrorCode } from "@/lib/forms";

/** Teksty wspólne formularzy w języku strony (getSite(lang).formsView). */
export type FormTexts = Pick<FormsViewContent, "sending" | "defaultSuccess" | "sendFailed" | "honeypotLabel" | "errors">;

/** Odpowiedź błędu /api/forms: polski tekst, stały kod i parametry szablonu (np. limit załączników). */
export type ApiError = { error?: string; code?: FormErrorCode; params?: Record<string, string | number> };

/** Komunikat błędu API w języku strony: po kodzie (`code`), a gdy go nie ma – tekst serwera lub komunikat ogólny. */
export function errorMessage(data: ApiError, texts: Pick<FormTexts, "errors" | "sendFailed">): string {
  const template = data.code ? texts.errors[data.code] : undefined;
  return template ? fmt(template, data.params ?? {}) : (data.error ?? texts.sendFailed);
}
