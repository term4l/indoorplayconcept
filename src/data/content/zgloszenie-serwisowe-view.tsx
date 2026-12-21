/**
 * Cała treść strony /pl/zgloszenie-serwisowe/ – dotąd wprost w komponentach
 * src/components/pages/zgloszenie-serwisowe/{ServiceView,ServiceForm,AccessMap}.tsx. Wartości 1:1 z komponentów.
 * Źródło dla tłumaczy: indoorplayconcept.com/pl/zgloszenie-serwisowe/.
 * Szablony z {polami} wypełnia fmt()/fmtNodes() z src/lib/fmt.ts. Wartości pól formularza (`value`) i klucze
 * pinezek (parking/wejscie) są wspólne dla wszystkich języków – tłumaczymy tylko etykiety.
 */
import type { ReactNode } from "react";

export type ServiceFormLabels = {
  submit: string;
  success: string;
  contact: {
    heading: string;
    name: { label: string; placeholder: string };
    phone: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
  };
  venue: {
    heading: string;
    venue: { label: string; placeholder: string };
    city: { label: string; placeholder: string };
    postalCode: { label: string; placeholder: string };
    country: { label: string; placeholder: string };
    address: { label: string; placeholder: string };
  };
  map: {
    heading: string;
    help: string;
    hint: ReactNode;
    parking: string;
    entrance: string;
    clearParking: string;
    clearEntrance: string;
    /** „Aktualnie: {mode}” – {mode} to klucz trybu (parking/wejscie), jak w oryginale. */
    current: string;
    parkingStatus: string;
    entranceStatus: string;
    /** aria-label mapy. */
    aria: string;
    zoomIn: string;
    zoomOut: string;
  };
  issue: {
    heading: string;
    issue: { label: string; placeholder: string };
    priority: { label: string; options: { value: string; label: string }[] };
    date: string;
    time: string;
  };
  files: {
    heading: string;
    add: string;
    whatsapp: string;
    mail: string;
    remove: string;
    /** {skipped} = liczba pominiętych plików, {max} = limit plików. */
    skipped: string;
    note: string;
  };
  consent: string;
  call: string;
  aside: { heading: string; checklist: string[]; note: ReactNode };
};

