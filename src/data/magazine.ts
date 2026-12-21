import { pages } from "./pages";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: { src: string; width: number; height: number; alt: string };
};

export const POSTS_PER_PAGE = 10;

export const magazinePage = {
  path: pages["play-magazine"].path,
  title: pages["play-magazine"].title,
  hero: {
    kicker: "Play Magazine",
    heading: "Wiedza, która pomaga podejmować lepsze decyzje",
    lead: "Z doświadczenia, nie z teorii. O utrzymaniu, bezpieczeństwie i codziennych decyzjach, które decydują o trwałości i jakości obiektu.",
    image: "/images/play-magazine/hero.webp",
    // background-position z Elementora: domyślne (lewy górny róg)
    imagePosition: "0 0",
  },
  sectionHeading: "News Magazine",
  intro: [
    '"Play magazine" powstał jako praktyczne źródło wiedzy o prowadzeniu i utrzymaniu obiektów typu soft play. Skupia się na codziennych zadaniach właścicieli i managerów — od przygotowań do otwarcia, przez organizację pracy, po bieżący serwis i modernizacje konstrukcji.',
    "Znajdziesz tu informacje o kontrolach technicznych, planowaniu przeglądów, dokumentacji zgodnej z EN 1176 i 1177, a także o trwałości materiałów, czystości i sposobach napraw. Poruszamy też tematy związane z bezpieczeństwem, szkoleniem personelu oraz codzienną eksploatacją strefy zabaw.",
    "Wpisy dotyczą również momentu startu — jak przygotować obiekt do otwarcia, jakie procedury wdrożyć, jak zaplanować przestrzeń i utrzymać ją w dobrym stanie od pierwszego dnia działania. Pokazujemy rozwiązania, które sprawdzają się w praktyce i pomagają uniknąć zbędnych kosztów w przyszłości.",
    "Celem tego miejsca jest uporządkowanie wiedzy technicznej i organizacyjnej w jednym miejscu, tak aby każdy właściciel obiektu mógł bez problemu znaleźć odpowiedzi na pytania dotyczące eksploatacji, bezpieczeństwa i rozwoju swojego placu zabaw.",
  ],
  contactCta: { label: "Masz pytanie lub temat na wpis? Porozmawiajmy", href: "/pl/kontakt/" },
};

const CATEGORY = "wewnętrzne place zabaw";
const EXCERPT = "Praktyczny poradnik dla inwestorów i operatorów rodzinnych centrów rozrywki.";

const post = (slug: string, title: string, src: string, width: number, height: number): Post => ({
  slug,
  title,
  excerpt: EXCERPT,
  category: CATEGORY,
  image: { src, width, height, alt: title },
});

