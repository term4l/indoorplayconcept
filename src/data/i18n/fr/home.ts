/** Accueil (/fr/) – dane sekcji z oryginału fr (WordPress/Elementor). */

import { posts, postHref } from "@/data/i18n/fr/magazine";
import { projects as projects3d, type Project } from "@/data/i18n/fr/sale-zabaw-projekty-3d";
import { pages } from "./pages";

export const heroImage = "/images/home/hero.webp";
export const heroVideo = "/video/animacja-hero.mp4";

/* ---------- Projekty (wtyczka IPC Projects w trybie slider) ---------- */

// Projekty, których nie ma na pierwszej stronie katalogu Projekty 3D (dane kart z katalogu fr – ajax wtyczki IPC Projects).
const extraProjects: Project[] = [
  {
    id: "3530",
    title: "Aire de jeux intérieure dans une salle de sport",
    code: "PM-PA007",
    image: "/images/sale-zabaw-projekty-3d/pm-pa007.webp",
    category: "soft-play",
    description:
      "L’aire de jeux intérieure dans une salle de sport – Monde Sous-marin – est une zone de jeu compacte pour les enfants plus jeunes comme plus âgés, conçue spécialement pour…",
    price: "15 677,00 €",
    length: 7.32,
    width: 3.66,
    height: 3.5,
    age: "Âge:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-podwodny-swiat-w-silowni"]!.path,
  },
  {
    id: "3500",
    title: "Aire de jeux intérieure dans un restaurant",
    code: "PM-PA004",
    image: "/images/sale-zabaw-projekty-3d/pm-pa004.webp",
    category: "soft-play",
    description:
      "L’aire de jeux intérieure « Monde des Enfants » est un concept d’exemple que nous avons proposé et qui s’intègre parfaitement comme aire de jeux intérieure dans un restaurant. Cela…",
    price: "18 883,00 €",
    length: 7.32,
    width: 4.88,
    height: 3,
    age: "Âge:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-dzieciecy-swiat-w-restauracji"]!.path,
  },
  {
    id: "3513",
    title: "Aire de jeux intérieure dans un bowling",
    code: "PM-PA005",
    image: "/images/sale-zabaw-projekty-3d/pm-pa005.webp",
    category: "soft-play",
    description:
      "Une aire de jeux intérieure dans un bowling est une structure à plusieurs niveaux avec une finition souple, conçue pour les bowls et les lieux de divertissement où les plus…",
    price: "19 982,00 €",
    length: 7.32,
    width: 6.1,
    height: 3,
    age: "Âge:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-w-kregielni-niebieska-zabawa"]!.path,
  },
  {
    id: "3333",
    title: "Aire de jeux intérieure dans un hôtel",
    code: "PM-PA001",
    image: "/images/sale-zabaw-projekty-3d/pm-pa001.webp",
    category: "soft-play",
    description:
      "Une aire de jeux intérieure dans un hôtel est un espace de jeu coloré et à plusieurs niveaux, conçu comme une salle distincte au sein de l’établissement, destinée aux enfants…",
    price: "22 673,00 €",
    length: 6.1,
    width: 8.54,
    height: 3,
    age: "Âge:4+",
    badges: [],
    fullDescUrl: pages["wewnetrzny-plac-zabaw-w-hotelu"]!.path,
  },
];

// Wszystkie 13 produktów (9 ze slidera WP + 4 tylko z katalogu), od najtańszego – jak w wersji PL.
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

/* ---------- Exemples d’aménagements ---------- */

export type ArrangementScale = "s" | "m" | "xl";

export const arrangementImages: Record<ArrangementScale, string> = {
  s: "/images/home/aranzacja-s.webp",
  m: "/images/home/aranzacja-m.webp",
  xl: "/images/home/aranzacja-xl.webp",
};

/* ---------- Processus de collaboration ---------- */

export type StepIcon = "chart" | "ruler" | "handshake" | "box" | "wrench" | "rocket";

