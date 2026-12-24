import nodemailer from "nodemailer";
import { getSite } from "@/data/i18n";
import { kalkulatorRoiView } from "@/data/content/kalkulator-roi-view";
import type { FormId } from "@/lib/forms";
import type { Lang } from "@/lib/locale";
import type { formatRoiResults } from "@/components/pages/kalkulator-roi/calc";

/*
 * Wysyłka zgłoszeń z formularzy mailem. Zmienne środowiskowe:
 * - FORMS_TO – odbiorca zgłoszeń (kilku po przecinku); włącza wysyłkę mailem,
 * - FORMS_FROM – adres nadawcy; jego domena musi pozwalać na wysyłkę z tego serwera (SPF/DKIM), inaczej mail trafi do spamu,
 * - SMTP_HOST, SMTP_USER, SMTP_PASS – opcjonalna skrzynka do wysyłki (SMTP_PORT domyślnie 465 = SSL, inny = STARTTLS;
 *   FORMS_FROM domyślnie SMTP_USER). Bez SMTP_HOST mail wychodzi programem sendmail serwera, bez skrzynki i hasła.
 */

export type SubmissionFile = { field: string; name: string; size: number; type: string; contentBase64: string };

export type Submission = {
  form: FormId;
  /** Język strony, z której wysłano zgłoszenie. */
  lang: Lang;
  subject: string;
  fields: Record<string, string>;
  files: SubmissionFile[];
  receivedAt: string;
};

export const mailConfigured = () => Boolean(process.env.FORMS_TO);

/** Etykiety pól w mailu do biura (nieznane pole = jego nazwa). */
const FIELD_LABELS: Record<string, string> = {
  name: "Imię i nazwisko / firma",
  email: "E-mail",
  phone: "Telefon",
  venue: "Nazwa obiektu",
  city: "Miasto",
  postalCode: "Kod pocztowy",
  country: "Kraj",
  address: "Adres",
  issue: "Opis usterki",
  priority: "Priorytet",
  message: "Wiadomość",
  www: "Strona www",
  region: "Region dostaw",
  categories: "Kategorie produktów",
  moq: "MOQ / wycena",
  certificates: "Certyfikaty",
  portfolio: "Portfolio",
  capabilities: "Możliwości",
  outlet: "Redakcja",
  project_title: "Projekt",
  project_titles: "Projekty",
  project_dims: "Wymiary",
  investment_city: "Miasto inwestycji",
  page_url: "Strona",
  consent: "Zgoda",
};

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

const fieldLines = (fields: Record<string, string>) =>
  Object.entries(fields)
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${FIELD_LABELS[k] ?? k}: ${v.includes("\n") ? `\n${v}` : v}`);

/** Wynik kalkulatora ROI z etykietami takimi jak na stronie w danym języku. */
function roiLines(fields: Record<string, string>, lang: Lang) {
  const out = JSON.parse(fields.results_text) as ReturnType<typeof formatRoiResults>;
  const labels = (getSite(lang).kalkulatorRoiView ?? kalkulatorRoiView).calculator.results;
  return [
    `${labels.visitors}: ${out.monthlyVisitors}`,
    `${labels.revenue}: ${out.monthlyRevenue}`,
    labels.birthdays.replace("{value}", out.monthlyBirthdayRevenue),
    `${labels.costs}: ${out.totalMonthlyCost}`,
    `${labels.profit}: ${out.monthlyProfit}`,
    `${labels.payback}: ${out.payback}`,
  ];
}

function createTransport() {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass } = process.env;
  if (!host) return nodemailer.createTransport({ sendmail: true, newline: "unix", path: "/usr/sbin/sendmail" });
  if (!user || !pass) throw new Error("brak SMTP_USER lub SMTP_PASS");
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    // Poza 465 wymagamy STARTTLS, żeby hasło nigdy nie poszło otwartym tekstem.
    requireTLS: port !== 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

export async function sendSubmission(s: Submission) {
  const to = process.env.FORMS_TO;
  const address = process.env.FORMS_FROM || process.env.SMTP_USER;
  if (!to || !address) throw new Error("brak FORMS_TO lub FORMS_FROM");
  const from = { name: "Indoor Play Concept", address };
  const transport = createTransport();

  const isRoi = s.form === "kalkulator-roi";
  const email = s.fields.email;
  const who = oneLine(s.fields.name || email || "").slice(0, 100);
  const received = new Date(s.receivedAt).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw" });

  let body: string[];
  if (isRoi) {
    const { inputs, results: _results, results_text: _text, ...rest } = s.fields;
    const { investment_city: _city, ...numbers } = JSON.parse(inputs) as Record<string, string>;
    const labels = kalkulatorRoiView.calculator.fields as Record<string, { label: string }>;
    body = [
      ...fieldLines(rest),
      "",
      "WYNIK",
      ...roiLines(s.fields, "pl"),
      "",
      "ZAŁOŻENIA",
      ...Object.entries(numbers).map(([k, v]) => `${labels[k]?.label ?? k}: ${v || "0"}`),
    ];
  } else {
    body = fieldLines(s.fields);
  }

  // Najpierw biuro: nawet gdy kopia do klienta się nie uda, zgłoszenie nie ginie.
  await transport.sendMail({
    from,
    to,
    replyTo: email || undefined,
    subject: oneLine(`${s.subject}${who ? ` – ${who}` : ""}`),
    text: [`Zgłoszenie ze strony indoorplayconcept.com (${s.form}, język: ${s.lang})`, `Data: ${received}`, "", ...body].join("\n"),
    attachments: s.files.map((f) => ({ filename: f.name, contentType: f.type, content: Buffer.from(f.contentBase64, "base64") })),
  });

  // Kalkulator obiecuje na stronie wynik na podany adres. Treść liczy serwer – użytkownik nie wpisze w nią własnego tekstu.
  if (isRoi) {
    await transport.sendMail({
      from,
      to: { name: "", address: email },
      replyTo: to,
      // Tematy z formsView są po polsku (dla biura), a ten mail czyta klient w swoim języku.
      subject: "ROI – Indoor Play Concept",
      text: [...roiLines(s.fields, s.lang), "", "Indoor Play Concept", "https://indoorplayconcept.com/"].join("\n"),
    });
  }
}
