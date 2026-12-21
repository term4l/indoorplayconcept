/**
 * Teksty strony /pl/sale-zabaw-projekty-3d/ i katalogu projektów (karty, filtry, porównanie, podgląd, zapytanie) –
 * dotąd wprost w komponentach src/components/pages/sale-zabaw-projekty-3d/{Projekty3dView,ProjectsCatalog,ProjectCard,
 * RangeField,Modal}.tsx. Wartości 1:1 z komponentów. Dane kart projektów są nadal w src/data/content/sale-zabaw-projekty-3d.ts.
 * Katalog jest też na stronie głównej (slider) i na stronach projektów („Podobne projekty”).
 * Źródło dla tłumaczy: indoorplayconcept.com/pl/sale-zabaw-projekty-3d/.
 * Szablony z {polami} wypełnia fmt()/fmtNodes() z src/lib/fmt.ts.
 */
import type { PageKey } from "@/data/pages";

export type CatalogLabels = {
  /** Etykiety suwaków wymiarów. */
  dims: { length: string; width: string; height: string };
  sorts: { default: string; sizeAsc: string; sizeDesc: string };
  quickFilter: string;
  reset: string;
  searchAria: string;
  searchPlaceholder: string;
  /** „Skala {k}” – k = S/M/XL. */
  scale: string;
  /** „Wyniki: {shown} / {total}”. */
  results: string;
  compare: string;
  remove: string;
  clear: string;
  empty: string;
  /** „Pokaż więcej ({n})”. */
  showMore: string;
  openCompare: string;
  /** Komunikat window.alert po przekroczeniu limitu porównania. */
  maxCompare: string;
  prevProjects: string;
  nextProjects: string;
  range: { label: string; left: string; right: string; from: string; to: string };
  modalClose: string;
  card: {
    /** aria-label karty: „Podgląd: {title}”. */
    preview: string;
    compare: string;
    copyLink: string;
    /** window.prompt, gdy nie da się skopiować do schowka. */
    copyPrompt: string;
    /** „od {price}”. */
    from: string;
    /** „Wymiary: {dims}”. */
    dims: string;
    project: string;
  };
  product: {
    label: string;
    /** „Kategoria: {category}”. */
    category: string;
    /** „Wymiary: {dims}”. */
    dims: string;
    priceLabel: string;
    from: string;
    priceNote: string;
    fullDescription: string;
    ask: string;
  };
  comparison: {
    label: string;
    title: string;
    empty: string;
    category: string;
    dims: string;
    tags: string;
    preview: string;
    remove: string;
    askSelected: string;
    close: string;
  };
  inquiry: {
    /** Nagłówki okna zapytania: o jeden projekt / o wybrane projekty. */
    single: string;
    selected: string;
    /** „Wymiary: {dims}”. */
    dims: string;
    submit: string;
    success: string;
    message: { label: string; placeholder: string };
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    phone: { label: string; placeholder: string };
    location: { label: string; placeholder: string };
    cancel: string;
  };
};

/** Linki-przyciski obok „Czytaj więcej” – klucz strony z rejestru (adres z pages[key].path). */
const links: { page: PageKey; label: string }[] = [{ page: "montaz-sal-zabaw", label: "Jak przebiega montaż" }];

