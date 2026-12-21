/**
 * Cała treść strony /pl/dostawcy/ – dotąd wprost w komponencie src/components/pages/dostawcy/DostawcyView.tsx
 * (strona nie miała osobnego modułu danych). Wartości 1:1 z komponentu.
 * Źródło dla tłumaczy: indoorplayconcept.com/pl/dostawcy/.
 */
export type DostawcyCard = { title: string; text: string };

/** Pole tekstowe formularza (etykieta = placeholder, jak w oryginale). Nazwy pól (`name`) są wspólne dla wszystkich języków. */
export type DostawcyTextField = { name: string; label: string; type?: string; autoComplete?: string; full?: boolean };

export const dostawcyView = {
  intro: {
    kicker: "Współpraca",
    title: "Zostań naszym dostawcą",
    lead: "Szukamy partnerów produkcyjnych, którzy myślą o jakości, bezpieczeństwie i terminowości tak samo poważnie jak my.",
    image: "/images/dostawcy/hero.webp",
  },
  why: {
    heading: "Dlaczego warto z nami współpracować",
    items: [
      {
        title: "Stały popyt",
        text: "Realizujemy projekty dla inwestorów w Polsce i UE. Szukamy sprawdzonych dostawców elementów do wewnętrznych placów zabaw.",
      },
      {
        title: "Jasne standardy",
        text: "Pracujemy w oparciu o normy i checklisty (m.in. EN 1176), dzięki czemu współpraca jest przewidywalna.",
      },
      {
        title: "Partnerskie podejście",
        text: "Szukamy rozwiązań w całej branży. Jeśli Twój produkt wnosi realną wartość dla inwestora — chętnie go wdrożymy.",
      },
    ] satisfies DostawcyCard[],
  },
  steps: {
    heading: "Jak wygląda współpraca",
    items: [
      {
        title: "1) Zgłoszenie",
        text: "Prześlij informacje o firmie, możliwościach produkcyjnych i certyfikatach. Dodaj zdjęcia/portfolio.",
      },
      {
        title: "2) Weryfikacja",
        text: "Sprawdzamy zgodność z wymaganiami (materiały, tolerancje, wzornictwo, normy, lead time, MOQ).",
      },
      {
        title: "3) Pilotaż",
        text: "Startujemy od małej serii/próbek. Gdy jakość i terminy są OK — włączamy Cię do bazy stałych dostawców.",
      },
    ] satisfies DostawcyCard[],
  },
  invite: {
    heading: "Zaproszenie dla producentów i dostawców",
    title: "Produkujesz rozwiązania, które mogą wnieść wartość?",
    text: "Jeśli uważasz, że Twoje produkty lub komponenty spełniają wysokie standardy jakości i bezpieczeństwa, a do tego pomagają poprawić trwałość, ergonomię lub estetykę naszych realizacji — przedstaw nam swoją ofertę. Interesują nas m.in.:",
    interests: [
      "elementy konstrukcyjne i mocowania,",
      "pianki, tkaniny, siatki,",
      "elementy z tworzyw, gumy, sklejki, stali i aluminium,",
      "oświetlenie, moduły interaktywne, sensoryczne,",
      "powłoki, wykończenia, akcesoria montażowe.",
      "atrakcje którę możemy uznać za wartościowe dla naszych projektów.",
    ],
  },
  form: {
    heading: "Zgłoszenie dostawcy",
    submit: "Wyślij Zapytanie",
    success: "Dziękujemy! Zgłoszenie zostało wysłane – odezwiemy się po weryfikacji.",
    /** Pola tekstowe (w oryginale: etykiety tylko dla czytników, widoczne placeholdery). */
    textFields: [
      { name: "name", label: "Nazwa firmy", autoComplete: "organization" },
      { name: "email", label: "Adres email", type: "email", autoComplete: "email" },
      { name: "phone", label: "Telefon", type: "tel", autoComplete: "tel" },
      // "website" jest zajęte przez honeypot formularza, stąd "www".
      { name: "www", label: "Strona www / katalogonline", autoComplete: "url" },
      { name: "region", label: "Region dostaw (PL/EU/inne)" },
      { name: "categories", label: "Kategorie Produktów (np. pianki, metal, siatki)" },
      { name: "moq", label: "MOQ/modele wyceny (np. szt./mb/m2)" },
      { name: "certificates", label: "Certyfikaty / normy (np. EN 1176, ISO 9001)" },
      { name: "portfolio", label: "Link do portfolio / zdjęć (Drive / WeTransfer)", full: true },
    ] satisfies DostawcyTextField[],
    capabilities: {
      label: "Możliwości produkcyjne (materiały, tolerancje, wymiary, moce przerobowe, lead time)",
      placeholder: "Możliwości produkcyjne (materiały, tolerancje, wymiary, moce przerobowe, lead time)",
    },
    message: {
      label: "Opis proponowanej współpracy",
      placeholder: "Krótko opis proponowaną współpracę: co wnosisz, jakie są przewagi, przykładowe realizacje.",
    },
    consent: "Wyrażam zgodę na kontakt w sprawie zapytania. Dane wykorzystamy wyłącznie do odpowiedzi.",
    note: <>Lub napisz bezpośrednio:&nbsp;hello@indoorplayconcept.com</>,
  },
  faq: {
    heading: "Najczęściej zadawane pytania",
    items: [
      {
        title: "Czego szukamy?",
        text: "Jakości, powtarzalności i terminowości. Preferujemy dostawców, którzy potrafią zaproponować ulepszenia i myślą o całym cyklu życia produktu.",
      },
      {
        title: "Jak oceniamy?",
        text: "Próbki, referencje, zgodność z normami, elastyczność serii, przejrzystość wycen oraz lead time. Zaczynamy od pilotażu.",
      },
      {
        title: "Co dalej?",
        text: "Po weryfikacji dodajemy Cię do bazy stałych dostawców i zapraszamy do zapytań ofertowych przy kolejnych projektach.",
      },
    ] satisfies DostawcyCard[],
  },
};
