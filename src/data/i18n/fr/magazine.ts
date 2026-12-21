import { pages } from "./pages";

export type { Post } from "@/data/magazine";
import type { Post } from "@/data/magazine";

export const POSTS_PER_PAGE = 10;

export const magazinePage = {
  path: pages["play-magazine"]!.path,
  title: pages["play-magazine"]!.title,
  hero: {
    kicker: "Play Magazine",
    heading: "Des connaissances qui aident à prendre de meilleures décisions",
    lead: "Issu de l’expérience, pas de la théorie. Sur la maintenance, la sécurité et les décisions du quotidien qui déterminent la durabilité et la qualité d’un site, y compris lors du montage des aires de jeux intérieures.",
    image: "/images/play-magazine/hero.webp",
    // background-position z Elementora: domyślne (lewy górny róg)
    imagePosition: "0 0",
  },
  sectionHeading: "News Magazine",
  intro: [
    "\"Play Magazine\" a été créé comme une source pratique de connaissances sur l’exploitation et la maintenance des sites de type soft play. Il se concentre sur les tâches quotidiennes des propriétaires et des managers, depuis les préparatifs d’ouverture et l’organisation du travail jusqu’au service courant, aux modernisations de la structure et au montage des aires de jeux intérieures lorsque le concept est étendu.",
    "Vous y trouverez des informations sur les contrôles techniques, la planification des inspections, la documentation conforme aux normes EN 1176 et EN 1177, ainsi que sur la durabilité des matériaux, la propreté et les méthodes de réparation. Nous abordons aussi des sujets liés à la sécurité, à la formation du personnel et à l’exploitation quotidienne de la zone de jeux, afin que les décisions prises lors du montage des aires de jeux intérieures soutiennent la fiabilité à long terme.",
    "Les articles traitent également du moment du lancement, comment préparer un site à l’ouverture, quelles procédures mettre en place, comment planifier l’espace et le maintenir en bon état dès le premier jour d’exploitation. Nous présentons des solutions qui fonctionnent en pratique et aident à éviter des coûts inutiles à l’avenir, notamment en vérifiant les bons points après le montage des aires de jeux intérieures.",
    "L’objectif de cet espace est d’organiser les connaissances techniques et opérationnelles en un seul endroit, afin que chaque propriétaire puisse trouver facilement des réponses aux questions sur l’exploitation, la sécurité et le développement de son aire de jeux, ainsi que sur le montage des aires de jeux intérieures.",
  ],
  contactCta: { label: "Vous avez une question ou un sujet d’article ? Parlons-en", href: pages.kontakt!.path },
};

const CATEGORY = "terrains de jeux intérieurs";

const post = (slug: string, title: string, excerpt: string, src: string, width: number, height: number): Post => ({
  slug,
  title,
  excerpt,
  category: CATEGORY,
  image: { src, width, height, alt: "" },
});

