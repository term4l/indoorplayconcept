/**
 * Teksty strony /pl/o-nas/ zapisane dotąd wprost w komponencie src/components/pages/o-nas/ONasView.tsx
 * (nagłówki sekcji, trzy akapity z ikonami, wstęp, CTA). Listy punktów i akapity są nadal w src/data/content/o-nas.ts.
 * Wartości 1:1 z komponentu. Źródło dla tłumaczy: indoorplayconcept.com/pl/o-nas/.
 */
import type { ReactNode } from "react";

export type IconBoxIcon = "puzzle" | "cog" | "users";

/** Trzy boksy z ikoną (Lucide) – tekst z pogrubieniami jak w oryginale. Ikona jest kluczem wspólnym dla wszystkich języków. */
const boxes: { icon: IconBoxIcon; body: ReactNode }[] = [
  {
    icon: "puzzle",
    body: (
      <>
        <b>Indoor Play Concept </b>to firma rodzinna, która od początku powstała
        z prostego przekonania – że każda przestrzeń może być wyjątkowa, jeśli
        podejdzie się do niej z sercem i uważnością. Każdy projekt traktujemy
        indywidualnie, wsłuchując się w wizję inwestora, bo wierzymy, że to
        właśnie rozmowa i zrozumienie potrzeb są kluczem do stworzenia dobrego
        projektu. Nigdy nie obiecujemy rzeczy niemożliwych. Wolimy mówić
        uczciwie, nawet jeśli to oznacza trudniejszą drogę. Dla nas liczy się
        dotrzymane słowo, jakość i terminowość – to trzy wartości, których nigdy
        nie poświęcamy.
      </>
    ),
  },
  {
    icon: "cog",
    body: (
      <>
        Zajmujemy się <b>projektowaniem, produkcją i montażem </b>wewnętrznych,
        miękkich stref zabaw. Wszystko, co tworzymy, powstaje u nas, w Polsce –
        od pomysłu po gotowy moduł. Nie stosujemy półśrodków i nie sięgamy po
        materiały niewiadomego pochodzenia. Wierzymy, że bezpieczeństwo i
        solidność nie są dodatkiem, tylko podstawą. Pracowaliśmy przy wielu
        różnych realizacjach – od małych kącików po duże strefy – ale dla nas
        każda z nich ma taką samą wartość. Niezależnie od skali, każdy klient
        stoi na tej samej linii, bo szacunek do współpracy nie zależy od
        wielkości projektu.
      </>
    ),
  },
  {
    icon: "users",
    body: (
      <>
        Z biegiem lat nauczyliśmy się, że w tej branży nie da się stanąć w
        miejscu. Dlatego ciągle się rozwijamy – uczymy się, testujemy nowe
        rozwiązania, dopracowujemy procesy i szukamy jeszcze lepszych sposobów na{" "}
        <b>połączenie bezpieczeństwa, estetyki i funkcjonalności.</b> Naszym
        mottem jest, by zawsze zostawić po sobie dobre wrażenie. Takie, które
        nie wymaga tłumaczenia, tylko zostawia spokój i satysfakcję z dobrze
        wykonanej pracy. Projekt uważamy za zakończony dopiero wtedy, gdy klient
        ma w rękach pełną dokumentację, certyfikację i pewność, że może na nas
        polegać. Choć tak naprawdę wiemy, że współpraca nigdy się nie kończy –
        bo dobre relacje zawsze prowadzą do kolejnych wspólnych historii.
      </>
    ),
  },
];

export const oNasView = {
  intro: {
    kicker: "O nas",
    title: "Poznaj Indoor Play Concept",
    lead: "Tworzymy bezpieczne, innowacyjne i niezawodne strefy zabaw. Dowiedz się więcej o naszej misji, wartościach i zespole.",
  },
  whoWeAre: {
    heading: "Kim jesteśmy?",
    boxes,
  },
  mission: { heading: "Nasza misja" },
  why: { heading: "Dlaczego warto wybrać IPC?" },
  offer: { heading: "Co oferujemy" },
  safety: { heading: "Bezpieczeństwo i jakość" },
  team: {
    eyebrow: "ZESPÓŁ",
    heading: "Ludzie, którzy tworzą Indoor Play Concept",
    /** Atrybut title zdjęcia zespołu (jak w WordPressie). */
    imageTitle: "Indoor Play Concept Team (1)",
  },
  founder: {
    eyebrow: "ZAŁOŻYCIEL",
    heading: "Rafał Nowicki",
    imageTitle: "Rafał Nowicki",
  },
  cta: {
    heading: "Porozmawiajmy o Twoim pomyśle",
    text: "Jeśli myślisz o stworzeniu lub modernizacji strefy zabaw — po prostu się odezwij. Chętnie porozmawiamy o możliwościach, podpowiemy, od czego zacząć i wspólnie zastanowimy się, co w Twoim obiekcie ma największy sens. Bez zobowiązań, za to z pełnym zaangażowaniem i konkretną wiedzą.",
    /** Przycisk do strony „kontakt”. */
    button: "Umów rozmowę",
  },
};