export const projekty3dView = {
  hero: {
    image: "/images/sale-zabaw-projekty-3d/hero.webp",
    kicker: "Sale Zabaw - WYBIERAJ ŚWIADOMIE",
    title: "Sale Zabaw Projekty 3D",
    lead: "Gotowe koncepcje wewnętrznych placów zabaw – stworzone z myślą o inwestorach. Wybierz projekt, który dopasujemy lub przeprojektujemy pod Twoją przestrzeń i budżet, z pełnym wsparciem na każdym etapie.",
    cta: "Zobacz Projekty",
  },
  readMore: { more: "Czytaj więcej", less: "zwiń opis" },
  links,
  /** aria-label sekcji z katalogiem. */
  catalogAria: "Projekty 3D",
  description: (
    <>
      <div role="heading" aria-level={2} data-title="">
        Jak powstają nasze projekty 3D wewnętrznych placów zabaw, czyli sale zabaw
      </div>
      <p>
        Każdy projekt, który trafia do tej sekcji, jest efektem dziesiątek godzin pracy, rozmów i doświadczenia wyniesionego z wielu
        realizacji. Nie tworzymy przypadkowych wizualizacji - projektujemy sale zabaw tak, by każdy układ stanowił solidną bazę do dalszego
        dopasowania pod konkretną przestrzeń, budżet i oczekiwania inwestora.
      </p>
      <div role="heading" aria-level={2}>
        Od pomysłu do koncepcji
      </div>
      <p>
        Proces projektowy zaczynamy od zrozumienia, w jakim miejscu powstanie plac zabaw i kto będzie z niego korzystał. Inwestorzy często
        przychodzą do nas z ogólną wizją - chcą stworzyć sale zabaw, które będą przyciągać rodziny, angażować dzieci i jednocześnie wyróżniać
        się na tle konkurencji. Naszym zadaniem jest przekuć te założenia w konkretną przestrzeń: funkcjonalną, bezpieczną i atrakcyjną
        wizualnie.
      </p>
      <p>
        Pracujemy w środowisku 3D, które pozwala realnie zobaczyć proporcje, wysokości i przejścia pomiędzy elementami. Dzięki temu inwestor
        ma pełen obraz tego, jak będzie wyglądać jego przyszły obiekt i jak zadziałają w nim sale zabaw.
      </p>
      <div role="heading" aria-level={2}>
        Bezpieczeństwo i normy to podstawa
      </div>
      <p>
        Wszystkie nasze projekty wewnętrznych placów zabaw, takich jak sale zabaw, powstają w oparciu o normy EN 1176 / EN 1177, które
        regulują bezpieczeństwo wyposażenia placów zabaw oraz nawierzchni amortyzujących upadki. To nie jest dodatek - to punkt wyjścia.
        Każdy moduł, wysokość i odległość są projektowane tak, by spełnić wymagania bezpieczeństwa bez ograniczania kreatywności pomysłu.
      </p>
      <p>
        Wewnętrzne place zabaw, czyli sale zabaw, to przestrzenie, które muszą działać nieprzerwanie przez lata. Dlatego projektując,
        zwracamy uwagę nie tylko na wygląd, ale i na trwałość materiałów, sposób mocowania oraz łatwość ewentualnej rozbudowy. Nasze
        doświadczenie z produkcji pozwala już na etapie koncepcji przewidzieć potencjalne trudności montażowe i wyeliminować je zawczasu.
      </p>
      <div role="heading" aria-level={2}>
        Dla kogo powstają nasze gotowe koncepcje
      </div>
      <p>
        Sekcja „Projekty 3D” powstała z myślą o inwestorach, którzy chcą zobaczyć, co jest możliwe, zanim przejdą do pełnego projektu
        indywidualnego. To baza inspiracji dla:
      </p>
      <ul>
        <li>właścicieli centrów handlowych i hoteli, a także osób prowadzących sale zabaw,</li>
        <li>operatorów parków rozrywki i stref rekreacyjnych,</li>
        <li>deweloperów szukających wartości dodanej dla rodzinnych inwestycji,</li>
        <li>oraz architektów, którzy potrzebują gotowych koncepcji do swoich projektów wnętrz.</li>
      </ul>
      <p>
        Wystarczy wybrać projekt, który najbardziej odpowiada charakterowi obiektu - a my dopasujemy go do wymiarów, wysokości pomieszczenia,
        budżetu i docelowej grupy wiekowej użytkowników. Możemy też rozwinąć koncepcję, dodając interaktywne elementy świetlne, moduły
        sensoryczne czy strefy relaksu dla rodziców.
      </p>
      <div role="heading" aria-level={2}>
        Dlaczego warto zacząć od projektu gotowego
      </div>
      <p>
        Gotowe projekty 3D pozwalają zaoszczędzić czas i szybko przejść od inspiracji do realnej wyceny. Dla inwestora to konkret: wymiary,
        wizualizacja, cena bazowa i możliwość dostosowania. Dla nas - punkt startu, który możemy dalej rozwijać bez konieczności tworzenia
        wszystkiego od zera.
      </p>
      <p>
        Co istotne, każdy projekt wewnętrznego placu zabaw jest opracowany w skali rzeczywistej i gotowy do dalszego opracowania
        technicznego. Dzięki temu można precyzyjnie oszacować, ile miejsca potrzeba, by uzyskać optymalny efekt zabawy i bezpieczeństwa. To
        również świetna baza do rozmów z wykonawcami czy projektantami wnętrz.
      </p>
      <p>
        Wybierając projekt z naszej bazy wewnętrznych placów zabaw, zyskujesz nie tylko koncepcję, ale też wsparcie zespołu, który zna każdy
        detal konstrukcji. Doradzimy, jak umieścić strefy, gdzie zaplanować wejścia, jak rozwiązać kwestię akustyki czy oświetlenia. Dla nas
        to codzienność - dla Ciebie gwarancja, że inwestycja będzie przemyślana.
      </p>
      <div role="heading" aria-level={2}>
        Nasze podejście do projektowania
      </div>
      <p>
        Nie jesteśmy dużym zespołem, w którym klient staje się tylko numerem. Dzięki temu możemy podejść do każdego projektu osobiście - z
        uwagą, szacunkiem i czasem, którego często brakuje w większych strukturach. Każdy plac zabaw, który projektujemy, jest wynikiem
        dialogu, obserwacji i wspólnego myślenia o przestrzeni.
      </p>
      <p>
        Staramy się, aby każdy projekt miał coś wyjątkowego - detal, kolorystykę, układ, który zapada w pamięć. Zależy nam, by przestrzeń do
        zabawy była nie tylko atrakcyjna, ale też niosła wartość: rozwijała, integrowała i dawała dzieciom prawdziwą radość z ruchu. Bo to
        właśnie z tych emocji rodzi się najtrwalszy efekt.
      </p>
      <div role="heading" aria-level={2}>
        Zaufaj doświadczeniu
      </div>
      <p>
        Indoor Play Concept to zespół, który od lat tworzy wewnętrzne place zabaw. Łączymy estetykę z inżynierią i realnym doświadczeniem
        produkcyjnym. Dlatego każdy projekt, który widzisz na tej stronie, jest możliwy do wykonania - nie jest tylko wizualizacją, ale
        rzeczywistą propozycją do wdrożenia.
      </p>
      <p>
        Niezależnie od tego, czy szukasz kompaktowej strefy zabaw dla małego lokalu, czy rozbudowanego systemu modułów dla dużego centrum
        rozrywki - zaczynamy od rozmowy. Od zrozumienia, jakie emocje chcesz wywołać u swoich gości. Reszta to kwestia doświadczenia, pasji i
        konsekwencji w dążeniu do jakości.
      </p>
      <p>
        Każdy projekt to dla nas historia - a najlepsze historie powstają wtedy, gdy za koncepcją stoi człowiek, nie tylko komputer.
        Zapraszamy do zapoznania się z naszymi projektami, które dodajemy co tydzień i do rozmowy o Twoim pomyśle.
      </p>
    </>
  ),
  catalog: {
    dims: { length: "Długość (L)", width: "Szerokość (W)", height: "Wysokość (H)" },
    sorts: { default: "Domyślnie", sizeAsc: "Rozmiar ↑", sizeDesc: "Rozmiar ↓" },
    quickFilter: "Szybki filtr",
    reset: "RESET",
    searchAria: "Szukaj projektów",
    searchPlaceholder: "fraza, np. interaktywne, tematyczne, …",
    scale: "Skala {k}",
    results: "Wyniki: {shown} / {total}",
    compare: "Porównaj",
    remove: "Usuń",
    clear: "Wyczyść",
    empty: "Brak wyników.",
    showMore: "Pokaż więcej ({n})",
    openCompare: "Otwórz porównanie",
    maxCompare: "Maksymalnie 5 pozycji.",
    prevProjects: "Poprzednie projekty",
    nextProjects: "Następne projekty",
    range: { label: "Zakres", left: "Lewy uchwyt", right: "Prawy uchwyt", from: "od", to: "do" },
    modalClose: "Zamknij",
    card: {
      preview: "Podgląd: {title}",
      compare: "Porównaj",
      copyLink: "Kopiuj link do projektu",
      copyPrompt: "Skopiuj link:",
      from: "od {price}",
      dims: "Wymiary: {dims}",
      project: "Projekt:",
    },
    product: {
      label: "Podgląd projektu",
      category: "Kategoria: {category}",
      dims: "Wymiary: {dims}",
      priceLabel: "Cena zestawu",
      from: "od",
      priceNote: "Cena obejmuje produkcję i dostawę podstawowego układu. Montaż i rozbudowy po audycie.",
      fullDescription: "Zobacz pełny opis →",
      ask: "Zapytaj o projekt →",
    },
    comparison: {
      label: "Porównanie",
      title: "Porównanie",
      empty: "Brak pozycji do porównania.",
      category: "Kategoria:",
      dims: "Wymiary:",
      tags: "Tagi:",
      preview: "Podgląd",
      remove: "Usuń",
      askSelected: "Zapytaj o wybrane projekty →",
      close: "Zamknij",
    },
    inquiry: {
      single: "Zapytanie o projekt",
      selected: "Zapytanie o wybrane projekty",
      dims: "Wymiary: {dims}",
      submit: "Wyślij zapytanie →",
      success: "Dziękujemy za zapytanie. Otrzymaliśmy Twoją wiadomość. Skontaktujemy się z Tobą tak szybko, jak to tylko możliwe.",
      message: { label: "Wiadomość", placeholder: "Opisz lokalizację, termin, dodatkowe potrzeby" },
      name: { label: "Imię i nazwisko", placeholder: "Imię i nazwisko" },
      email: { label: "Adres e-mail", placeholder: "Adres e-mail" },
      phone: { label: "Nr telefonu", placeholder: "Nr telefonu" },
      location: { label: "Miasto / kraj", placeholder: "Miasto / kraj" },
      cancel: "Anuluj",
    },
  } satisfies CatalogLabels,
};
