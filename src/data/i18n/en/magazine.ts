import { pages } from "./pages";

export type { Post } from "@/data/magazine";
import type { Post } from "@/data/magazine";

export const POSTS_PER_PAGE = 10;

export const magazinePage = {
  path: pages["play-magazine"]!.path,
  title: pages["play-magazine"]!.title,
  hero: {
    kicker: "Play Magazine",
    heading: "Knowledge that helps you make better decisions",
    lead: "Based on experience, not theory. About maintenance, safety, and everyday decisions that determine the durability and quality of a venue, including indoor playground installation.",
    image: "/images/play-magazine/hero.webp",
    // background-position z Elementora: domyślne (lewy górny róg)
    imagePosition: "0 0",
  },
  sectionHeading: "News Magazine",
  intro: [
    "\"Play Magazine\" was created as a practical source of knowledge about running and maintaining soft play venues. It focuses on the day to day tasks of owners and managers, from opening preparations and work organization to ongoing service, upgrades of the structure, and indoor playground installation when the concept is expanded.",
    "You will find information about technical inspections, planning checkups, documentation compliant with EN 1176 and EN 1177, as well as material durability, cleanliness, and repair methods. We also cover safety, staff training, and everyday operation of the play zone, so indoor playground installation decisions support long term reliability.",
    "Posts also address the launch stage, how to prepare a venue for opening, which procedures to implement, how to plan the space, and how to keep it in good condition from day one. We show solutions that work in practice and help avoid unnecessary costs in the future, including what to verify after indoor playground installation.",
    "The goal of this place is to organize technical and operational knowledge in one spot, so every venue owner can easily find answers to questions about operation, safety, and development of their playground, as well as indoor playground installation planning.",
  ],
  contactCta: { label: "Do you have a question or a topic for a post? Let’s talk", href: pages.kontakt!.path },
};

const CATEGORY = "indoor playgrounds";

const post = (slug: string, title: string, excerpt: string, src: string, width: number, height: number): Post => ({
  slug,
  title,
  excerpt,
  category: CATEGORY,
  image: { src, width, height, alt: "" },
});

// Kolejność jak na liście en (strona 1, potem strona 2).
export const posts: Post[] = [
  post("wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze", "Working with schools and nurseries: how to fill your FEC on weekdays", "A practical guide for investors and operators of family entertainment centers.", "/images/play-magazine/soft-play.webp", 1600, 1200),
  post("zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie", "Indoor playground management: what determines results after the first season", "A practical guide for investors and operators of family entertainment centers.", "/images/play-magazine/zespol-indoor-play-concept.webp", 1709, 961),
  post("serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego", "Indoor playground service: procedures, materials and documentation for a safe venue", "A practical guide for investors and operators of family entertainment centers.", "/images/serwis-sal-zabaw/hero.webp", 1920, 1080),
  post("modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i", "Indoor playground modernisation: when to add themed and electronic attractions", "A practical guide for investors and operators of family entertainment centers.", "/images/przebudowa/hero.webp", 1920, 1080),
  post("marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow", "Indoor playground marketing: from concept to regular customer returns", "A practical guide for investors and operators of family entertainment centers.", "/images/play-magazine/marketing-sali-zabaw.avif", 2400, 1597),
  post("lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy", "FEC location: how to assess the market and building before signing a lease", "A practical guide for investors and operators of family entertainment centers.", "/images/sale-zabaw-projekty-3d/hero.webp", 2560, 1440),
  post("sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze", "A screen-free indoor playground: how movement, relationships and adventure beat smartphones", "A practical guide for investors and operators of family entertainment centers.", "/images/play-magazine/m-pa007.webp", 1800, 1012),
  post("kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania", "Colours in an indoor playground: choosing lighting and materials without overstimulation", "A practical guide for investors and operators of family entertainment centers.", "/images/sale-zabaw-projekty-3d/pm-pa001.webp", 1920, 1080),
  post("branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja", "Indoor playground branding: how to create a brand families remember", "A practical guide for investors and operators of family entertainment centers.", "/images/play-magazine/audit-soft-play.webp", 891, 668),
  post("interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez", "Interactive attractions for indoor playgrounds: more repeat visits without a full rebuild", "A practical guide for investors and operators of family entertainment centers.", "/images/sale-zabaw-projekty-3d/pd-pa003.webp", 1920, 1080),
  post("model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz", "FEC business model: how to build revenue beyond ticket sales", "A practical guide for investors and operators of family entertainment centers.", "/images/kalkulator-roi/hero.webp", 2559, 1440),
  post("edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj", "Learning through play: how a well-designed play area supports child development", "A practical guide for investors and operators of family entertainment centers.", "/images/sale-zabaw-projekty-3d/pm-pa007.webp", 1920, 1080),
  post("trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore", "Trampolines, Ninja Park or Laser Tag? How to choose FEC attractions that increase revenue", "A practical guide for investors and operators of family entertainment centers.", "/images/sale-zabaw-projekty-3d/ps-pa004.webp", 1920, 1080),
  post("jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych", "How to design a profitable Family Entertainment Center? 10 key elements", "A practical guide for investors and operators of family entertainment centers.", "/images/play-magazine/how-to-open-new-fec.webp", 1820, 1365),
  post("audyt-sali-zabaw-przed-serwisem", "Indoor Playground Audit before servicing under EN 1176 and EN 1177, and why an Indoor Playground Audit is also a chance to grow your venue", "An Indoor Playground Audit and safety certifications for indoor playgrounds, soft play areas, and trampoline parks are not only a requirement under EN 1176 and EN 1177. Above all, they", "/images/play-magazine/audit-soft-play.webp", 891, 668),
  post("sala-zabaw-w-hotelu", "Hotel playroom: how to plan and create a play zone that truly changes the business", "There are decisions in hotel management that seem small at first, and later turn out to be game changing. A well designed hotel playroom, thoughtfully integrated into the space, is", "/images/play-magazine/soft-play.webp", 1600, 1200),
  post("jak-zaplanowac-family-entertainment-center", "How to Plan a Family Entertainment Center (FEC): 7 Key Decisions Before Your FEC Project", "Building a Family Entertainment Center is much more than delivering a project. Above all, it is a deliberate decision to fully commit to a specific location. It means dozens of", "/images/play-magazine/how-to-open-new-fec.webp", 1820, 1365),
];

export const postHref = (p: Post) => pages[p.slug as keyof typeof pages]?.path ?? "/en/";

export const totalPages = () => Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

export const postsForPage = (page: number) =>
  posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

export const pagePath = (page: number) =>
  page <= 1 ? magazinePage.path : `${magazinePage.path}page/${page}/`;

/* ---------- Archiwum kategorii „indoor playgrounds” (/en/category/indoor-playgrounds/) ---------- */

export const categoryName = "indoor playgrounds";
export const categoryBasePath = pages["category-wewnetrzne-place-zabaw"]!.path;
export const categoryPosts = () => posts.filter((p) => p.category === categoryName);
export const categoryTotalPages = () => Math.max(1, Math.ceil(categoryPosts().length / POSTS_PER_PAGE));
export const categoryPagePath = (page: number) => (page <= 1 ? categoryBasePath : `${categoryBasePath}page/${page}/`);
