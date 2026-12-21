"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { Lang } from "@/lib/locale";
import { Button } from "../ui";
import { errorMessage, type ApiError, type FormTexts } from "./errorMessage";
import styles from "./forms.module.css";

export type { FormTexts } from "./errorMessage";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

type Props = {
  /** Identyfikator formularza – trafia do /api/forms/[formId] (lista w src/lib/forms.ts). */
  formId: string;
  /** Język strony – wysyłany z formularzem, decyduje o temacie maila. */
  lang: Lang;
  texts: FormTexts;
  submitLabel: string;
  successMessage?: string;
  className?: string;
  /** Pola 40 px, odstępy 10 px, przycisk na całą szerokość – jak formularze Elementora (dostawcy, media). */
  compact?: boolean;
  children: ReactNode;
};

export function Form({ formId, lang, texts, submitLabel, successMessage = texts.defaultSuccess, className, compact, children }: Props) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  // Czas otwarcia formularza – serwer odrzuca zgłoszenia wysłane szybciej niż w 3 s (boty).
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    try {
      const body = new FormData(form);
      body.set("lang", lang);
      const res = await fetch(`/api/forms/${formId}/`, { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as ApiError;
      if (!res.ok) throw new Error(errorMessage(data, texts));
      form.reset();
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error && err.message ? err.message : texts.sendFailed });
    }
  }

  return (
    <form className={[styles.form, className].filter(Boolean).join(" ")} data-compact={compact || undefined} onSubmit={onSubmit} noValidate={false}>
      {children}

      <input type="hidden" name="ts" value={startedAt} readOnly />

      {/* Honeypot – ukryte pole, które wypełniają tylko boty. */}
      <div className={styles.hp} aria-hidden="true">
        <label>
          {texts.honeypotLabel}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.footer}>
        <Button type="submit" disabled={status.state === "sending"}>
          {status.state === "sending" ? texts.sending : submitLabel}
        </Button>
        <p className={styles.status} role="status" aria-live="polite" data-state={status.state}>
          {status.state === "sent" && successMessage}
          {status.state === "error" && status.message}
        </p>
      </div>
    </form>
  );
}
