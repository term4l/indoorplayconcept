import { pages } from "./pages";

export type { Post } from "@/data/magazine";
import type { Post } from "@/data/magazine";

export const POSTS_PER_PAGE = 10;

export const magazinePage = {
  path: pages["play-magazine"]!.path,
  title: pages["play-magazine"]!.title,
  hero: {
    kicker: "Play Magazine",
    heading: "Kennis die helpt om betere beslissingen te nemen",
    lead: "Vanuit ervaring, niet vanuit theorie. Over onderhoud, veiligheid en dagelijkse beslissingen die de duurzaamheid en kwaliteit van een locatie bepalen, ook rond de montage van indoor speeltuinen.",
    image: "/images/play-magazine/hero.webp",
    // background-position z Elementora: domyślne (lewy górny róg)
    imagePosition: "0 0",
  },
  sectionHeading: "News Magazine",
  intro: [
    "\"Play Magazine\" is ontstaan als een praktische kennisbron over het runnen en onderhouden van soft play locaties. Het richt zich op de dagelijkse taken van eigenaars en managers, van de voorbereidingen voor de opening en de organisatie van het werk tot doorlopende service, modernisering van de constructie en de montage van indoor speeltuinen wanneer het concept wordt uitgebreid.",
    "Je vindt hier informatie over technische controles, het plannen van inspecties, documentatie conform EN 1176 en EN 1177, en ook over de duurzaamheid van materialen, netheid en reparatiemethoden. We behandelen ook onderwerpen rond veiligheid, training van personeel en de dagelijkse exploitatie van de speelzone, zodat keuzes rond de montage van indoor speeltuinen de betrouwbaarheid op lange termijn ondersteunen.",
    "De artikelen gaan ook over het startmoment, hoe je een locatie voorbereidt op de opening, welke procedures je invoert, hoe je de ruimte plant en haar vanaf de eerste dag in goede staat houdt. We laten oplossingen zien die in de praktijk werken en helpen om onnodige kosten in de toekomst te vermijden, ook door na de montage van indoor speeltuinen de juiste punten te controleren.",
    "Het doel van deze plek is om technische en organisatorische kennis op één plek te ordenen, zodat elke eigenaar van een locatie eenvoudig antwoorden kan vinden op vragen over exploitatie, veiligheid en de ontwikkeling van zijn speelplaats, evenals over de montage van indoor speeltuinen.",
  ],
  contactCta: { label: "Heb je een vraag of een onderwerp voor een artikel? Laten we praten", href: pages.kontakt!.path },
};

const CATEGORY = "binnenspeeltuinen";

