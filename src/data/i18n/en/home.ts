/** Home (/en/) – dane sekcji z oryginału en (WordPress/Elementor). */

import { posts, postHref } from "@/data/i18n/en/magazine";
import { projects as projects3d, type Project } from "@/data/i18n/en/sale-zabaw-projekty-3d";
import { pages } from "./pages";

export const heroImage = "/images/home/hero.webp";
export const heroVideo = "/video/animacja-hero.mp4";

/* ---------- Projekty (wtyczka IPC Projects w trybie slider) ---------- */

// Projekty, których nie ma na pierwszej stronie katalogu Projekty 3D (dane z kart wtyczki w wersji en – jak w katalogu en).
const extraProjects: Project[] = [
  {
    id: "3530",
    title: "Indoor Playground in a Gym",
    code: "PM-PA007",
    image: "/images/sale-zabaw-projekty-3d/pm-pa007.webp",
    category: "soft-play",
    description:
      "The gym indoor playground – Underwater World – is a compact play zone for younger and older children, designed specifically for fitness clubs and gyms. This solution allows parents to…",
    price: "15 677,00 €",
    length: 7.32,
    width: 3.66,
    height: 3.5,
    age: "Age:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-podwodny-swiat-w-silowni"]!.path,
  },
  {
    id: "3500",
    title: "Indoor Playground in a Restaurant",
    code: "PM-PA004",
    image: "/images/sale-zabaw-projekty-3d/pm-pa004.webp",
    category: "soft-play",
    description:
      "The “Kids’ World” indoor playground is a sample concept we proposed that fits perfectly as an indoor playground in a restaurant. This translates into a deliberate increase in visits from…",
    price: "18 883,00 €",
    length: 7.32,
    width: 4.88,
    height: 3,
    age: "Age:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-dzieciecy-swiat-w-restauracji"]!.path,
  },
  {
    id: "3513",
    title: "Indoor Playground in a Bowling Alley",
    code: "PM-PA005",
    image: "/images/sale-zabaw-projekty-3d/pm-pa005.webp",
    category: "soft-play",
    description:
      "An indoor playground in a bowling alley is a multi-level structure with soft finishing, designed for bowling alleys and entertainment venues where young children need a safe, engaging play zone…",
    price: "19 982,00 €",
    length: 7.32,
    width: 6.1,
    height: 3,
    age: "Age:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-w-kregielni-niebieska-zabawa"]!.path,
  },
  {
    id: "3333",
    title: "Indoor playground in a hotel",
    code: "PM-PA001",
    image: "/images/sale-zabaw-projekty-3d/pm-pa001.webp",
    category: "soft-play",
    description:
      "An indoor playground in a hotel is a colorful, multi-level play area designed as a separate hotel room dedicated to children of different ages. The project combines a zone with…",
    price: "22 673,00 €",
    length: 6.1,
    width: 8.54,
    height: 3,
    age: "Age:4+",
    badges: [],
    fullDescUrl: pages["wewnetrzny-plac-zabaw-w-hotelu"]!.path,
  },
];

// Wszystkie 13 produktów (9 ze slidera WP + 4 tylko z katalogu), od najtańszego – życzenie klienta z 3.12.2026.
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

/* ---------- Przykładowe aranżacje ---------- */

export type ArrangementScale = "s" | "m" | "xl";

export const arrangementImages: Record<ArrangementScale, string> = {
  s: "/images/home/aranzacja-s.webp",
  m: "/images/home/aranzacja-m.webp",
  xl: "/images/home/aranzacja-xl.webp",
};

/* ---------- Proces współpracy ---------- */

export type StepIcon = "chart" | "ruler" | "handshake" | "box" | "wrench" | "rocket";

export const steps: { label: string; title: string; text: string; icon: StepIcon }[] = [
  {
    label: "Step 1",
    title: "Audit and business goals",
    text: "A quick review of the venue and priorities. Within 48 hours, initial numbers and recommendations are possible, tailored to a hotel, FEC, shopping mall, restaurant, or another location.",
    icon: "chart",
  },
  {
    label: "Step 2",
    title: "3D concept and options",
    text: "We present options in different sizes and budgets based on your guidance. Clearly: what a building upgrade gives you, where you can save, how it affects guest reviews, and future ready proposals.",
    icon: "ruler",
  },
  {
    label: "Step 3",
    title: "Transparent pricing and timeline",
    text: "A detailed cost estimate with no hidden items. Option to phase the investment (for example soft play now, trampolines later). Safeguards and clear deadlines in the contract.",
    icon: "handshake",
  },
  {
    label: "Step 4",
    title: "Production and quality control",
    text: "Full responsibility on our side: materials, testing, compliance with standards. Updates on progress status and production photos on request.",
    icon: "box",
  },
  {
    label: "Step 5",
    title: "Installation, handover, and training",
    text: "We coordinate transport and installation. Handover, safety certificates, documentation, and staff training.",
    icon: "wrench",
  },
  {
    label: "Step 6",
    title: "Support and venue growth",
    text: "Service, upgrades, and new modules. We proactively propose updates in line with market standards so the venue is always attractive and profitable.",
    icon: "rocket",
  },
];

