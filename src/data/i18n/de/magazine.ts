import { pages } from "./pages";

export type { Post } from "@/data/magazine";
import type { Post } from "@/data/magazine";
import type { PageKey } from "@/data/pages";

export const POSTS_PER_PAGE = 10;

export const magazinePage = {
  path: pages["play-magazine"]!.path,
  title: pages["play-magazine"]!.title,
  hero: {
    kicker: "Play Magazine",
    heading: "Wissen, das hilft, bessere Entscheidungen zu treffen",
    lead: "Aus Erfahrung, nicht aus Theorie. Über Instandhaltung, Sicherheit und tägliche Entscheidungen, die über die Langlebigkeit und Qualität einer Anlage entscheiden, auch im Kontext der Montage von Indoor Spielplätzen.",
    image: "/images/play-magazine/hero.webp",
    // background-position z Elementora: domyślne (lewy górny róg)
    imagePosition: "0 0",
  },
  sectionHeading: "News Magazine",
  intro: [
    "\"Play Magazine\" entstand als praktische Wissensquelle rund um Betrieb und Instandhaltung von Soft Play Anlagen. Es konzentriert sich auf die täglichen Aufgaben von Eigentümern und Managern, von den Vorbereitungen zur Eröffnung über die Arbeitsorganisation bis hin zu laufendem Service, Modernisierungen der Konstruktion und der Montage von Indoor Spielplätzen, wenn das Konzept erweitert wird.",
    "Hier findest du Informationen zu technischen Kontrollen, der Planung von Inspektionen, Dokumentation gemäß EN 1176 und EN 1177 sowie zur Haltbarkeit von Materialien, Sauberkeit und Reparaturmethoden. Wir behandeln auch Themen rund um Sicherheit, Schulung des Personals und den täglichen Betrieb der Spielzone, damit Entscheidungen zur Montage von Indoor Spielplätzen die langfristige Zuverlässigkeit unterstützen.",
    "Die Beiträge betreffen auch den Startzeitpunkt, wie man eine Anlage auf die Eröffnung vorbereitet, welche Verfahren eingeführt werden sollten, wie man den Raum plant und ihn vom ersten Tag an in gutem Zustand hält. Wir zeigen Lösungen, die sich in der Praxis bewähren und helfen, unnötige Kosten in Zukunft zu vermeiden, auch indem man nach der Montage von Indoor Spielplätzen die richtigen Punkte prüft.",
    "Ziel dieses Ortes ist es, technisches und organisatorisches Wissen an einem Ort zu bündeln, damit jeder Betreiber leicht Antworten auf Fragen zur Nutzung, Sicherheit und Weiterentwicklung seines Spielplatzes findet, ebenso wie zur Montage von Indoor Spielplätzen.",
  ],
  contactCta: { label: "Hast du eine Frage oder ein Thema für einen Beitrag? Lass uns sprechen", href: pages.kontakt!.path },
};

