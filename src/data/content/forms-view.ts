/**
 * Teksty wspólne formularzy (src/components/forms/Form.tsx, /api/forms/[form]): tematy maili, komunikaty stanu,
 * standardowa zgoda RODO i komunikaty błędów serwera (po kodzie z src/lib/forms.ts).
 * Wartości 1:1 z komponentów i z src/lib/forms.ts sprzed wydzielenia wersji językowych.
 * Źródło dla tłumaczy: formularze na /pl/dostawcy/, /pl/media/, /pl/zgloszenie-serwisowe/,
 * /pl/sale-zabaw-projekty-3d/ (zapytanie o projekt) i /pl/kalkulator-roi/ (wysyłka wyniku).
 * Szablony z {polami} wypełnia fmt() z src/lib/fmt.ts.
 */
import type { FormErrorCode, FormId } from "@/lib/forms";

export type FormsViewContent = {
  /** Temat maila/zgłoszenia per formularz (pole `subject` wysyłane do webhooka). */
  subjects: Record<FormId, string>;
  /** Napis na przycisku w trakcie wysyłki. */
  sending: string;
  /** Komunikat sukcesu, gdy formularz nie ma własnego. */
  defaultSuccess: string;
  /** Gdy serwer nie odpowiedział albo odpowiedział nieznanym kodem. */
  sendFailed: string;
  /** Etykieta ukrytego pola-pułapki na boty (niewidoczna dla ludzi). */
  honeypotLabel: string;
  /** Pierwsza, nieaktywna opcja pola wyboru. */
  selectPlaceholder: string;
  /** Standardowa zgoda RODO: tekst, etykieta linku do polityki prywatności, zakończenie (np. „. *”). */
  consent: { text: string; linkLabel: string; suffix: string };
  /** Komunikaty błędów API po kodzie; {max} = limit załączników. */
  errors: Record<FormErrorCode, string>;
};

export const formsView: FormsViewContent = {
  subjects: {
    "zgloszenie-serwisowe": "Zgłoszenie serwisowe",
    dostawcy: "Zgłoszenie dostawcy / partnera",
    media: "Zapytanie od mediów",
    "projekty-3d": "Zapytanie o projekt 3D",
    "kalkulator-roi": "Wynik kalkulatora ROI",
    kariera: "Aplikacja – kariera",
  },
  sending: "Wysyłanie…",
  defaultSuccess: "Dziękujemy! Wiadomość została wysłana.",
  sendFailed: "Nie udało się wysłać formularza.",
  honeypotLabel: "Strona www",
  selectPlaceholder: "Wybierz…",
  consent: {
    text: "Wyrażam zgodę na przetwarzanie moich danych osobowych w celu obsługi zapytania zgodnie z",
    linkLabel: "Polityką prywatności",
    suffix: ". *",
  },
  errors: {
    unknown_form: "Nieznany formularz.",
    bad_origin: "Niedozwolone źródło żądania.",
    rate_limited: "Zbyt wiele zgłoszeń. Spróbuj ponownie za kilka minut lub zadzwoń do nas.",
    bad_request: "Nieprawidłowe dane formularza.",
    missing_fields: "Uzupełnij wymagane pola.",
    invalid_email: "Podaj poprawny adres e-mail.",
    too_many_fields: "Zbyt wiele pól.",
    field_too_long: "Zbyt długa treść pola.",
    too_many_files: "Maksymalnie {max} załączników.",
    bad_file_type: "Dozwolone są tylko zdjęcia i filmy.",
    files_too_large: "Załączniki są za duże (łącznie maks. 4 MB). Większe pliki prześlij mailem lub przez WhatsApp.",
    invalid_roi: "Nieprawidłowe dane kalkulatora.",
    delivery_failed: "Nie udało się wysłać. Spróbuj ponownie lub zadzwoń do nas.",
  },
};