/* ---------- FAQ ---------- */

export const faq: { question: string; answer: string }[] = [
  {
    question: "Will the investment pay back quickly?",
    answer: "Already at the audit stage, we help you work through ROI calculations and provide options. You decide based on numbers, not guesses.",
  },
  {
    question: "How do I control costs?",
    answer: "Pricing is transparent, with no hidden fees. The contract locks price changes, and we define service terms upfront.",
  },
  {
    question: "Will installation disrupt an operating venue?",
    answer:
      "We agree on feasible installation windows and plan transport to avoid disrupting your day to day business, and we aim to complete installation as quickly as possible.",
  },
  {
    question: "What about safety and standards?",
    answer: "Every project meets EN 1176/1177 standards and includes full documentation required for handover.",
  },
  {
    question: "What does post launch support look like?",
    answer:
      "After installation we provide service, upgrades, and the option to expand the structure. This keeps your investment safe, modern, and ready for further growth.",
  },
  {
    question: "What if I have a small space or a limited budget?",
    answer: "We design modules from 30 m² and offer an option to phase the investment. Even a small zone can become your business advantage.",
  },
];

/* ---------- Opinie ---------- */

export const testimonials: { quote: string; author: string }[] = [
  {
    quote:
      "“Working with Indoor Play Concept completely transformed our venue. The team approached the task professionally, understanding our needs and the issues with the park’s previous layout from the very beginning. Thanks to the modernization, we gained new, safe, and attractive zones for both younger and older children. The interactive games and the electronic sports court attract customers and make guests spend more time with us. This not only improved visitor satisfaction, but also significantly increased our competitiveness in the market. Indoor Play Concept is a partner that truly knows how to combine safety, modern solutions, and a business minded approach to investment.”",
    author: "Maxence, FEC owner",
  },
  {
    quote:
      "“The decision to create a children’s corner with Indoor Play Concept was spot on. Thanks to this solution, our youngest guests have a safe and engaging place to play, while parents can comfortably enjoy their meal. We noticed a clear increase in the number of families visiting the restaurant and a longer time spent by guests at the tables. The IPC team worked efficiently and professionally, from design through installation. It is an investment that not only improved customer comfort, but also translated into real growth for our business.”",
    author: "Maciek, restaurant owner",
  },
  {
    quote:
      "“Indoor Play Concept created an intimate children’s play area for us in a separate room next to our operating wedding hall. This solution proved to be a major advantage for our hotel: parents can enjoy the celebration, and children have a safe, modern, and attractive space to play. Guests are delighted, and we have noticed that they increasingly choose our venue precisely because of this added value. The team’s professionalism, attention to detail, and complete understanding of the hospitality industry’s needs mean we can wholeheartedly recommend Indoor Play Concept as a partner for creating solutions like this.”",
    author: "Marta, hotel owner",
  },
];

/* ---------- Play Magazine (6 najnowszych wpisów, pełnowymiarowe miniatury) ---------- */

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
  href: postHref(p),
  title: p.title,
  image: magazineImages[p.slug] ?? { src: p.image.src, width: p.image.width, height: p.image.height },
}));

/* ---------- O nas ---------- */

// Ten sam plik co w PL (przycięty kadr miniatury Elementora).
export const aboutImage = {
  src: "/images/home/zespol-indoor-play-concept.webp",
  alt: "Indoor Play Concept Team2",
};

export const aboutChecks = [
  "Compliance with EN 1176/1177 and support during handover.",
  "Options and a transparent cost scope, decisions based on numbers.",
  "Modular systems, easy servicing, and availability of spare parts.",
];

export const aboutStats: { value: string; label: string }[] = [
  { value: "150+", label: "installed venues" },
  { value: "6–10 weeks", label: "typical implementation time" },
  { value: "9.1", label: "NPS" },
  { value: "2 years", label: "Warranty" },
];

/* ---------- Kontakt ---------- */

// Animowany nagłówek (Elementor "animated headline", efekt pisania) – kolejne frazy.
export const headlinePhrases = [
  "Projects tailored to your space",
  "Clear and competitive pricing",
  "Full control over your investment budget",
  "Your strategy, our priority!",
  "Top quality certified materials",
  "Safe structures compliant with European standards",
  "Manufacturing in Europe, a guarantee of quality",
];

export type ContactBoxIcon = "phone" | "whatsapp" | "marker" | "envelope";

export const contactBoxes: { icon: ContactBoxIcon; label: string; href: string }[] = [
  { icon: "phone", label: "+48 663 960 969", href: "tel:+48663960969" },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0",
  },
  { icon: "marker", label: "Stalowa Wola", href: "https://share.google/9LLCg0JqwqbVulE1v" },
  { icon: "envelope", label: "HELLO@INDOORPLAYCONCEPT.COM", href: "mailto:HELLO@INDOORPLAYCONCEPT.COM" },
];

export const mapEmbed = {
  src: "https://maps.google.com/maps?q=Aleje%20Jana%20Paw%C5%82a%20II%2013%2F220A%2C%2037-450%20Stalowa%20Wola%2C%20Indoor%20Play%20Concept&t=m&z=17&output=embed&iwloc=near",
  title: "Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Indoor Play Concept",
};
