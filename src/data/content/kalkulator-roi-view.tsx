/**
 * Cała treść strony /pl/kalkulator-roi/ – dotąd wprost w komponentach
 * src/components/pages/kalkulator-roi/{KalkulatorRoiView,RoiCalculator,calc}.tsx. Wartości 1:1 z komponentów.
 * Źródło dla tłumaczy: indoorplayconcept.com/pl/kalkulator-roi/.
 * Klucze pól (RoiField) są wspólne dla wszystkich języków – tłumaczymy etykiety i podpowiedzi.
 * `format.locale` steruje formatowaniem liczb (toLocaleString) w przeglądarce i w mailu z wynikiem.
 */
import type { ReactNode } from "react";
import type { RoiField } from "@/components/pages/kalkulator-roi/calc";

export type RoiFieldLabel = { label: string; placeholder: string };

export type RoiCalculatorLabels = {
  /** Formatowanie wyników: locale liczb, tekst „Niedostępny” i sufiks miesięcy. */
  format: { locale: string; paybackUnavailable: string; monthsSuffix: string };
  /** title pola liczbowego: „Od {min} do {max}”. */
  rangeTitle: string;
  investment: { heading: string; city: RoiFieldLabel; cityHelp: string };
  revenue: { heading: string };
  birthdays: { heading: string; help: ReactNode };
  costs: { heading: string };
  fields: Record<RoiField, RoiFieldLabel>;
  results: {
    visitors: string;
    revenue: string;
    /** „w tym urodziny: {value}”. */
    birthdays: string;
    costs: string;
    profit: string;
    payback: string;
  };
  email: {
    heading: string;
    placeholder: string;
    aria: string;
    send: string;
    consent: { text: string; linkLabel: string; suffix: string };
    invalid: string;
    noConsent: string;
    sending: string;
    sent: string;
    failed: string;
  };
};

