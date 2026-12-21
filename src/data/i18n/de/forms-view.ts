/**
 * Gemeinsame Formulartexte der deutschen Version (Betreffzeilen der E-Mails, Statusmeldungen, Standard-Einwilligung, Fehlermeldungen
 * des Servers). Struktur wie src/data/content/forms-view.ts (PL). Das Original de hat diese Texte nicht im statischen HTML –
 * es sind einfache Übersetzungen (siehe uwagi/braki/de-widoki.md, Abschnitt PROPOZYCJE).
 */
import type { FormsViewContent } from "@/data/content/forms-view";

export const formsView: FormsViewContent = {
  subjects: {
    "zgloszenie-serwisowe": "Serviceanfrage",
    dostawcy: "Anmeldung Lieferant / Partner",
    media: "Presseanfrage",
    "projekty-3d": "Anfrage zu einem 3D-Projekt",
    "kalkulator-roi": "Ergebnis des ROI-Rechners",
    kariera: "Bewerbung – Karriere",
  },
  sending: "Wird gesendet…",
  defaultSuccess: "Vielen Dank! Die Nachricht wurde gesendet.",
  sendFailed: "Das Formular konnte nicht gesendet werden.",
  honeypotLabel: "Website",
  selectPlaceholder: "Auswählen…",
  consent: {
    text: "Ich willige in die Verarbeitung meiner personenbezogenen Daten zur Bearbeitung der Anfrage ein gemäß der",
    linkLabel: "Datenschutzerklärung",
    suffix: ". *",
  },
  errors: {
    unknown_form: "Unbekanntes Formular.",
    bad_origin: "Die Anfrage stammt aus einer nicht zulässigen Quelle.",
    rate_limited: "Zu viele Anfragen. Bitte versuchen Sie es in einigen Minuten erneut oder rufen Sie uns an.",
    bad_request: "Ungültige Formulardaten.",
    missing_fields: "Bitte füllen Sie die Pflichtfelder aus.",
    invalid_email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    too_many_fields: "Zu viele Felder.",
    field_too_long: "Der Inhalt des Feldes ist zu lang.",
    too_many_files: "Maximal {max} Anhänge.",
    bad_file_type: "Es sind nur Fotos und Videos zulässig.",
    files_too_large: "Die Anhänge sind zu groß (insgesamt max. 4 MB). Größere Dateien senden Sie bitte per E-Mail oder WhatsApp.",
    invalid_roi: "Ungültige Daten des Rechners.",
    delivery_failed: "Das Senden ist fehlgeschlagen. Bitte versuchen Sie es erneut oder rufen Sie uns an.",
  },
};