export const steps: { label: string; title: string; text: string; icon: StepIcon }[] = [
  {
    label: "Étape 1",
    title: "Audit et objectifs business",
    text: "Un examen rapide du lieu et des priorités. Sous 48 heures, des premiers chiffres et recommandations sont possibles, adaptés à un hôtel, un FEC, un centre commercial, un restaurant ou un autre site. Le tout cadré par un fabricant de parcs de jeux intérieurs.",
    icon: "chart",
  },
  {
    label: "Étape 2",
    title: "Concept 3D et options",
    text: "Nous présentons des options de différentes tailles et budgets selon vos indications. Clairement : ce qu’apporte une mise à niveau du bâtiment, où économiser, l’impact sur les avis clients et des propositions prêtes pour l’avenir. Un fabricant de parcs de jeux intérieurs vous aide à décider sur des critères concrets.",
    icon: "ruler",
  },
  {
    label: "Étape 3",
    title: "Prix transparents et calendrier",
    text: "Un chiffrage détaillé sans postes cachés. Possibilité de phaser l’investissement (par exemple soft play maintenant, trampolines ensuite). Des garanties et des délais clairs dans le contrat. Un fabricant de parcs de jeux intérieurs sécurise le périmètre.",
    icon: "handshake",
  },
  {
    label: "Étape 4",
    title: "Production et contrôle qualité",
    text: "Responsabilité complète de notre côté : matériaux, tests, conformité aux normes. Mise à jour de l’avancement et photos de production sur demande. Un fabricant de parcs de jeux intérieurs s’engage sur la qualité.",
    icon: "box",
  },
  {
    label: "Étape 5",
    title: "Installation, réception et formation",
    text: "Nous coordonnons le transport et l’installation. Réception, certificats de sécurité, documentation et formation du personnel. Le tout assuré par un fabricant de parcs de jeux intérieurs.",
    icon: "wrench",
  },
  {
    label: "Étape 6",
    title: "Support et développement du lieu",
    text: "Service, upgrades et nouveaux modules. Nous proposons proactivement des mises à jour alignées sur les standards du marché, afin que le lieu reste toujours attractif et rentable. Un fabricant de parcs de jeux intérieurs accompagne la croissance.",
    icon: "rocket",
  },
];

/* ---------- FAQ ---------- */

export const faq: { question: string; answer: string }[] = [
  {
    question: "L’investissement sera-t-il rapidement rentabilisé ?",
    answer: "Dès la phase d’audit, nous vous aidons à travailler les calculs de ROI et à comparer des options. Vous décidez sur des chiffres, pas sur des suppositions, avec un fabricant de parcs de jeux intérieurs.",
  },
  {
    question: "Comment contrôler les coûts ?",
    answer: "La tarification est transparente, sans frais cachés. Le contrat encadre les variations de prix et nous définissons les conditions de service dès le départ. Un fabricant de parcs de jeux intérieurs protège votre budget.",
  },
  {
    question: "L’installation va-t-elle perturber un site en activité ?",
    answer:
      "Nous convenons de créneaux d’installation réalistes et planifions le transport pour éviter de perturber votre activité au quotidien, avec l’objectif de terminer le plus vite possible. Un fabricant de parcs de jeux intérieurs organise l’intervention avec méthode.",
  },
  {
    question: "Et la sécurité et les normes ?",
    answer: "Chaque projet respecte les normes EN 1176/1177 et inclut toute la documentation nécessaire à la réception. C’est un standard d’un fabricant de parcs de jeux intérieurs sérieux.",
  },
  {
    question: "À quoi ressemble l’accompagnement après ouverture ?",
    answer:
      "Après l’installation, nous proposons service, upgrades et possibilité d’extension de la structure. Votre investissement reste sûr, moderne et prêt pour une croissance future, avec un fabricant de parcs de jeux intérieurs.",
  },
  {
    question: "Et si j’ai peu d’espace ou un budget limité ?",
    answer: "Nous concevons des modules dès 30 m² et proposons la possibilité de phaser l’investissement. Même une petite zone peut devenir un avantage business, grâce à un fabricant de parcs de jeux intérieurs.",
  },
];

