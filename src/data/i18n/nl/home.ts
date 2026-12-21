/** Strona główna (/nl/) – dane sekcji 1:1 z oryginału nl (patrz uwagi/braki/nl-firmowe.md). */

import type { PageKey } from "@/data/pages";
import { posts } from "@/data/i18n/nl/magazine";
import { projects as projects3d, type Project } from "@/data/i18n/nl/sale-zabaw-projekty-3d";
import { pages } from "./pages";

const path = (key: PageKey) => pages[key]!.path;

export const heroImage = "/images/home/hero.webp";
export const heroVideo = "/video/animacja-hero.mp4";

/* ---------- Projekty (wtyczka IPC Projects w trybie slider) ---------- */

// Projekty, których nie ma na pierwszej stronie katalogu Projekty 3D (karty ładowane AJAX-em – dane ze stron produktów nl).
const extraProjects: Project[] = [
  {
    id: "3530",
    title: "Indoor speelruimte in een sportschool",
    code: "PM-PA007",
    image: "/images/sale-zabaw-projekty-3d/pm-pa007.webp",
    category: "soft-play",
    description:
      "De indoor speelruimte in de sportschool – Onderwaterwereld – is een compacte speelzone voor jongere en oudere kinderen, speciaal ontworpen voor fitnessclubs en sportscholen. Deze oplossing maakt het mogelijk dat ouders comfortabel kunnen trainen, terwijl kinderen veilig en betrokken spelen in een afgebakende ruimte.",
    price: "15 677,00 €",
    length: 7.32,
    width: 3.66,
    height: 3.5,
    age: "Leeftijd:3+",
    badges: [],
    fullDescUrl: path("malpi-gaj-podwodny-swiat-w-silowni"),
  },
  {
    id: "3500",
    title: "Indoor speelruimte in een restaurant",
    code: "PM-PA004",
    image: "/images/sale-zabaw-projekty-3d/pm-pa004.webp",
    category: "soft-play",
    description:
      "De “Kinderwereld”-indoor speelruimte is een voorbeeldconcept dat wij hebben voorgesteld en dat perfect past als indoor speelruimte in een restaurant. Dit leidt tot een bewuste toename van het aantal bezoeken van gezinnen met kinderen.",
    price: "18 883,00 €",
    length: 7.32,
    width: 4.88,
    height: 3,
    age: "Leeftijd:3+",
    badges: [],
    fullDescUrl: path("malpi-gaj-dzieciecy-swiat-w-restauracji"),
  },
  {
    id: "3513",
    title: "Indoor speelruimte in een bowlingcentrum",
    code: "PM-PA005",
    image: "/images/sale-zabaw-projekty-3d/pm-pa005.webp",
    category: "soft-play",
    description:
      "Een indoor speelruimte in een bowlingcentrum is een speelconstructie met meerdere niveaus en een zachte afwerking, ontworpen voor bowlingcentra en entertainmentlocaties waar jonge kinderen een veilige en aantrekkelijke speelzone nodig hebben terwijl volwassenen wachten of aan het spelen zijn.",
    price: "19 982,00 €",
    length: 7.32,
    width: 6.1,
    height: 3,
    age: "Leeftijd:3+",
    badges: [],
    fullDescUrl: path("malpi-gaj-w-kregielni-niebieska-zabawa"),
  },
  {
    id: "3333",
    title: "Indoor speelruimte in een hotel",
    code: "PM-PA001",
    image: "/images/sale-zabaw-projekty-3d/pm-pa001.webp",
    category: "soft-play",
    description:
      "Een indoor speelruimte in een hotel is een kleurrijke speelomgeving met meerdere niveaus, ontworpen als een aparte hotelruimte voor kinderen van verschillende leeftijden. Het concept combineert een zone met een uitgebreide speelconstructie en zorgt voor actief speelplezier, sociale interactie en een efficiënt gebruik van de binnenruimte van het hotel.",
    price: "22 673,00 €",
    length: 6.1,
    width: 8.54,
    height: 3,
    age: "Leeftijd:4+",
    badges: [],
    fullDescUrl: path("wewnetrzny-plac-zabaw-w-hotelu"),
  },
];

// Wszystkie 13 produktów (kolejność jak w PL).
const HOME_PROJECT_CODES = [
  "PM-PA011",
  "PM-PA007",
  "PM-PA004",
  "PM-PA005",
  "PM-PA001",
  "PS-PA002",
  "PS-PA004",
  "PD-PA001",
  "PS-PA017",
  "PS-PA001",
  "PS-PA007",
  "PD-PA002",
  "PD-PA003",
];

const byCode = new Map([...projects3d, ...extraProjects].map((p) => [p.code, p]));

export const homeProjects: Project[] = HOME_PROJECT_CODES.map((code) => byCode.get(code)).filter(
  (p): p is Project => Boolean(p),
);

/* ---------- Voorbeeldindelingen ---------- */

export type ArrangementScale = "s" | "m" | "xl";

export const arrangementImages: Record<ArrangementScale, string> = {
  s: "/images/home/aranzacja-s.webp",
  m: "/images/home/aranzacja-m.webp",
  xl: "/images/home/aranzacja-xl.webp",
};