// Kolejność jak na liście de (strona 1, potem strona 2: /page/2/).
export const posts: Post[] = [
  {
    slug: "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze",
    title: "Zusammenarbeit mit Schulen und Kindergärten: So füllen Sie Ihr FEC an Werktagen",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/soft-play.webp", width: 1600, height: 1200, alt: "" },
  },
  {
    slug: "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie",
    title: "Management von Indoor-Spielplätzen: Was nach der ersten Saison über den Erfolg entscheidet",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/zespol-indoor-play-concept.webp", width: 1709, height: 961, alt: "" },
  },
  {
    slug: "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego",
    title: "Service für Indoor-Spielplätze: Abläufe, Materialien und Dokumentation für einen sicheren Betrieb",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/serwis-sal-zabaw/hero.webp", width: 1920, height: 1080, alt: "" },
  },
  {
    slug: "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i",
    title: "Modernisierung von Indoor-Spielplätzen: wann thematische und elektronische Attraktionen sinnvoll sind",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/przebudowa/hero.webp", width: 1920, height: 1080, alt: "" },
  },
  {
    slug: "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow",
    title: "Marketing für Indoor-Spielplätze: von der Idee zu regelmäßigen Wiederbesuchen",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/marketing-sali-zabaw.avif", width: 2400, height: 1597, alt: "" },
  },
  {
    slug: "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy",
    title: "FEC-Standort: Markt und Gebäude vor Vertragsabschluss richtig bewerten",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/sale-zabaw-projekty-3d/hero.webp", width: 2560, height: 1440, alt: "" },
  },
  {
    slug: "sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze",
    title: "Indoor-Spielplatz ohne Bildschirme: Bewegung, Beziehungen und Abenteuer statt Smartphone",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/m-pa007.webp", width: 1800, height: 1012, alt: "" },
  },
  {
    slug: "kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania",
    title: "Farben im Indoor-Spielplatz: Licht und Materialien ohne Reizüberflutung wählen",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/sale-zabaw-projekty-3d/pm-pa001.webp", width: 1920, height: 1080, alt: "3D-Visualisierung des Projekts Indoor-Spielplatz im Hotel – Magische Arena" },
  },
  {
    slug: "branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja",
    title: "Branding für Indoor-Spielplätze: eine Marke, die Familien im Gedächtnis bleibt",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/audit-soft-play.webp", width: 891, height: 668, alt: "" },
  },
  {
    slug: "interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez",
    title: "Interaktive Attraktionen für Indoor-Spielplätze: mehr Wiederbesuche ohne Komplettumbau",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/sale-zabaw-projekty-3d/pd-pa003.webp", width: 1920, height: 1080, alt: "3D-Visualisierung des Projekts Indoor-Spielzentrum – Wasserhai" },
  },
  {
    slug: "model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz",
    title: "FEC-Geschäftsmodell: So erzielen Sie Umsätze über den Ticketverkauf hinaus",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/kalkulator-roi/hero.webp", width: 2559, height: 1440, alt: "" },
  },
  {
    slug: "edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj",
    title: "Lernen durch Spielen: Wie eine gut geplante Spielfläche die Entwicklung von Kindern fördert",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/sale-zabaw-projekty-3d/pm-pa007.webp", width: 1920, height: 1080, alt: "3D-Visualisierung des Projekts Indoor-Spielplatz „Unterwasserwelt“ im Fitnessstudio" },
  },
  {
    slug: "trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore",
    title: "Trampoline, Ninja Park oder Laser Tag? So wählen Sie umsatzstarke FEC-Attraktionen",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/sale-zabaw-projekty-3d/ps-pa004.webp", width: 1920, height: 1080, alt: "3D-Visualisierung des Projekts Spielraum im Hotel – Vulkan" },
  },
  {
    slug: "jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych",
    title: "Wie plant man ein profitables Family Entertainment Center? 10 Schlüsselelemente",
    excerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/how-to-open-new-fec.webp", width: 1820, height: 1365, alt: "" },
  },
  {
    slug: "audyt-sali-zabaw-przed-serwisem",
    title: "Indoor-Spielplatz-Audit vor dem Service nach EN 1176 und EN 1177 und warum ein Indoor-Spielplatz-Audit auch eine Chance ist, Ihre Anlage weiterzuentwickeln",
    excerpt: "Ein Indoor-Spielplatz-Audit und Sicherheitszertifizierungen für Indoor-Spielplätze, Soft-Play-Bereiche und Trampolinparks sind nicht nur eine Anforderung der Normen EN 1176 und EN 1177. Vor allem sind sie Teil eines bewussten, professionellen Managements",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/audit-soft-play.webp", width: 891, height: 668, alt: "" },
  },
  {
    slug: "sala-zabaw-w-hotelu",
    title: "Spielzimmer im Hotel: Wie Sie eine Spielzone planen und schaffen, die das Geschäft wirklich verändert",
    excerpt: "Es gibt Entscheidungen im Hotelbetrieb, die auf den ersten Blick klein wirken und sich später als wegweisend erweisen. Ein gut gestaltetes Spielzimmer im Hotel, sinnvoll in die Räumlichkeiten integriert, gehört",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/soft-play.webp", width: 1600, height: 1200, alt: "" },
  },
  {
    slug: "jak-zaplanowac-family-entertainment-center",
    title: "Wie Sie ein Family Entertainment Center (FEC) planen: 7 Schlüsselfragen vor Ihrem FEC Projekt",
    excerpt: "Der Aufbau eines Family Entertainment Centers ist weit mehr als die Umsetzung eines Projekts. Vor allem ist es eine bewusste Entscheidung, sich vollständig auf einen konkreten Standort einzulassen. Das bedeutet",
    category: "Indoor-Spielplätze",
    image: { src: "/images/play-magazine/how-to-open-new-fec.webp", width: 1820, height: 1365, alt: "" },
  },
];

export const postHref = (p: Post) => pages[p.slug as PageKey]?.path ?? "/de/";

export const totalPages = () => Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

export const postsForPage = (page: number) =>
  posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

export const pagePath = (page: number) =>
  page <= 1 ? magazinePage.path : `${magazinePage.path}page/${page}/`;

/* ---------- Archiwum kategorii „Indoor-Spielplätze” ({categoryBasePath}) ---------- */

export const categoryName = "Indoor-Spielplätze";
export const categoryBasePath = pages["category-wewnetrzne-place-zabaw"]!.path;
export const categoryPosts = () => posts.filter((p) => p.category === categoryName);
export const categoryTotalPages = () => Math.max(1, Math.ceil(categoryPosts().length / POSTS_PER_PAGE));
export const categoryPagePath = (page: number) => (page <= 1 ? categoryBasePath : `${categoryBasePath}page/${page}/`);
