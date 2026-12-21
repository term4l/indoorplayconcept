/**
 * Teksty strony głównej (/pl/) zapisane dotąd wprost w komponencie src/components/pages/home/HomeView.tsx.
 * Wartości 1:1 z komponentu; dane list (kroki, FAQ, opinie, statystyki, boksy kontaktowe…) są nadal
 * w src/data/content/home.ts. Źródło dla tłumaczy: strona główna indoorplayconcept.com/pl/.
 * Fragmenty JSX zostają JSX-em (pogrubienia, twarde spacje, łamania wierszy) – tłumacz podmienia tylko tekst.
 * Linki do podstron podaje komponent z rejestru języka (pages[key].path), więc tutaj ich nie ma.
 */
import type { ReactNode } from "react";
import type { ArrangementScale } from "@/data/content/home";

export type Arrangement = {
  scale: ArrangementScale;
  eyebrow: string;
  title: string;
  body: ReactNode;
  alt: string;
};

/** Trzy skale aranżacji – klucz `scale` wspólny dla wszystkich języków (obrazki w home.ts, filtr katalogu ?ipc_scale=). */
const arrangements: Arrangement[] = [
  {
    scale: "s",
    eyebrow: "małe sale zabaw",
    title: "Małe przestrzenie (30–100 m²)",
    alt: "Koncepcja 3D małej sali zabaw w lokalu gastronomicznym",
    body: (
      <>
        <p>
          Kompaktowa strefa sal zabaw to dyskretny dodatek, który w naturalny
          sposób przyciąga rodziny z małymi dziećmi. Dzieci mają swoją
          bezpieczną przestrzeń do zabawy, a rodzice mogą spokojnie korzystać z
          oferty – w restauracji, kawiarni czy innym lokalu usługowym. To
          prosta, skuteczna strategia: dzieci bawią się, rodzice zostają dłużej,
          zamawiają więcej i wracają częściej.
        </p>
        <p>
          Na 30–100 m² można stworzyć modułową, estetyczną strefę, która nie
          zajmuje dużo miejsca, a jednocześnie zapewnia dzieciom ruch i zabawę.
          To inwestycja, która działa praktycznie sama: zwiększa czas pobytu
          klientów, podnosi sprzedaż i przyciąga rodziny z dziećmi – bez
          potrzeby głównej atrakcji czy dużego marketingu.
        </p>
        <p>
          Sale zabaw w tym wydaniu jest narzędziem biznesowym: nie jest gwiazdą
          obiektu, ale skutecznie wspiera przychody, zapewniając rodzinom
          komfort i bezpieczeństwo, a Tobie – wymierny zwrot z inwestycji.
        </p>
      </>
    ),
  },
  {
    scale: "m",
    eyebrow: "średnie sale zabaw",
    title: "Średnie obiekty (100–700 m²)",
    alt: "Koncepcja 3D średniej sali zabaw",
    body: (
      <>
        <p>
          Konstrukcje w tej skali mogą z powodzeniem funkcjonować jako&nbsp;
          <b>samodzielne obiekty rozrywki</b>, ale równie dobrze sprawdzają się
          jako&nbsp;<b>część większego kompleksu</b>, generując przychody
          niezależnie od pozostałych elementów inwestycji.
        </p>
        <p>
          Przy tego typu realizacjach warto od początku zaplanować&nbsp;
          <b>strategię rozbudowy w kolejnych latach</b>&nbsp;– dzięki temu
          obiekt pozostaje atrakcyjny i stale przyciąga gości, zamiast narażać
          się na ryzyko „znudzenia” lokalnej społeczności. Regularne
          wprowadzanie nowych modułów czy atrakcji pozwala budować lojalność
          klientów i utrzymywać wysoką frekwencję.
        </p>
        <p>
          Na powierzchni od 100 do 700 m² możliwe jest zaprojektowanie
          szerokiego wachlarza<b>&nbsp;atrakcji sportowych i rozrywkowych</b>
          &nbsp;– od stref aktywności ruchowej, po przestrzenie tematyczne.
          Ostateczny kształt projektu zależy głównie od&nbsp;
          <b>wysokości budynku</b>, jednak w tej skali ograniczenia są już
          znacznie mniejsze niż przy mniejszych obiektach.
        </p>
        <p>
          Przed wyborem lokalizacji inwestycji warto upewnić się, że budynek
          oferuje odpowiednią liczbę miejsc parkingowych, posiada dogodny dostęp
          do komunikacji miejskiej oraz infrastrukturę pozwalającą sprawnie
          obsłużyć dużą liczbę gości.
        </p>
        <p>
          To kluczowe elementy, które wpływają na komfort odwiedzających, a tym
          samym na<b>&nbsp;stabilny i szybki zwrot z inwestycji</b>.
        </p>
      </>
    ),
  },
  {
    scale: "xl",
    eyebrow: "duże sale zabaw",
    title: "Duże hale (700–2000+ m²)",
    alt: "Koncepcja 3D dużej hali rozrywki FEC",
    body: (
      <>
        <p>
          Duże hale o powierzchni 700–2000+ m² to inwestycje o&nbsp;
          <b>znaczeniu krajowym</b>, które stają się ikoną rozrywki i prestiżu,
          przyciągając klientów z szerokiego obszaru i generując stabilny ruch.
        </p>
        <p>
          Już na etapie planowania konieczne jest stworzenie&nbsp;
          <b>master planu</b>, który uwzględni atrakcyjny mix stref dla dzieci,
          młodzieży i dorosłych, a także przestrzeń na przyszłą rozbudowę oraz
          integrację nowoczesnych systemów zarządzania, kolejkowania i
          analityki.
        </p>
        <p>
          Tego typu obiekty wymagają&nbsp;<b>przemyślanej logistyki ruchu</b>,
          dużej przepustowości, rozbudowanej infrastruktury zaplecza oraz
          najwyższych standardów bezpieczeństwa, co zapewnia płynne
          funkcjonowanie i komfort gości.
        </p>
        <p>
          W tej skali inwestycji kluczowe staje się również już na etapie
          projektowania zadbanie o samą architekturę budynku, w którym należy
          przewidzieć przestrzenie funkcjonalne takie jak szatnie czy strefy z
          szafkami dla odwiedzających, co znacząco podnosi standard obsługi.
        </p>
        <p>
          Aby wyróżnić się na tle konkurencji, kluczowe są również elementy
          premium —&nbsp;<b>interaktywne atrakcje</b>, dopracowana scenografia i
          design, unikalny brend oraz kompleksowe doświadczenie klienta
          wspierane przez strategię marketingową i prestiżową oprawę wydarzeń.
        </p>
      </>
    ),
  },
];