/* ---------- Samenwerkingsproces ---------- */

export type StepIcon = "chart" | "ruler" | "handshake" | "box" | "wrench" | "rocket";

export const steps: { label: string; title: string; text: string; icon: StepIcon }[] = [
  {
    label: "Stap 1",
    title: "Audit en bedrijfsdoelen",
    text: "Een snelle beoordeling van de locatie en prioriteiten. Binnen 48 uur zijn eerste cijfers en aanbevelingen mogelijk, afgestemd op een hotel, FEC, winkelcentrum, restaurant of een andere locatie. Als fabrikant van indoor speeltuinen leveren we dit praktisch en onderbouwd.",
    icon: "chart",
  },
  {
    label: "Stap 2",
    title: "3D concept en opties",
    text: "We presenteren opties in verschillende groottes en budgetten op basis van jouw input. Helder: wat een gebouwupgrade oplevert, waar je kunt besparen, hoe dit reviews beïnvloedt en toekomstbestendige voorstellen. Een fabrikant van indoor speeltuinen maakt de impact inzichtelijk.",
    icon: "ruler",
  },
  {
    label: "Stap 3",
    title: "Transparante prijsstelling en planning",
    text: "Een gedetailleerde kostenraming zonder verborgen posten. Optie om de investering te faseren (bijvoorbeeld softplay nu, trampolines later). Waarborgen en duidelijke deadlines in het contract. Als fabrikant van indoor speeltuinen houden we scope en kosten strak.",
    icon: "handshake",
  },
  {
    label: "Stap 4",
    title: "Productie en kwaliteitscontrole",
    text: "Volledige verantwoordelijkheid aan onze kant: materialen, testen, naleving van normen. Updates over voortgang en productiefoto’s op verzoek. Een fabrikant van indoor speeltuinen bewaakt kwaliteit en traceerbaarheid.",
    icon: "box",
  },
  {
    label: "Stap 5",
    title: "Installatie, oplevering en training",
    text: "We coördineren transport en installatie. Oplevering, veiligheidscertificaten, documentatie en training van personeel.",
    icon: "wrench",
  },
  {
    label: "Stap 6",
    title: "Support en groei van de locatie",
    text: "Service, upgrades en nieuwe modules. We stellen proactief updates voor volgens marktstandaarden, zodat de locatie altijd aantrekkelijk en rendabel blijft. Dit is onderdeel van onze aanpak als fabrikant van indoor speeltuinen.",
    icon: "rocket",
  },
];

/* ---------- FAQ ---------- */

export const faq: { question: string; answer: string }[] = [
  {
    question: "Verdient de investering zich snel terug?",
    answer: "Al in de auditfase helpen we je met ROI berekeningen en bieden we opties. Jij beslist op basis van cijfers, niet op basis van aannames. Als fabrikant van indoor speeltuinen maken we dit meetbaar.",
  },
  {
    question: "Hoe houd ik de kosten onder controle?",
    answer: "De prijsstelling is transparant, zonder verborgen kosten. Het contract beperkt prijswijzigingen en we leggen servicetermijnen vooraf vast.",
  },
  {
    question: "Verstoort de installatie een draaiende locatie?",
    answer:
      "We spreken haalbare installatievensters af en plannen transport om je dagelijkse operatie niet te verstoren, en we streven ernaar de installatie zo snel mogelijk af te ronden. Een fabrikant van indoor speeltuinen plant dit strak.",
  },
  {
    question: "Hoe zit het met veiligheid en normen?",
    answer: "Elk project voldoet aan EN 1176/1177 en bevat de volledige documentatie die nodig is voor oplevering. Dit hoort bij een betrouwbare fabrikant van indoor speeltuinen.",
  },
  {
    question: "Hoe ziet support na de opening eruit?",
    answer:
      "Na installatie bieden we service, upgrades en de optie om de structuur uit te breiden. Zo blijft je investering veilig, modern en klaar voor verdere groei, ondersteund door een fabrikant van indoor speeltuinen.",
  },
  {
    question: "Wat als ik weinig ruimte heb of een beperkt budget?",
    answer: "We ontwerpen modules vanaf 30 m² en bieden de optie om de investering te faseren. Zelfs een kleine zone kan jouw zakelijke voordeel worden. Als fabrikant van indoor speeltuinen maken we dit haalbaar.",
  },
];

/* ---------- Klantbeoordelingen ---------- */

