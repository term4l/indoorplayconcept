import { NextResponse } from "next/server";
import { forms, isFormId } from "@/lib/forms";

/*
 * Odbiór formularzy (zgłoszenie serwisowe, dostawcy, media, zapytanie o projekt 3D, e-mail z kalkulatora ROI).
 *
 * Zabezpieczenia (26.11.2026):
 * - tylko żądania z tej samej domeny (nagłówek Origin),
 * - limit zgłoszeń z jednego adresu IP (pamięć instancji – na Vercelu działa w obrębie jednej instancji funkcji),
 * - honeypot „website” i minimalny czas wypełniania (pole „ts”) – boty dostają „ok” bez wysyłki,
 * - wymagane pola per formularz, zgoda zawsze, e-mail, długość pól, typ i rozmiar załączników,
 * - zgłoszenie idzie do FORMS_WEBHOOK_URL jako JSON z załącznikami w base64 i podpisem HMAC (FORMS_WEBHOOK_SECRET),
 * - w logach nie ma treści zgłoszeń.
 */

export const runtime = "nodejs";

const MAX_FIELD_LENGTH = 5000;
/** Vercel przyjmuje ciało żądania do ok. 4,5 MB – stąd łączny limit załączników 4 MB (sprawdzany też w przeglądarce). */
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const MAX_TOTAL_FILES_SIZE = 4 * 1024 * 1024;
const MAX_FILES = 12;
const ALLOWED_FILE_TYPES = /^(image|video)\//;
/** Formularz wypełniony szybciej niż w 3 s traktujemy jak bota. */
const MIN_FILL_TIME_MS = 3000;
/** Limit zgłoszeń: 5 na 10 minut z jednego IP, 60 na minutę łącznie (na instancję). */
const RATE_PER_IP = { limit: 5, windowMs: 10 * 60 * 1000 };
const RATE_GLOBAL = { limit: 60, windowMs: 60 * 1000 };

type Params = { params: Promise<{ form: string }> };

const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/* ---------- Limit zgłoszeń (w pamięci instancji) ---------- */

const hits = new Map<string, number[]>();

function rateLimited(key: string, { limit, windowMs }: { limit: number; windowMs: number }) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_PER_IP.windowMs)) hits.delete(k);
  }
  return false;
}

const clientIp = (request: Request) =>
  (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
  } catch {
    return false;
  }
}

/* ---------- Obsługa ---------- */

export async function POST(request: Request, { params }: Params) {
  const { form } = await params;
  if (!isFormId(form)) return json({ error: "Nieznany formularz." }, 404);
  if (!sameOrigin(request)) return json({ error: "Niedozwolone źródło żądania." }, 403);

  const ip = clientIp(request);
  if (rateLimited("global", RATE_GLOBAL) || rateLimited(`ip:${ip}`, RATE_PER_IP)) {
    return json({ error: "Zbyt wiele zgłoszeń. Spróbuj ponownie za kilka minut lub zadzwoń do nas." }, 429);
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json({ error: "Nieprawidłowe dane formularza." }, 400);
  }

  // Honeypot wypełniony albo formularz wysłany natychmiast po otwarciu = bot. Odpowiadamy sukcesem, żeby nie podpowiadać.
  const startedAt = Number(data.get("ts"));
  if (String(data.get("website") ?? "").trim() || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return json({ ok: true });
  }

  const config = forms[form];
  const missing = [...config.required, "consent"].filter((k) => !String(data.get(k) ?? "").trim());
  if (missing.length) return json({ error: "Uzupełnij wymagane pola." }, 422);

  const email = String(data.get("email") ?? "");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Podaj poprawny adres e-mail." }, 422);

  const fields: Record<string, string> = {};
  const files: SubmissionFile[] = [];
  let totalFiles = 0;
  for (const [key, value] of data.entries()) {
    if (key === "website" || key === "ts") continue;
    if (typeof value === "string") {
      if (value.length > MAX_FIELD_LENGTH) return json({ error: "Zbyt długa treść pola." }, 422);
      fields[key] = fields[key] ? `${fields[key]}, ${value}` : value;
      continue;
    }
    if (value.size === 0) continue;
    if (files.length >= MAX_FILES) return json({ error: `Maksymalnie ${MAX_FILES} załączników.` }, 422);
    if (!ALLOWED_FILE_TYPES.test(value.type)) return json({ error: "Dozwolone są tylko zdjęcia i filmy." }, 415);
    if (value.size > MAX_FILE_SIZE || (totalFiles += value.size) > MAX_TOTAL_FILES_SIZE) {
      return json({ error: "Załączniki są za duże (łącznie maks. 4 MB). Większe pliki prześlij mailem lub przez WhatsApp." }, 413);
    }
    files.push({
      field: key,
      name: value.name.replace(/[^\w.\- ()]/g, "_").slice(0, 120),
      size: value.size,
      type: value.type,
      contentBase64: Buffer.from(await value.arrayBuffer()).toString("base64"),
    });
  }

  try {
    await deliver({ form, subject: config.subject, fields, files, receivedAt: new Date().toISOString() });
  } catch (err) {
    console.error(`[forms:${form}] delivery failed:`, err instanceof Error ? err.message : err);
    return json({ error: "Nie udało się wysłać. Spróbuj ponownie lub zadzwoń do nas." }, 502);
  }

  return json({ ok: true });
}

/* ---------- Dostarczenie ---------- */

type SubmissionFile = { field: string; name: string; size: number; type: string; contentBase64: string };

type Submission = {
  form: string;
  subject: string;
  fields: Record<string, string>;
  files: SubmissionFile[];
  receivedAt: string;
};

/**
 * Zgłoszenie trafia POST-em jako JSON do FORMS_WEBHOOK_URL (np. Make / Zapier / n8n / własne API, które wyśle maila).
 * Załączniki są w `files[].contentBase64`. Jeśli ustawiono FORMS_WEBHOOK_SECRET, żądanie ma nagłówek
 * `X-IPC-Signature: sha256=<HMAC-SHA256 ciała>` – odbiorca może sprawdzić, że zgłoszenie pochodzi z tej strony.
 * Bez FORMS_WEBHOOK_URL zgłoszenie nie ma dokąd trafić – zgłaszamy błąd (bez treści w logach).
 */
async function deliver(submission: Submission) {
  const url = process.env.FORMS_WEBHOOK_URL;
  if (!url) {
    throw new Error(`FORMS_WEBHOOK_URL nie jest ustawiony (formularz ${submission.form}, pola: ${Object.keys(submission.fields).join(",")}, załączników: ${submission.files.length})`);
  }
  const body = JSON.stringify(submission);
  const headers: Record<string, string> = { "Content-Type": "application/json", "X-IPC-Form": submission.form };
  const secret = process.env.FORMS_WEBHOOK_SECRET;
  if (secret) headers["X-IPC-Signature"] = `sha256=${await hmacSha256(secret, body)}`;

  const res = await fetch(url, { method: "POST", headers, body });
  if (!res.ok) throw new Error(`webhook odpowiedział ${res.status}`);
}

async function hmacSha256(secret: string, message: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}