// Kolejność jak na liście fr (strona 1, potem strona 2).
export const posts: Post[] = [
  post("wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze", "Travailler avec les écoles et crèches : remplir votre FEC en semaine", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/play-magazine/soft-play.webp", 1600, 1200),
  post("zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie", "Gestion d’une aire de jeux intérieure : ce qui détermine les résultats après la première saison", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/play-magazine/zespol-indoor-play-concept.webp", 1709, 961),
  post("serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego", "Maintenance d’une aire de jeux intérieure : procédures, matériaux et documentation de sécurité", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/serwis-sal-zabaw/hero.webp", 1920, 1080),
  post("modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i", "Modernisation d’une aire de jeux intérieure : quand ajouter des attractions thématiques et électroniques", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/przebudowa/hero.webp", 1920, 1080),
  post("marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow", "Marketing d’une aire de jeux intérieure : du concept aux visites régulières", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/play-magazine/marketing-sali-zabaw.avif", 2400, 1597),
  post("lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy", "Emplacement d’un FEC : évaluer le marché et le bâtiment avant de signer", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/sale-zabaw-projekty-3d/hero.webp", 2560, 1440),
  post("sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze", "Une aire de jeux sans écrans : mouvement, relations et aventure face au smartphone", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/play-magazine/m-pa007.webp", 1800, 1012),
  post("kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania", "Couleurs dans une aire de jeux intérieure : choisir lumière et matériaux sans surstimulation", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/sale-zabaw-projekty-3d/pm-pa001.webp", 1920, 1080),
  post("branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja", "Branding d’une aire de jeux intérieure : créer une marque dont les familles se souviennent", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/play-magazine/audit-soft-play.webp", 891, 668),
  post("interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez", "Attractions interactives pour aires de jeux intérieures : plus de visites sans rénovation complète", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/sale-zabaw-projekty-3d/pd-pa003.webp", 1920, 1080),
  post("model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz", "Modèle économique d’un FEC : générer des revenus au-delà de la billetterie", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/kalkulator-roi/hero.webp", 2559, 1440),
  post("edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj", "Apprendre en jouant : comment un espace bien conçu favorise le développement de l’enfant", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/sale-zabaw-projekty-3d/pm-pa007.webp", 1920, 1080),
  post("trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore", "Trampolines, Ninja Park ou Laser Tag ? Choisir les attractions FEC qui augmentent le chiffre d’affaires", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/sale-zabaw-projekty-3d/ps-pa004.webp", 1920, 1080),
  post("jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych", "Comment concevoir un Family Entertainment Center rentable ? 10 éléments clés", "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.", "/images/play-magazine/how-to-open-new-fec.webp", 1820, 1365),
  post("audyt-sali-zabaw-przed-serwisem", "Audit de la salle de jeux intérieure avant le service selon EN 1176 et EN 1177, et pourquoi un audit de la salle de jeux intérieure est aussi une opportunité de faire évoluer votre site", "Un audit de la salle de jeux intérieure et les certifications de sécurité pour les aires de jeux intérieures, les zones de soft play et les parcs de trampolines ne", "/images/play-magazine/audit-soft-play.webp", 891, 668),
  post("sala-zabaw-w-hotelu", "Salle de jeux à l’hôtel : comment planifier et créer une zone de jeu qui transforme vraiment votre activité", "Certaines décisions dans la gestion d’un hôtel semblent modestes au premier abord, puis se révèlent déterminantes. Une salle de jeux à l’hôtel, bien pensée et intégrée intelligemment à l’espace disponible,", "/images/play-magazine/soft-play.webp", 1600, 1200),
  post("jak-zaplanowac-family-entertainment-center", "Comment planifier un Centre de divertissement familial (FEC) : 7 décisions clés avant votre projet de FEC", "La création d’un Centre de divertissement familial va bien au-delà de la simple réalisation d’un projet. C’est avant tout une décision consciente de s’engager pleinement dans un lieu précis. Cela", "/images/play-magazine/how-to-open-new-fec.webp", 1820, 1365),
];

export const postHref = (p: Post) => pages[p.slug as keyof typeof pages]?.path ?? "/fr/";

export const totalPages = () => Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

export const postsForPage = (page: number) =>
  posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

export const pagePath = (page: number) =>
  page <= 1 ? magazinePage.path : `${magazinePage.path}page/${page}/`;

/* ---------- Archiwum kategorii „terrains de jeux intérieurs” (/fr/category/terrains-de-jeux-interieurs/) ---------- */

export const categoryName = "terrains de jeux intérieurs";
export const categoryBasePath = pages["category-wewnetrzne-place-zabaw"]!.path;
export const categoryPosts = () => posts.filter((p) => p.category === categoryName);
export const categoryTotalPages = () => Math.max(1, Math.ceil(categoryPosts().length / POSTS_PER_PAGE));
export const categoryPagePath = (page: number) => (page <= 1 ? categoryBasePath : `${categoryBasePath}page/${page}/`);