export const testimonials: { quote: string; author: string }[] = [
  {
    quote:
      "“Samenwerken met Indoor Play Concept heeft onze locatie volledig veranderd. Het team pakte de opdracht professioneel aan en begreep vanaf het begin onze behoeften en de problemen van de vorige indeling. Dankzij de modernisering kregen we nieuwe, veilige en aantrekkelijke zones voor zowel jongere als oudere kinderen. De interactieve games en het elektronische sportcourt trekken klanten aan en zorgen dat gasten langer blijven. Dit verbeterde niet alleen de tevredenheid, maar vergrootte ook onze concurrentiekracht. Indoor Play Concept is een partner die echt weet hoe je veiligheid, moderne oplossingen en een zakelijke aanpak combineert, zoals je verwacht van een fabrikant van indoor speeltuinen.”",
    author: "Maxence, FEC eigenaar",
  },
  {
    quote:
      "“De keuze om met Indoor Play Concept een kinderhoek te creëren was precies goed. Dankzij deze oplossing hebben onze jongste gasten een veilige en boeiende plek om te spelen, terwijl ouders rustig van hun maaltijd kunnen genieten. We zagen een duidelijke toename van het aantal gezinnen en een langere tijd aan tafel. Het IPC team werkte efficiënt en professioneel, van ontwerp tot installatie. Het is een investering die niet alleen het comfort verbeterde, maar ook zorgde voor echte groei van ons bedrijf, met de ondersteuning van een fabrikant van indoor speeltuinen.”",
    author: "Maciek, restauranteigenaar",
  },
  {
    quote:
      "“Indoor Play Concept creëerde voor ons een intieme kinderspeelruimte in een aparte kamer naast onze draaiende feestzaal. Dit bleek een groot voordeel voor ons hotel: ouders kunnen van het feest genieten en kinderen hebben een veilige, moderne en aantrekkelijke plek om te spelen. Gasten zijn enthousiast en we merken dat ze ons juist vaker kiezen door deze meerwaarde. De professionaliteit, aandacht voor detail en het begrip van de hospitality sector maken dat we Indoor Play Concept van harte aanbevelen als partner, zoals je verwacht van een fabrikant van indoor speeltuinen.”",
    author: "Marta, hoteleigenaar",
  },
];

/* ---------- Play Magazine (6 najnowszych wpisów, pełnowymiarowe miniatury – te same pliki co PL) ---------- */

const magazineImages: Record<string, { src: string; width: number; height: number }> = {
  "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze": { src: "/images/play-magazine/soft-play.webp", width: 1600, height: 1200 },
  "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie": {
    src: "/images/play-magazine/zespol-indoor-play-concept.webp",
    width: 1709,
    height: 961,
  },
  "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego": {
    src: "/images/serwis-sal-zabaw/hero.webp",
    width: 1920,
    height: 1080,
  },
  "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i": {
    src: "/images/przebudowa/hero.webp",
    width: 1920,
    height: 1080,
  },
  "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow": {
    src: "/images/play-magazine/marketing-sali-zabaw.avif",
    width: 2400,
    height: 1597,
  },
  "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy": { src: "/images/sale-zabaw-projekty-3d/hero.webp", width: 2560, height: 1440 },
};

export const magazinePosts = posts.slice(0, 6).map((p) => ({
  href: path(p.slug as PageKey),
  title: p.title,
  image: magazineImages[p.slug] ?? { src: p.image.src, width: p.image.width, height: p.image.height },
}));

/* ---------- Over ons ---------- */

export const aboutImage = {
  src: "/images/home/zespol-indoor-play-concept.webp",
  alt: "Indoor Play Concept Team2",
};

export const aboutChecks = [
  "Naleving van EN 1176/1177 en ondersteuning bij oplevering.",
  "Opties en een transparante kosten scope, beslissingen gebaseerd op cijfers.",
  "Modulaire systemen, eenvoudig onderhoud en beschikbaarheid van reserveonderdelen.",
];

export const aboutStats: { value: string; label: string }[] = [
  { value: "150+", label: "gerealiseerde locaties" },
  { value: "6-10 weken", label: "typische doorlooptijd" },
  { value: "9.1", label: "NPS" },
  { value: "2 jaar", label: "Garantie" },
];

/* ---------- Contact ---------- */

// Animowany nagłówek (Elementor "animated headline", efekt pisania) – kolejne frazy.
export const headlinePhrases = [
  "Projecten afgestemd op jouw ruimte",
  "Transparante en concurrerende prijzen",
  "Volledige controle over het investeringsbudget",
  "Jouw strategie is onze prioriteit!",
  "Gecertificeerde materialen van de hoogste kwaliteit",
  "Veilige constructies conform Europese normen",
  "Productie in Europa, garantie voor kwaliteit",
];

export type ContactBoxIcon = "phone" | "whatsapp" | "marker" | "envelope";

export const contactBoxes: { icon: ContactBoxIcon; label: string; href: string }[] = [
  { icon: "phone", label: "+48 663 960 969", href: "tel:+48663960969" },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0"
  },
  { icon: "marker", label: "Stalowa Wola", href: "https://share.google/9LLCg0JqwqbVulE1v" },
  { icon: "envelope", label: "HELLO@INDOORPLAYCONCEPT.COM", href: "mailto:HELLO@INDOORPLAYCONCEPT.COM" },
];

export const mapEmbed = {
  src: "https://maps.google.com/maps?q=Aleje%20Jana%20Paw%C5%82a%20II%2013%2F220A%2C%2037-450%20Stalowa%20Wola%2C%20Indoor%20Play%20Concept&t=m&z=17&output=embed&iwloc=near",
  title: "Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Indoor Play Concept",
};