// Kolejność jak na liście oryginału nl (strona 1, potem /page/2/). Obrazy – te same pliki co w PL.
export const posts: Post[] = [
  {
    slug: "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze",
    title: "Samenwerken met scholen en kinderdagverblijven: zo vul je je FEC op werkdagen",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/play-magazine/soft-play.webp", width: 1600, height: 1200, alt: "" },
  },
  {
    slug: "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie",
    title: "Beheer van een binnenspeeltuin: wat bepaalt het resultaat na het eerste seizoen",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/play-magazine/zespol-indoor-play-concept.webp", width: 1709, height: 961, alt: "" },
  },
  {
    slug: "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego",
    title: "Service voor binnenspeeltuinen: procedures, materialen en documentatie voor een veilige locatie",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/serwis-sal-zabaw/hero.webp", width: 1920, height: 1080, alt: "" },
  },
  {
    slug: "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i",
    title: "Modernisering van binnenspeeltuinen: wanneer thematische en elektronische attracties toevoegen",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/przebudowa/hero.webp", width: 1920, height: 1080, alt: "" },
  },
  {
    slug: "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow",
    title: "Marketing voor binnenspeeltuinen: van concept tot terugkerende klanten",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/play-magazine/marketing-sali-zabaw.avif", width: 2400, height: 1597, alt: "" },
  },
  {
    slug: "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy",
    title: "FEC-locatie: de markt en het gebouw beoordelen voordat je tekent",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/sale-zabaw-projekty-3d/hero.webp", width: 2560, height: 1440, alt: "" },
  },
  {
    slug: "sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze",
    title: "Een binnenspeeltuin zonder schermen: hoe beweging, contact en avontuur de smartphone verslaan",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/play-magazine/m-pa007.webp", width: 1800, height: 1012, alt: "" },
  },
  {
    slug: "kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania",
    title: "Kleuren in een binnenspeeltuin: licht en materialen kiezen zonder overprikkeling",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/sale-zabaw-projekty-3d/pm-pa001.webp", width: 1920, height: 1080, alt: "3D-visualisatie van het project Indoor-speeltuin in een hotel" },
  },
  {
    slug: "branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja",
    title: "Branding voor binnenspeeltuinen: een merk creëren dat gezinnen onthouden",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/play-magazine/audit-soft-play.webp", width: 891, height: 668, alt: "" },
  },
  {
    slug: "interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez",
    title: "Interactieve attracties voor binnenspeeltuinen: meer herhaalbezoeken zonder volledige verbouwing",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/sale-zabaw-projekty-3d/pd-pa003.webp", width: 1920, height: 1080, alt: "3D-visualisatie van het project Indoor speelcentrum – Waterhaai" },
  },
  {
    slug: "model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz",
    title: "FEC-bedrijfsmodel: inkomsten opbouwen naast de kaartverkoop",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/kalkulator-roi/hero.webp", width: 2559, height: 1440, alt: "" },
  },
  {
    slug: "edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj",
    title: "Leren door te spelen: hoe een goed ontworpen speelruimte de ontwikkeling van kinderen ondersteunt",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/sale-zabaw-projekty-3d/pm-pa007.webp", width: 1920, height: 1080, alt: "3D-visualisatie van het project Indoor-speeltuin “Onderwaterwereld” in een sportschool" },
  },
  {
    slug: "trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore",
    title: "Trampolines, Ninja Park of Laser Tag? Zo kies je FEC-attracties die de omzet verhogen",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/sale-zabaw-projekty-3d/ps-pa004.webp", width: 1920, height: 1080, alt: "3D-visualisatie van het project Speelruimte in een hotel – Vulkaan" },
  },
  {
    slug: "jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych",
    title: "Hoe ontwerp je een winstgevend Family Entertainment Center? 10 kernelementen",
    excerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    category: CATEGORY,
    image: { src: "/images/play-magazine/how-to-open-new-fec.webp", width: 1820, height: 1365, alt: "" },
  },
  {
    slug: "audyt-sali-zabaw-przed-serwisem",
    title: "Audit van de indoorspeeltuin vóór service volgens EN 1176 en EN 1177 en waarom een audit van de indoorspeeltuin ook een kans is om je locatie verder te ontwikkelen",
    excerpt: "Een audit van de indoorspeeltuin en veiligheidscertificeringen voor indoor speeltuinen, softplay zones en trampolinesparken zijn niet alleen een verplichting vanuit de normen EN 1176 en EN 1177. Ze zijn vooral",
    category: CATEGORY,
    image: { src: "/images/play-magazine/audit-soft-play.webp", width: 891, height: 668, alt: "" },
  },
  {
    slug: "sala-zabaw-w-hotelu",
    title: "Speelruimte in het hotel: hoe je een speelzone plant en creëert die je business echt verandert",
    excerpt: "Er zijn beslissingen in het hotelbedrijf die op het eerste gezicht klein lijken, maar later een doorbraak blijken. Een goed ontworpen speelruimte in het hotel, slim geïntegreerd in de beschikbare",
    category: CATEGORY,
    image: { src: "/images/play-magazine/soft-play.webp", width: 1600, height: 1200, alt: "" },
  },
  {
    slug: "jak-zaplanowac-family-entertainment-center",
    title: "Hoe een Family Entertainment Center (FEC) plannen: 7 belangrijke beslissingen vóór je FEC-project",
    excerpt: "Het bouwen van een Family Entertainment Center is veel meer dan alleen een project realiseren. Het is vooral een bewuste keuze om je volledig te verbinden aan één specifieke locatie.",
    category: CATEGORY,
    image: { src: "/images/play-magazine/how-to-open-new-fec.webp", width: 1820, height: 1365, alt: "" },
  },
];

export const postHref = (p: Post) => pages[p.slug as keyof typeof pages]?.path ?? "/nl/";

export const totalPages = () => Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

export const postsForPage = (page: number) =>
  posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

export const pagePath = (page: number) =>
  page <= 1 ? magazinePage.path : `${magazinePage.path}page/${page}/`;

/* ---------- Archiwum kategorii (binnenspeeltuinen) ---------- */

export const categoryName = CATEGORY;
export const categoryBasePath = pages["category-wewnetrzne-place-zabaw"]!.path;
export const categoryPosts = () => posts.filter((p) => p.category === categoryName);
export const categoryTotalPages = () => Math.max(1, Math.ceil(categoryPosts().length / POSTS_PER_PAGE));
export const categoryPagePath = (page: number) => (page <= 1 ? categoryBasePath : `${categoryBasePath}page/${page}/`);