export const kalkulatorRoiView = {
  hero: {
    image: "/images/kalkulator-roi/hero.webp",
    kicker: "KALKULATOR ROI",
    title: "Kalkulator zwrotu z inwestycji",
    lead: "Podaj własne założenia. Zobacz szacunkowe przychody, koszty i orientacyjny czas zwrotu inwestycji.",
  },
  intro: {
    heading: "Jaki jest zwrot z inwestycji (ROI) dla wewnętrznego placu zabaw?",
    readMore: { more: "czytaj więcej", less: "zwiń opis" },
    description: (
      <>
        <p>
          Zwrot z inwestycji (ROI, Return on Investment) to jedno z najważniejszych zagadnień dla każdego inwestora planującego otwarcie
          wewnętrznego placu zabaw. W praktyce ROI pokazuje, jak szybko środki przeznaczone na budowę i wyposażenie obiektu zaczynają się
          zwracać dzięki przychodom generowanym przez odwiedzających. W Indoor Play Concept od lat pomagamy przedsiębiorcom i inwestorom
          oceniać potencjał takich inwestycji, projektując strefy zabaw, które łączą funkcjonalność, bezpieczeństwo i rentowność.
        </p>
        <p>
          Kalkulator ROI Indoor Play Concept to proste narzędzie, które pozwala oszacować, jak długo potrwa zwrot z inwestycji w Twój plac
          zabaw. Na podstawie danych takich jak populacja w zasięgu, procent odwiedzających, cena biletu czy koszty stałe, można szybko
          sprawdzić, czy planowana realizacja jest opłacalna i w jakim czasie zacznie przynosić zysk.
        </p>
        <div role="heading" aria-level={2}>
          Co wpływa na ROI
        </div>
        <p>Na wynik ROI wpływa wiele czynników:</p>
        <ul>
          <li>lokalizacja obiektu i liczba potencjalnych odwiedzających,</li>
          <li>cena biletu oraz dodatkowe źródła przychodu (urodziny, gastronomia, automaty),</li>
          <li>koszt najmu, wynagrodzenia pracowników i opłaty eksploatacyjne,</li>
          <li>sezonowość oraz sposób prowadzenia marketingu,</li>
          <li>trwałość i jakość zastosowanych materiałów w konstrukcjach soft play.</li>
        </ul>
        <p>
          Jako producent wewnętrznych placów zabaw, Indoor Play Concept dostarcza nie tylko profesjonalne konstrukcje, ale również wiedzę o
          tym, jak zwiększyć rentowność inwestycji. Dzięki doświadczeniu w projektowaniu, produkcji i montażu placów zabaw możemy doradzić,
          jak zoptymalizować powierzchnię, dobrać odpowiednie atrakcje i zrównoważyć koszty eksploatacji z przychodami.
        </p>
        <div role="heading" aria-level={2}>
          Jak szybko zwraca się inwestycja
        </div>
        <p>
          Dobrze zaplanowana inwestycja w plac zabaw potrafi zwrócić się w ciągu kilku lat, a odpowiednie zaprojektowanie stref
          urodzinowych, kawiarni czy przestrzeni tematycznych może znacząco skrócić ten czas. ROI to nie tylko liczby, to realny obraz tego,
          jak przemyślany projekt przekłada się na stabilny biznes strefy rodzinnej.
        </p>
        <p>
          Statystyki pokazują, że aż 34% firm nie mierzy regularnie swojego ROI, a tylko około 30% marketerów potrafi rzetelnie ocenić zwrot
          z działań. Tymczasem firmy, które monitorują ROI, osiągają wyższą skuteczność i szybciej podejmują trafne decyzje.
        </p>
        <div role="heading" aria-level={2}>
          Dlaczego warto skorzystać z kalkulatora
        </div>
        <p>
          Dlatego właśnie warto poświęcić chwilę na uzupełnienie kalkulatora. Pozwoli Ci on zobaczyć potencjał Twojego parku, uniknąć
          błędnych założeń i podejmować decyzje oparte na faktach. Wasz sukces jest naszym sukcesem, im lepiej znasz liczby, tym pewniej
          budujesz przyszłość.
        </p>
        <p>Zacznij od analizy. Sprawdź, jakie wyniki daje Twój pomysł w naszym kalkulatorze ROI, a następnie porozmawiajmy o koncepcji.</p>
      </>
    ),
  },
  interpret: {
    heading: "Jak interpretować wyniki",
    text: "Kalkulator pokazuje orientacyjny wynik na podstawie Twoich danych. Traktuj go jako punkt wyjścia do rozmowy o budżecie i modelu działania. Wyniki zależą od lokalnego rynku i sposobu organizacji pracy.",
    notes: (
      <>
        <p>
          <strong>Populacja i odwiedzający:</strong> przy nowym obiekcie zwykle 2–5% populacji miesięcznie. Zweryfikuj lokalnie.
        </p>
        <p>
          <strong>Przychód na dziecko:</strong>&nbsp;bilet + wydatki dodatkowe (gastronomia, automaty, urodziny).
        </p>
        <p>
          <strong>Koszty personelu:</strong>&nbsp;zależne od grafiku i metrażu. Uwzględnij przerwy, szkolenia i sezonowość.
        </p>
        <p>
          <strong>Leasing:</strong>&nbsp;najczęściej 5–7 lat; jego koszt wpływa na czas zwrotu inwestycji.
        </p>
      </>
    ),
    tips: {
      heading: "Wskazówki praktyczne",
      items: [
        "Analizuj ruch weekendowy i codzienny – dostosuj godziny otwarcia.",
        "Planuj przeglądy techniczne z wyprzedzeniem (EN 1176/1177).",
        "Monitoruj opinie klientów – drobne korekty często przynoszą duży efekt.",
        "Łącz ofertę urodzin z gastronomią – upraszcza decyzje rodziców.",
      ],
    },
  },
  assumptions: {
    heading: "Podstawowe założenia",
    text: "Wpisz własne dane i obserwuj, jak zmienia się wynik. Kalkulator przelicza wszystko automatycznie.",
  },
  results: {
    heading: "Wyniki kalkulacji",
    /** Przycisk do strony „kontakt”. */
    cta: "Porozmawiajmy o Twoich założeniach",
    note: "Wyniki mają charakter orientacyjny. Razem zweryfikujemy lokalny potencjał i optymalny model działania.",
  },
  calculator: {
    format: { locale: "pl-PL", paybackUnavailable: "Niedostępny (ujemny wynik)", monthsSuffix: "miesięcy" },
    rangeTitle: "Od {min} do {max}",
    investment: {
      heading: "Inwestycja",
      city: { label: "Miasto inwestycji", placeholder: "np. Warszawa" },
      cityHelp: "Miasto zostanie dołączone do wysyłanego wyniku.",
    },
    revenue: { heading: "Przychody" },
    birthdays: {
      heading: "Urodziny (dodatkowy przychód)",
      help: (
        <>
          Podaj liczbę imprez w skali <strong>miesiąca</strong>.
        </>
      ),
    },
    costs: { heading: "Koszty" },
    fields: {
      population: { label: "Populacja (osoby w zasięgu)", placeholder: "np. 100000" },
      visitors_percent: { label: "Odsetek odwiedzających / mies. (%)", placeholder: "np. 3" },
      ticket_price: { label: "Cena biletu", placeholder: "np. 30" },
      additional_revenue: { label: "Dodatkowy przychód na dziecko", placeholder: "np. 10" },
      parties_per_month: { label: "Imprezy urodzinowe / miesiąc", placeholder: "np. 26" },
      kids_per_party: { label: "Dzieci na imprezie (średnio)", placeholder: "np. 12" },
      birthday_ticket: { label: "Bilet urodzinowy / dziecko", placeholder: "np. 49" },
      birthday_upsell: { label: "Dodatkowe wydatki / dziecko", placeholder: "np. 15" },
      area: { label: "Powierzchnia / m²", placeholder: "np. 200" },
      rent_per_m2: { label: "Czynsz / m²", placeholder: "np. 10" },
      staff_hourly: { label: "Koszt pracownika / h", placeholder: "np. 25" },
      daily_hours: { label: "Godziny pracy / dzień", placeholder: "np. 10" },
      employees: { label: "Liczba pracowników", placeholder: "np. 3" },
      working_days: { label: "Dni robocze / mies.", placeholder: "np. 26" },
      utilities: { label: "Koszty mediów / mies.", placeholder: "np. 2000" },
      equipment_cost: { label: "Koszt konstrukcji i wyposażenia", placeholder: "np. 400000" },
      lease_months: { label: "Okres leasingu (mies.)", placeholder: "np. 60" },
      annual_interest: { label: "Oprocentowanie roczne (%)", placeholder: "np. 6" },
    },
    results: {
      visitors: "Odwiedzający / miesiąc",
      revenue: "Przychód miesięczny (łącznie)",
      birthdays: "w tym urodziny: {value}",
      costs: "Łączne koszty miesięczne",
      profit: "Wynik miesięczny",
      payback: "Szacowany czas zwrotu",
    },
    email: {
      heading: "Wyślij wynik na e-mail",
      placeholder: "Twój e-mail",
      aria: "Twój e-mail",
      send: "Wyślij wynik",
      consent: {
        text: "Wyrażam zgodę na przetwarzanie moich danych osobowych w celu obsługi zapytania zgodnie z",
        linkLabel: "Polityką prywatności",
        suffix: ".",
      },
      invalid: "Podaj poprawny adres e-mail.",
      noConsent: "Zaznacz zgodę na przetwarzanie danych.",
      sending: "Wysyłanie…",
      sent: "Wysłano! Sprawdź skrzynkę e-mail.",
      failed: "Nie udało się wysłać wiadomości. Spróbuj ponownie później.",
    },
  } satisfies RoiCalculatorLabels,
};