export const zgloszenieSerwisoweView = {
  hero: {
    image: "/images/zgloszenie-serwisowe/hero.webp",
    kicker: "Zgłoszenie Serwisowe",
    title: "Zgłoś serwis Soft Play",
    lead: "Wyślij nam informacje i zdjęcia. Na podstawie materiałów przygotujemy wstępną diagnozę, kosztorys i najbliższy termin.",
  },
  accordion: {
    title: "Dlaczego Indoor Play Concept w serwisie wewnętrznych placów zabaw?",
    body: (
      <>
        <p>
          Jesteśmy zespołem specjalistów od&nbsp;<strong>serwisu placów zabaw wewnętrznych</strong>&nbsp;(Soft Play). Łączymy praktykę
          produkcyjną z doświadczeniem montażowym, dlatego diagnozujemy usterki szybko, naprawiamy trwale i dokumentujemy wszystko
          zgodnie z normami&nbsp;<strong>EN 1176 / EN 1177</strong>. Nasz cel jest prosty:&nbsp;
          <strong>bezpieczeństwo, ciągłość działania i minimalne przestoje</strong>&nbsp;Twojego obiektu.
        </p>
        <h3>Co naprawiamy i konserwujemy</h3>
        <ul>
          <li>
            <strong>Wymiana siatek, poszyć, pianek i lin</strong>&nbsp;– dopasowanie kolorów i gramatury, szycie na wymiar.
          </li>
          <li>
            <strong>Naprawa konstrukcji</strong>&nbsp;– łączenia, kotwy, profile, wygłuszenia, uzupełnienia elementów ochronnych.
          </li>
          <li>
            <strong>Serwis atrakcji</strong>&nbsp;– zjeżdżalnie, przeszkody, mosty, tory przeszkód, strefy maluchów.
          </li>
          <li>
            <strong>Przeglądy okresowe</strong>&nbsp;i&nbsp;<strong>audyt bezpieczeństwa</strong>&nbsp;z raportem i listą zaleceń.
          </li>
          <li>
            <strong>Części zamienne</strong>&nbsp;– szybka dostawa, także dla starszych instalacji (<em>cross-brand service</em>).
          </li>
        </ul>
        <h3>Jak pracujemy</h3>
        <p>
          Oferujemy&nbsp;<strong>serwis gwarancyjny i pogwarancyjny</strong>, tryby pilne oraz działania poza godzinami otwarcia. Dla
          klientów B2B przygotowujemy&nbsp;<strong>SLA</strong>&nbsp;z gwarantowanym czasem reakcji, a po wizycie otrzymujesz
          <strong>&nbsp;raport serwisowy</strong>&nbsp;z dokumentacją zdjęciową oraz wyceną ewentualnych części. Przed przyjazdem prosimy o
          zdjęcia/wideo – to&nbsp;<strong>przyspiesza diagnozę i obniża koszt</strong>.
        </p>
        <h3>Dlaczego to się opłaca</h3>
        <p>
          Regularna konserwacja&nbsp;<strong>zmniejsza ryzyko awarii</strong>, poprawia doświadczenie gości i chroni przychód w szczytach
          frekwencji. Jako producent i wykonawca rozumiemy, jak planować&nbsp;<strong>serwis Soft Play</strong>, by zachować spójność
          kolorów, estetykę i bezpieczeństwo – bez zbędnych przestojów.
        </p>
        <h3>Dla kogo</h3>
        <p>
          Wspieramy&nbsp;<strong>sale zabaw, centra handlowe, hotele, parki rozrywki</strong>&nbsp;i operatorów sieciowych. Niezależnie
          od skali – od szybkiej wymiany poszycia po kompleksowy&nbsp;<strong>przegląd EN 1176/1177</strong>&nbsp;– dostarczamy rozwiązanie,
          które realnie&nbsp;<strong>przywraca sprawność i bezpieczeństwo</strong>.
        </p>
      </>
    ),
  },
  buttons: {
    whatsappHref: "https://wa.me/48663960969",
    /** Literówka „WhastApp” jak w oryginale. */
    whatsapp: "Zapytaj na WhastApp",
    toForm: "Przejdź do formularza",
  },
  formSection: {
    heading: "Formularz zgłoszenia",
    intro: "Wypełnij pola poniżej…",
  },
  contact: {
    heading: "Masz pytania albo wolisz porozmawiać?",
    /** Przycisk do strony „kontakt”. */
    contact: "Kontakt",
    /** Przycisk do strony „sale-zabaw-projekty-3d”. */
    projects: "Przeglądaj nasze projekty 3D",
  },
  /** Linki kontaktowe używane w formularzu (WhatsApp, mail z tematem, telefon). */
  links: {
    whatsapp: "https://wa.me/48663960969",
    mail: "mailto:biuro@indoorplayconcept.com?subject=Materia%C5%82y%20do%20zg%C5%82oszenia",
    phone: "tel:+48663960969",
  },
  form: {
    submit: "Wyślij zgłoszenie",
    success: "Zgłoszenie wysłane. Dziękujemy! Wrócimy z odpowiedzią możliwie szybko.",
    contact: {
      heading: "Dane kontaktowe",
      name: { label: "Imię i nazwisko*", placeholder: "Jan Kowalski" },
      phone: { label: "Telefon*", placeholder: "+48 ..." },
      email: { label: "E-mail*", placeholder: "twoj@mail.pl" },
    },
    venue: {
      heading: "Obiekt i lokalizacja",
      venue: { label: "Nazwa obiektu*", placeholder: "np. FunPark Zielona" },
      city: { label: "Miasto*", placeholder: "City" },
      postalCode: { label: "Kod pocztowy", placeholder: "ZIP / Postcode" },
      country: { label: "Kraj", placeholder: "np. Poland / Germany / USA" },
      address: { label: "Adres (ulica, nr)", placeholder: "Street, number" },
    },
    map: {
      heading: "Dojazd i parking — wskaż na mapie",
      help: "Kliknij na mapę, aby dodać oznaczenia:",
      hint: (
        <>
          Podpowiedź: po dodaniu możesz <strong>przeciągnąć</strong> pinezkę w dokładne miejsce.
        </>
      ),
      parking: "Parking serwisu",
      entrance: "Wejście techniczne",
      clearParking: "Usuń parking",
      clearEntrance: "Usuń wejście",
      current: "Aktualnie: {mode}",
      parkingStatus: "Parking: {value}",
      entranceStatus: "Wejście: {value}",
      aria: "Mapa: kliknij, aby dodać oznaczenie",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
    },
    issue: {
      heading: "Opis problemu",
      issue: { label: "Co się dzieje?*", placeholder: "Krótko opisz usterkę…" },
      priority: {
        label: "Priorytet*",
        options: [
          { value: "standard", label: "Standard (≤120h)" },
          { value: "high", label: "Wysoki" },
          { value: "critical", label: "Krytyczny (bezpieczeństwo)" },
        ],
      },
      date: "Preferowana data",
      time: "Godzina",
    },
    files: {
      heading: "Zdjęcia / wideo (maks. 12 plików)",
      add: "Dodaj pliki",
      whatsapp: "Wyślij przez WhatsApp",
      mail: "Doślij mailem",
      remove: "usuń",
      skipped: "Pominięto {skipped} plik(i): łącznie maks. 4 MB i {max} plików. Większe materiały prześlij mailem lub przez WhatsApp.",
      note: "Najlepiej dodać: zdjęcie z dystansu (kontekst), zbliżenie usterki i krótki film (jeśli dotyczy). Łącznie do 4 MB.",
    },
    consent: "Wyrażam zgodę na kontakt w celu obsługi zgłoszenia serwisowego oraz przetwarzanie danych zgodnie z polityką prywatności.",
    call: "Zadzwoń",
    aside: {
      heading: "Co przyspiesza obsługę?",
      checklist: [
        "Zdjęcia/wideo z opisem lokalizacji usterki",
        "Nazwy modułów, poziom, najbliższe punkty charakterystyczne",
        "Wzmianka o ostatnim przeglądzie lub wcześniejszych naprawach",
        "Preferowane okna czasowe (noc, wczesny ranek, po zamknięciu)",
        "Informacja o dostępie technicznym (wjazd, winda, itp.)",
      ],
      note: (
        <>
          Zgłoszenie przez <strong>WhatsApp</strong> jest darmowe i zwykle najszybsze…
        </>
      ),
    },
  } satisfies ServiceFormLabels,
};
