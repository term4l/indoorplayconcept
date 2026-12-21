/**
 * Teksty wspólne formularzy wersji EN (odpowiednik src/data/content/forms-view.ts): tematy maili, komunikaty stanu,
 * zgoda RODO i komunikaty błędów serwera. Oryginał en nie zawiera tych tekstów (to komunikaty nowej strony) –
 * wszystko to propozycje tłumaczeń (uwagi/braki/en-widoki.md).
 */
import type { FormsViewContent } from "@/data/content/forms-view";

export const formsView: FormsViewContent = {
  // Tematy maili do zespołu IPC po polsku z kodem języka formularza (decyzja 21.12.2026).
  subjects: {
    "zgloszenie-serwisowe": "Zgłoszenie serwisowe (EN)",
    dostawcy: "Zgłoszenie dostawcy / partnera (EN)",
    media: "Zapytanie od mediów (EN)",
    "projekty-3d": "Zapytanie o projekt 3D (EN)",
    "kalkulator-roi": "Wynik kalkulatora ROI (EN)",
    kariera: "Aplikacja – kariera (EN)",
  },
  sending: "Sending…",
  defaultSuccess: "Thank you! Your message has been sent.",
  sendFailed: "The form could not be sent.",
  honeypotLabel: "Website",
  selectPlaceholder: "Select…",
  consent: {
    text: "I consent to the processing of my personal data for the purpose of handling my enquiry in accordance with the",
    linkLabel: "Privacy Policy",
    suffix: ". *",
  },
  errors: {
    unknown_form: "Unknown form.",
    bad_origin: "Request origin not allowed.",
    rate_limited: "Too many submissions. Please try again in a few minutes or call us.",
    bad_request: "Invalid form data.",
    missing_fields: "Please fill in the required fields.",
    invalid_email: "Please enter a valid email address.",
    too_many_fields: "Too many fields.",
    field_too_long: "The field content is too long.",
    too_many_files: "Maximum {max} attachments.",
    bad_file_type: "Only photos and videos are allowed.",
    files_too_large: "The attachments are too large (4 MB in total at most). Please send larger files by email or WhatsApp.",
    invalid_roi: "Invalid calculator data.",
    delivery_failed: "Sending failed. Please try again or call us.",
  },
};
