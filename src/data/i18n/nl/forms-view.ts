/**
 * Teksty wspólne formularzy (nl): tematy maili, komunikaty stanu, zgoda i komunikaty błędów API.
 * Większość to PROPOZYCJE tłumaczeń (oryginał nl nie ma tych tekstów) – patrz uwagi/braki/nl-widoki.md.
 * Struktura 1:1 z src/data/content/forms-view.ts.
 */
import type { FormsViewContent } from "@/data/content/forms-view";

export const formsView: FormsViewContent = {
  // Tematy maili do zespołu IPC po polsku z kodem języka formularza (decyzja 21.12.2026).
  subjects: {
    "zgloszenie-serwisowe": "Zgłoszenie serwisowe (NL)",
    dostawcy: "Zgłoszenie dostawcy / partnera (NL)",
    media: "Zapytanie od mediów (NL)",
    "projekty-3d": "Zapytanie o projekt 3D (NL)",
    "kalkulator-roi": "Wynik kalkulatora ROI (NL)",
    kariera: "Aplikacja – kariera (NL)",
  },
  sending: "Verzenden…",
  defaultSuccess: "Bedankt! Het bericht is verzonden.",
  sendFailed: "Het formulier kon niet worden verzonden.",
  honeypotLabel: "Website",
  selectPlaceholder: "Kies…",
  consent: {
    text: "Ik ga akkoord met de verwerking van mijn persoonsgegevens voor de afhandeling van de aanvraag overeenkomstig het",
    linkLabel: "Privacybeleid",
    suffix: ". *",
  },
  errors: {
    unknown_form: "Onbekend formulier.",
    bad_origin: "Niet-toegestane herkomst van het verzoek.",
    rate_limited: "Te veel aanvragen. Probeer het over enkele minuten opnieuw of bel ons.",
    bad_request: "Ongeldige formuliergegevens.",
    missing_fields: "Vul de verplichte velden in.",
    invalid_email: "Voer een geldig e-mailadres in.",
    too_many_fields: "Te veel velden.",
    field_too_long: "De inhoud van het veld is te lang.",
    too_many_files: "Maximaal {max} bijlagen.",
    bad_file_type: "Alleen foto’s en video’s zijn toegestaan.",
    files_too_large: "De bijlagen zijn te groot (in totaal max. 4 MB). Stuur grotere bestanden per e-mail of via WhatsApp.",
    invalid_roi: "Ongeldige gegevens van de calculator.",
    delivery_failed: "Verzenden is niet gelukt. Probeer het opnieuw of bel ons.",
  },
};