export const homeView = {
  hero: {
    /** Jedyny h1 strony (ukryty wizualnie nagłówek SEO). */
    title: "producent sal zabaw",
    kicker: "Realne koszty • Wspólne decyzje • Osiągalne efekty",
    heading: (
      <>
        Producent Sal Zabaw
        <br /> Indywidualne rozwiązania <br />
        dla Twojego biznesu
      </>
    ),
    sub: "Od kawiarni po duże parki FEC",
    lead: (
      <>
        W naszej bazie znajdziesz projekty wewnętrznych sal zabaw typu{" "}
        <strong>soft play</strong> w różnych skalach. Jako{" "}
        <strong>producent</strong> przygotujemy także koncepcję{" "}
        <strong>sal zabaw</strong> dopasowaną do Twojego budżetu i przestrzeni,
        a wszystkie koszty przedstawimy transparentnie, wariant po wariancie.
      </>
    ),
    cta: "Poznaj przykładowe projekty i ich koszt realizacji",
  },
  projects: {
    eyebrow: "IPC producent sal zabaw - nasze projekty",
    title:
      "Produkty i moduły - łączymy je w spójny system wewnętrznych sal zabaw",
    aside: "Zdecyduj czego potrzebujesz",
    /** Przycisk do strony „sale-zabaw-projekty-3d”. */
    cta: "Odkryj projekty, które stworzyli nasi projektanci",
  },
  arrangements: {
    title:
      "Przykładowe aranżacje — producent sal zabaw od mikro do wielkich FEC",
    aside: "Sprawdź jak możesz wykorzystać potencjał swojego obiektu",
    carouselLabel: "Przykładowe aranżacje",
    /** Przycisk do katalogu z filtrem skali (?ipc_scale=…). */
    cta: "PROJEKTY PASUJĄCE DO TEJ SKALI",
    mediaLabel: "Koncepcja 3D",
    items: arrangements,
  },
  process: {
    title: "Proces współpracy",
    aside:
      "Jasna ścieżka od audytu po rozwój obiektu — wspólne decyzje i kontrola kosztów na każdym etapie",
    carouselLabel: "Proces współpracy",
    ctaText: (
      <>
        Zacznijmy od krótkiej rozmowy po której w 48h dostaniesz wstępny wariant
        wraz&nbsp;z&nbsp;kosztami.
      </>
    ),
    /** Przycisk do strony „proces-wspolpracy” (tylko PL – w innych językach pomijany). */
    cta: "Sprawdź proces współpracy",
  },
  faq: {
    title: "Najpierw diagnoza i warianty → potem wspólna decyzja",
    aside:
      "Zero zaskoczeń w kosztach. Konkretne odpowiedzi na najczęstsze obawy",
    carouselLabel: "Najczęstsze pytania",
    /** Przycisk do strony „faq”. */
    cta: "Znajdź odpowiedź na swoje pytania",
  },
  caseStudies: {
    eyebrow: "producent sal zabaw - nasze realizacje",
    title: "Case Studies",
    /** Wizualizacje „przed / po” z prototypu klienta – pełne pliki z jego paczki zdjęć (3.12.2026), 2560×1440. */
    before: {
      src: "/images/home/przed.webp",
      alt: "FEC Belgia — modernizacja parku trampolin — przed",
    },
    after: {
      src: "/images/home/po.webp",
      alt: "FEC Belgia — modernizacja parku trampolin — po",
    },
    cardTitle: "FEC Belgia — modernizacja parku trampolin",
    tags: "Bezpieczeństwo • nowe strefy • różnorodna oferta",
    body: (
      <>
        <p>
          <strong>Cel inwestora:</strong>&nbsp;poprawić bezpieczeństwo i
          zwiększyć atrakcyjność oferty parku trampolin, który był w połowie
          nieprawidłowo zagospodarowany. Brak bezpiecznych podłóg oraz
          ograniczona liczba atrakcji powodowały spadek satysfakcji
          odwiedzających i trudności w utrzymaniu przewagi konkurencyjnej.
        </p>
        <p>
          <strong>Nasze rozwiązanie:</strong>&nbsp;zdemontowaliśmy część
          dotychczasowych trampolin i stworzyliśmy dwie strefy: dla najmłodszych
          oraz starszych dzieci. Wprowadziliśmy gry interaktywne Rugged
          Interactive do strefy dla starszych dzieci oraz dodaliśmy boisko
          sportowe z interaktywnymi dodatkami i AirCourt od AirTrack Factory w
          strefie trampolin.
        </p>
        <p>
          <strong>Efekt biznesowy:</strong>&nbsp;obiekt zyskał kompleksową i
          różnorodną ofertę dostosowaną do różnych grup wiekowych, wydłużył czas
          pobytu odwiedzających i zwiększył rotację gości. Modernizacja
          poprawiła wizerunek FEC jako miejsca bezpiecznego i innowacyjnego.
        </p>
      </>
    ),
    /** Przycisk do strony „kontakt”. */
    cta: "porozmawiajmy o projekcie w tym stylu",
  },
  testimonials: {
    title: "Opinie naszych klientów",
    aside: "Efekty ważniejsze niż deklaracje",
    carouselLabel: "Opinie naszych klientów",
  },
  magazine: {
    title: "Play Magazine / Inspiracje / Wiedza / Porady",
    aside:
      "Bądź świadomy - praktyczne źródło wiedzy o salach zabaw od producenta sal zabaw",
    /** Przycisk do strony „play-magazine”. */
    cta: "zobacz, jak przygotować się do inwestycji",
  },
  about: {
    title: "O nas",
    aside:
      "Producent sal zabaw i stref soft play. Projektujemy, wytwarzamy i montujemy rozwiązania, które realnie wpływają na frekwencję, urodziny i przychody",
    eyebrow: "lider w branży wewnętrznych sal zabaw",
    cardTitle: "Indoor Play Concept",
    body: (
      <>
        <p>
          Projektujemy przestrzenie, które pracują na Twój sukces. Łączymy
          ciekawy design z bezpieczną konstrukcją i mierzalnym ROI. Zaczynamy od
          szczegółowego audytu i przygotowania koncepcji 3D z kosztorysem, a
          następnie przejmujemy pełną odpowiedzialność za każdy etap – od
          produkcji, przez montaż, aż po uruchomienie obiektu.
        </p>
        <p>
          Nie kończymy współpracy w dniu montażu – wspieramy Cię również po
          uruchomieniu obiektu, oferując serwis, doradztwo i stałą opiekę
          techniczną. Dzięki temu masz pewność, że Twoja sala zabaw pozostaje
          nowoczesny i rentowny przez lata.
        </p>
        <p>
          Inwestujesz nie tylko w projekt, ale w relację, w której jesteśmy po
          tej samej stronie — od pierwszego szkicu, aż po codzienne wsparcie.
        </p>
      </>
    ),
    /** Przycisk do strony „o-nas”. */
    cta: "Dowiedz się, kim jesteśmy i jak pracujemy",
  },
  contact: {
    eyebrow: "masz pytanie o sale zabaw?",
    title:
      "Masz wolną przestrzeń? Zamień ją w inwestycję z porządanymi efektami",
    lead: "Umów 30-minutową rozmowę. Wskażemy priorytety i doradzimy, które działania warto przeprowadzić w pierwszej kolejności.",
  },
};
