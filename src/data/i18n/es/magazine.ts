import { pages } from "./pages";

export type { Post } from "@/data/magazine";
import type { Post } from "@/data/magazine";

export const POSTS_PER_PAGE = 10;

export const magazinePage = {
  path: pages["play-magazine"]!.path,
  title: pages["play-magazine"]!.title,
  hero: {
    kicker: "Play Magazine",
    heading: "Conocimiento que ayuda a tomar mejores decisiones",
    lead: "Basado en la experiencia, no en la teoría. Sobre mantenimiento, seguridad y decisiones diarias que determinan la durabilidad y la calidad de un espacio.",
    image: "/images/play-magazine/hero.webp",
    // background-position z Elementora: domyślne (lewy górny róg)
    imagePosition: "0 0",
  },
  sectionHeading: "News Magazine",
  intro: [
    "\"Play Magazine\" nació como una fuente práctica de conocimiento sobre la gestión y el mantenimiento de espacios de tipo soft play. Se centra en las tareas diarias de propietarios y managers, desde la preparación para la apertura y la organización del trabajo, hasta el servicio continuo y las modernizaciones de la estructura.",
    "Aquí encontrarás información sobre controles técnicos, planificación de inspecciones, documentación conforme a EN 1176 y EN 1177, así como sobre la durabilidad de los materiales, la limpieza y los métodos de reparación. También tratamos temas relacionados con la seguridad, la formación del personal y la operación diaria de la zona de juegos.",
    "Las publicaciones también abordan el momento de inicio, cómo preparar el espacio para la apertura, qué procedimientos implementar, cómo planificar el área y mantenerla en buen estado desde el primer día de funcionamiento. Mostramos soluciones que funcionan en la práctica y ayudan a evitar costes innecesarios en el futuro.",
    "El objetivo de este espacio es ordenar el conocimiento técnico y organizativo en un solo lugar, para que cada propietario pueda encontrar fácilmente respuestas a preguntas sobre el funcionamiento, la seguridad y el desarrollo de su parque infantil.",
  ],
  contactCta: { label: "¿Tienes una pregunta o un tema para un artículo? Hablemos", href: pages.kontakt!.path },
};

const CATEGORY = "parques infantiles interiores";

const post = (slug: string, title: string, excerpt: string, src: string, width: number, height: number): Post => ({
  slug,
  title,
  excerpt,
  category: CATEGORY,
  image: { src, width, height, alt: "" },
});

// Kolejność jak na liście es (strona 1, potem strona 2).
export const posts: Post[] = [
  post("wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze", "Colaboración con escuelas y guarderías: cómo llenar tu FEC entre semana", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/play-magazine/soft-play.webp", 1600, 1200),
  post("zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie", "Gestión de un parque infantil interior: qué determina los resultados tras la primera temporada", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/play-magazine/zespol-indoor-play-concept.webp", 1709, 961),
  post("serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego", "Servicio de parques infantiles interiores: procedimientos, materiales y documentación para un espacio seguro", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/serwis-sal-zabaw/hero.webp", 1920, 1080),
  post("modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i", "Modernización de parques infantiles interiores: cuándo añadir atracciones temáticas y electrónicas", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/przebudowa/hero.webp", 1920, 1080),
  post("marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow", "Marketing para parques infantiles interiores: del concepto a las visitas recurrentes", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/play-magazine/marketing-sali-zabaw.avif", 2400, 1597),
  post("lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy", "Ubicación de un FEC: cómo evaluar el mercado y el edificio antes de firmar", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/sale-zabaw-projekty-3d/hero.webp", 2560, 1440),
  post("sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze", "Un parque infantil interior sin pantallas: movimiento, relaciones y aventura frente al móvil", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/play-magazine/m-pa007.webp", 1800, 1012),
  post("kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania", "Colores en un parque infantil interior: elegir luz y materiales sin sobreestimulación", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/sale-zabaw-projekty-3d/pm-pa001.webp", 1920, 1080),
  post("branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja", "Branding para parques infantiles interiores: cómo crear una marca que las familias recuerden", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/play-magazine/audit-soft-play.webp", 891, 668),
  post("interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez", "Atracciones interactivas para parques infantiles interiores: más visitas sin una reforma completa", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/sale-zabaw-projekty-3d/pd-pa003.webp", 1920, 1080),
  post("model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz", "Modelo de negocio de un FEC: cómo generar ingresos más allá de la venta de entradas", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/kalkulator-roi/hero.webp", 2559, 1440),
  post("edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj", "Aprender jugando: cómo un espacio bien diseñado favorece el desarrollo infantil", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/sale-zabaw-projekty-3d/pm-pa007.webp", 1920, 1080),
  post("trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore", "¿Trampolines, Ninja Park o Laser Tag? Cómo elegir atracciones FEC que aumenten los ingresos", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/sale-zabaw-projekty-3d/ps-pa004.webp", 1920, 1080),
  post("jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych", "¿Cómo diseñar un Family Entertainment Center rentable? 10 elementos clave", "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.", "/images/play-magazine/how-to-open-new-fec.webp", 1820, 1365),
  post("audyt-sali-zabaw-przed-serwisem", "Auditoría de la sala de juegos interior antes del servicio según EN 1176 y EN 1177, y por qué una auditoría de la sala de juegos interior también es una oportunidad para desarrollar tu instalación", "La auditoría de la sala de juegos interior y las certificaciones de seguridad en parques infantiles interiores, zonas de soft play y parques de trampolines no son solo una obligación", "/images/play-magazine/audit-soft-play.webp", 891, 668),
  post("sala-zabaw-w-hotelu", "Sala de juegos en el hotel: cómo planificar y crear una zona infantil que realmente transforme el negocio", "Hay decisiones en la gestión hotelera que, a primera vista, parecen pequeñas y luego resultan decisivas. Una sala de juegos en el hotel, bien diseñada e integrada con criterio en", "/images/play-magazine/soft-play.webp", 1600, 1200),
  post("jak-zaplanowac-family-entertainment-center", "Cómo planificar un Centro de entretenimiento familiar (FEC): 7 decisiones clave antes de tu proyecto FEC", "Construir un Centro de entretenimiento familiar es mucho más que ejecutar un proyecto. Es, ante todo, una decisión consciente de comprometerte plenamente con un lugar específico. Significa decenas de horas", "/images/play-magazine/how-to-open-new-fec.webp", 1820, 1365),
];

export const postHref = (p: Post) => pages[p.slug as keyof typeof pages]?.path ?? "/es/";

export const totalPages = () => Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

export const postsForPage = (page: number) =>
  posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

export const pagePath = (page: number) =>
  page <= 1 ? magazinePage.path : `${magazinePage.path}page/${page}/`;

/* ---------- Archiwum kategorii „parques infantiles interiores” (/es/category/parques-infantiles-interiores/) ---------- */

export const categoryName = "parques infantiles interiores";
export const categoryBasePath = pages["category-wewnetrzne-place-zabaw"]!.path;
export const categoryPosts = () => posts.filter((p) => p.category === categoryName);
export const categoryTotalPages = () => Math.max(1, Math.ceil(categoryPosts().length / POSTS_PER_PAGE));
export const categoryPagePath = (page: number) => (page <= 1 ? categoryBasePath : `${categoryBasePath}page/${page}/`);