/* ---------- Avis ---------- */

export const testimonials: { quote: string; author: string }[] = [
  {
    quote:
      "« La collaboration avec Indoor Play Concept a complètement transformé notre établissement. L’équipe a abordé la mission avec professionnalisme, en comprenant dès le début nos besoins et les problèmes liés à l’ancienne configuration du parc. Grâce à la modernisation, nous avons obtenu de nouvelles zones, sûres et attractives, pour les enfants plus jeunes comme pour les plus âgés. Les jeux interactifs et le terrain de sport avec électronique attirent les clients et font que les visiteurs passent plus de temps chez nous. Cela a non seulement amélioré la satisfaction, mais a aussi fortement renforcé notre compétitivité sur le marché. Indoor Play Concept est un partenaire qui sait vraiment combiner sécurité, modernité et approche business de l’investissement, comme on l’attend d’un fabricant de parcs de jeux intérieurs. »",
    author: "Maxence — propriétaire de FEC",
  },
  {
    quote:
      "« La décision de créer un coin enfants avec Indoor Play Concept a été un vrai succès. Grâce à cette solution, nos plus jeunes clients disposent d’un espace de jeu sûr et intéressant, tandis que les parents peuvent savourer leur repas en toute tranquillité. Nous avons constaté une nette augmentation du nombre de familles fréquentant le restaurant et un allongement du temps passé à table. L’équipe IPC a travaillé efficacement et professionnellement, de la conception à l’installation. C’est un investissement qui a non seulement amélioré le confort des clients, mais a aussi contribué concrètement au développement de notre activité, avec le soutien d’un fabricant de parcs de jeux intérieurs. »",
    author: "Maciek — propriétaire de restaurant",
  },
  {
    quote:
      "« Indoor Play Concept a créé pour nous une zone de jeux intime pour enfants, dans une salle séparée à côté de notre salle de mariage en activité. Cette solution s’est révélée être un atout majeur pour notre hôtel : les parents peuvent profiter de la célébration et les enfants disposent d’un espace de jeu sûr, moderne et attractif. Les clients sont ravis et nous avons remarqué qu’ils choisissent de plus en plus notre établissement précisément pour cette valeur ajoutée. Le professionnalisme de l’équipe, l’attention aux détails et la parfaite compréhension des besoins de l’hôtellerie nous amènent à recommander Indoor Play Concept sans hésiter comme partenaire, à l’image d’un fabricant de parcs de jeux intérieurs de confiance. »",
    author: "Marta — propriétaire d’hôtel",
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

/* ---------- À propos de nous ---------- */

// Ten sam plik co w PL (przycięty kadr miniatury Elementora).
export const aboutImage = {
  src: "/images/home/zespol-indoor-play-concept.webp",
  alt: "Indoor Play Concept Team2",
};

export const aboutChecks = [
  "Conformité EN 1176/1177 et accompagnement lors de la réception.",
  "Variantes et périmètre de coûts transparent, décisions basées sur les chiffres.",
  "Systèmes modulaires, maintenance facilitée et disponibilité des pièces détachées.",
];

export const aboutStats: { value: string; label: string }[] = [
  { value: "150+", label: "sites installés" },
  { value: "6-10 semaines", label: "délai de mise en œuvre typique" },
  { value: "9.1", label: "NPS" },
  { value: "2 ans", label: "Garantie" },
];

/* ---------- Contact ---------- */

// Animowany nagłówek (Elementor "animated headline", efekt pisania) – kolejne frazy.
export const headlinePhrases = [
  "Projets adaptés à votre espace",
  "Des prix transparents et compétitifs",
  "Contrôle total du budget d’investissement",
  "Votre stratégie est notre priorité !",
  "Des matériaux certifiés de la plus haute qualité",
  "Des structures sûres, conformes aux normes européennes",
  "Production en Europe, gage de qualité",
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