// Kolejność jak na stronie (od najnowszych). Wpisy ze strony 2 dopisz na końcu listy.
export const posts: Post[] = [
  post(
    "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze",
    "Współpraca ze szkołami i przedszkolami: jak wypełnić FEC w dni robocze",
    "/images/play-magazine/soft-play.webp",
    1600,
    1200,
  ),
  post(
    "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie",
    "Zarządzanie salą zabaw: co decyduje o wyniku po pierwszym sezonie",
    "/images/play-magazine/zespol-indoor-play-concept.webp",
    1709,
    961,
  ),
  post(
    "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego",
    "Serwis sali zabaw: procedura, materiały i dokumentacja bezpiecznego obiektu",
    "/images/serwis-sal-zabaw/hero.webp",
    1920,
    1080,
  ),
  post(
    "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i",
    "Modernizacja sali zabaw: kiedy dodawać atrakcje tematyczne i elektroniczne",
    "/images/przebudowa/hero.webp",
    1920,
    1080,
  ),
  post(
    "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow",
    "Marketing sali zabaw: plan działań od koncepcji do regularnych powrotów klientów",
    "/images/play-magazine/marketing-sali-zabaw.avif",
    2400,
    1597,
  ),
  post(
    "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy",
    "Lokalizacja FEC: jak ocenić rynek i budynek przed podpisaniem umowy",
    "/images/sale-zabaw-projekty-3d/hero.webp",
    2560,
    1440,
  ),
  post(
    "sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze",
    "Sala zabaw bez ekranów: jak ruch, relacje i przygoda wygrywają ze smartfonem",
    "/images/play-magazine/m-pa007.webp",
    1800,
    1012,
  ),
  post(
    "kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania",
    "Kolory w sali zabaw: jak dobrać światło i materiały bez przebodźcowania",
    "/images/sale-zabaw-projekty-3d/pm-pa001.webp",
    1920,
    1080,
  ),
  post(
    "branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja",
    "Branding sali zabaw: jak stworzyć markę, którą rodziny zapamiętują",
    "/images/play-magazine/audit-soft-play.webp",
    891,
    668,
  ),
  post(
    "interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez",
    "Interaktywne atrakcje do sali zabaw: jak zwiększyć liczbę powrotów bez pełnej przebudowy",
    "/images/sale-zabaw-projekty-3d/pd-pa003.webp",
    1920,
    1080,
  ),
  post(
    "model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz",
    "Model biznesowy FEC: jak budować przychody wykraczające poza sprzedaż biletów",
    "/images/kalkulator-roi/hero.webp",
    2559,
    1440,
  ),
  post(
    "edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj",
    "Edukacja przez zabawę: jak dobrze zaprojektowana sala wspiera rozwój dziecka",
    "/images/sale-zabaw-projekty-3d/pm-pa007.webp",
    1920,
    1080,
  ),
  post(
    "trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore",
    "Trampoliny, Ninja Park czy Laser Tag? Jak wybrać atrakcje FEC, które zwiększą przychody",
    "/images/sale-zabaw-projekty-3d/ps-pa004.webp",
    1920,
    1080,
  ),
  post(
    "jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych",
    "Jak zaprojektować dochodowe Family Entertainment Center? 10 kluczowych elementów",
    "/images/play-magazine/how-to-open-new-fec.webp",
    1820,
    1365,
  ),
  post(
    "jak-zaplanowac-family-entertainment-center",
    "Jak zaplanować Family Entertainment Center (FEC): 7 kluczowych decyzji przed projektem FEC",
    "/images/play-magazine/how-to-open-new-fec.webp",
    1820,
    1365,
  ),
  post(
    "sala-zabaw-w-hotelu",
    "Sala zabaw w hotelu: jak zaplanować i stworzyć strefę zabaw, która naprawdę zmienia biznes",
    "/images/play-magazine/soft-play.webp",
    1600,
    1200,
  ),
  post(
    "audyt-sali-zabaw-przed-serwisem",
    "Audyt sali zabaw przed serwisem zgodnie z EN 1176 i EN 1177 oraz dlaczego audyt sali zabaw to także szansa na rozwój obiektu",
    "/images/play-magazine/audit-soft-play.webp",
    891,
    668,
  ),
];

export const postHref = (p: Post) => `/pl/${p.slug}/`;

export const totalPages = () => Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

export const postsForPage = (page: number) =>
  posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

export const pagePath = (page: number) =>
  page <= 1 ? magazinePage.path : `${magazinePage.path}page/${page}/`;

/* ---------- Archiwum kategorii „wewnętrzne place zabaw” (/pl/category/wewnetrzne-place-zabaw/) ---------- */

export const categoryName = "wewnętrzne place zabaw";
export const categoryBasePath = "/pl/category/wewnetrzne-place-zabaw/";
export const categoryPosts = () => posts.filter((p) => p.category === categoryName);
export const categoryTotalPages = () => Math.max(1, Math.ceil(categoryPosts().length / POSTS_PER_PAGE));
export const categoryPagePath = (page: number) => (page <= 1 ? categoryBasePath : `${categoryBasePath}page/${page}/`);
