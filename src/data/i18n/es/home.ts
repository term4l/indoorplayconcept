/** Página principal (/es/) – datos de las secciones 1:1 del original es (ver uwagi/braki/es-firmowe.md). */

import type { PageKey } from "@/data/pages";
import { posts } from "@/data/i18n/es/magazine";
import { projects as projects3d, type Project } from "@/data/i18n/es/sale-zabaw-projekty-3d";
import { pages } from "./pages";

const path = (key: PageKey) => pages[key]!.path;

export const heroImage = "/images/home/hero.webp";
export const heroVideo = "/video/animacja-hero.mp4";

/* ---------- Proyectos (plugin IPC Projects en modo slider) ---------- */

// Proyectos que en PL no están en la primera página del catálogo (datos de las tarjetas del catálogo es, ajax ipc_projects_query).
const extraProjects: Project[] = [
  {
    id: "3530",
    title: "Parque infantil interior en un gimnasio",
    code: "PM-PA007",
    image: "/images/sale-zabaw-projekty-3d/pm-pa007.webp",
    category: "soft-play",
    description:
      "El parque infantil interior en el gimnasio – Mundo Submarino – es una zona de juego compacta para niños más pequeños y mayores, diseñada especialmente para clubes de fitness y…",
    price: "15 677,00 €",
    length: 7.32,
    width: 3.66,
    height: 3.5,
    age: "Edad:3+",
    badges: [],
    fullDescUrl: path("malpi-gaj-podwodny-swiat-w-silowni"),
  },
  {
    id: "3500",
    title: "Parque infantil interior en un restaurante",
    code: "PM-PA004",
    image: "/images/sale-zabaw-projekty-3d/pm-pa004.webp",
    category: "soft-play",
    description:
      "El parque infantil interior “Mundo Infantil” es un concepto de ejemplo que propusimos y que encaja perfectamente como parque infantil interior en un restaurante. Esto se traduce en un aumento…",
    price: "18 883,00 €",
    length: 7.32,
    width: 4.88,
    height: 3,
    age: "",
    badges: [],
    fullDescUrl: path("malpi-gaj-dzieciecy-swiat-w-restauracji"),
  },
  {
    id: "3513",
    title: "Parque infantil interior en una bolera",
    code: "PM-PA005",
    image: "/images/sale-zabaw-projekty-3d/pm-pa005.webp",
    category: "soft-play",
    description:
      "Un parque infantil interior en una bolera es una estructura de varios niveles con un acabado acolchado, diseñada para boleras y centros de ocio donde los niños más pequeños necesitan…",
    price: "19 982,00 €",
    length: 7.32,
    width: 6.1,
    height: 3,
    age: "Edad:3+",
    badges: [],
    fullDescUrl: path("malpi-gaj-w-kregielni-niebieska-zabawa"),
  },
  {
    id: "3333",
    title: "Parque infantil interior en un hotel",
    code: "PM-PA001",
    image: "/images/sale-zabaw-projekty-3d/pm-pa001.webp",
    category: "soft-play",
    description:
      "Un parque infantil interior en un hotel es un espacio de juego colorido y de varios niveles, diseñado como una sala independiente dentro del hotel, destinado a niños de diferentes…",
    price: "22 673,00 €",
    length: 6.1,
    width: 8.54,
    height: 3,
    age: "Edad:4+",
    badges: [],
    fullDescUrl: path("wewnetrzny-plac-zabaw-w-hotelu"),
  },
];

// Los 13 productos (orden como en PL: del más barato).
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

/* ---------- Arreglos de ejemplo ---------- */

export type ArrangementScale = "s" | "m" | "xl";

export const arrangementImages: Record<ArrangementScale, string> = {
  s: "/images/home/aranzacja-s.webp",
  m: "/images/home/aranzacja-m.webp",
  xl: "/images/home/aranzacja-xl.webp",
};

/* ---------- Proceso de colaboración ---------- */

export type StepIcon = "chart" | "ruler" | "handshake" | "box" | "wrench" | "rocket";

export const steps: { label: string; title: string; text: string; icon: StepIcon }[] = [
  {
    label: "Paso 1",
    title: "Auditoría y objetivos de negocio",
    text: "Revisión rápida del local y de las prioridades. En 48 h es posible obtener cifras iniciales y recomendaciones adaptadas a un hotel, FEC, centro comercial, restaurante u otra ubicación, preparadas por un fabricante de parques infantiles interiores.",
    icon: "chart",
  },
  {
    label: "Paso 2",
    title: "Concepto 3D y variantes",
    text: "Presentamos variantes en distintas escalas y presupuestos según tus indicaciones. Con claridad: qué aporta la mejora del edificio, dónde se puede ahorrar, cómo impacta en las opiniones de los visitantes y propuestas preparadas para el futuro. Un fabricante de parques infantiles interiores te ayuda a elegir con criterios concretos.",
    icon: "ruler",
  },
  {
    label: "Paso 3",
    title: "Presupuesto transparente y cronograma",
    text: "Presupuesto detallado sin partidas ocultas. Opción de ejecutar por fases (por ejemplo, hoy soft play y más adelante trampolines). Garantías y plazos claros en el contrato. Un fabricante de parques infantiles interiores protege el alcance y los costes.",
    icon: "handshake",
  },
  {
    label: "Paso 4",
    title: "Producción y control de calidad",
    text: "Responsabilidad total por nuestra parte: materiales, pruebas y cumplimiento normativo. Información sobre el estado de avance y fotos de producción bajo solicitud. Un fabricante de parques infantiles interiores garantiza trazabilidad y calidad.",
    icon: "box",
  },
  {
    label: "Paso 5",
    title: "Montaje, recepción y formación",
    text: "Coordinamos el transporte y el montaje. Recepción, certificados de seguridad, documentación y formación del personal, gestionado por un fabricante de parques infantiles interiores.",
    icon: "wrench",
  },
  {
    label: "Paso 6",
    title: "Soporte y crecimiento del local",
    text: "Servicio, modernizaciones y nuevos módulos. Proponemos actualizaciones de forma proactiva según estándares del mercado para que el local sea siempre atractivo y rentable. Un fabricante de parques infantiles interiores acompaña la evolución.",
    icon: "rocket",
  },
];

/* ---------- FAQ ---------- */

export const faq: { question: string; answer: string }[] = [
  {
    question: "¿La inversión se recupera rápido?",
    answer: "Ya en la fase de auditoría te ayudaremos con los cálculos de ROI y presentaremos variantes. Tomas la decisión con números, no con suposiciones, junto con un fabricante de parques infantiles interiores.",
  },
  {
    question: "¿Cómo controlo los costes?",
    answer: "El presupuesto es transparente, sin cargos ocultos. El contrato limita cambios de precio y definimos el servicio por adelantado.",
  },
  {
    question: "¿El montaje interrumpirá un local ya en funcionamiento?",
    answer:
      "Acordamos contigo ventanas de instalación viables y planificamos el transporte para no interferir con tu actividad diaria, y procuramos terminar la instalación lo antes posible. Un fabricante de parques infantiles interiores organiza el trabajo con precisión.",
  },
  {
    question: "¿Qué pasa con la seguridad y las normas?",
    answer: "Cada proyecto cumple las normas EN 1176/1177 y cuenta con la documentación completa necesaria para la recepción.",
  },
  {
    question: "¿Cómo es el soporte tras la apertura?",
    answer:
      "Tras el montaje ofrecemos servicio, modernizaciones y la opción de ampliar la estructura. Así tu inversión se mantiene segura, moderna y lista para seguir creciendo, con el apoyo de un fabricante de parques infantiles interiores.",
  },
  {
    question: "¿Y si tengo poco espacio o un presupuesto limitado?",
    answer: "Diseñamos módulos desde 30 m² y ofrecemos la opción de ejecutar la inversión por fases. Incluso una zona pequeña puede convertirse en una ventaja competitiva para tu negocio, con un fabricante de parques infantiles interiores.",
  },
];

/* ---------- Opiniones ---------- */

export const testimonials: { quote: string; author: string }[] = [
  {
    quote:
      "“La colaboración con Indoor Play Concept transformó por completo nuestro centro. El equipo abordó el reto de forma profesional, comprendiendo desde el principio nuestras necesidades y los problemas del diseño anterior del parque. Gracias a la modernización, ganamos nuevas zonas seguras y atractivas, tanto para niños pequeños como para mayores. Los juegos interactivos y la cancha deportiva con electrónica atraen a los clientes y hacen que los visitantes pasen más tiempo con nosotros. Esto no solo mejoró la satisfacción, sino que también incrementó significativamente nuestra competitividad en el mercado. Indoor Play Concept es un socio que sabe combinar seguridad, modernidad y un enfoque empresarial de la inversión, como se espera de un fabricante de parques infantiles interiores.”",
    author: "Maxence – propietario de un FEC",
  },
  {
    quote:
      "“La decisión de crear un rincón infantil con Indoor Play Concept fue un acierto total. Gracias a esta solución, nuestros clientes más pequeños tienen un lugar seguro e interesante para jugar, mientras los padres pueden disfrutar tranquilamente de su comida. Observamos un aumento claro del número de familias que visitan el restaurante y una mayor permanencia en las mesas. El equipo de IPC trabajó con eficacia y profesionalidad, desde el diseño hasta el montaje. Es una inversión que no solo mejoró la comodidad de los clientes, sino que también impulsó de forma real el crecimiento de nuestro negocio, con el apoyo de un fabricante de parques infantiles interiores.”",
    author: "Maciek – propietario de un restaurante",
  },
  {
    quote:
      "“Indoor Play Concept creó para nosotros una zona de juegos infantil acogedora en una sala independiente junto a nuestro salón de bodas en funcionamiento. Esta solución resultó ser una gran ventaja para nuestro hotel: los padres pueden disfrutar de la celebración y los niños tienen un espacio seguro, moderno y atractivo para jugar. Los huéspedes están encantados y hemos notado que cada vez eligen más nuestro hotel precisamente por este valor añadido. La profesionalidad del equipo, la atención al detalle y la comprensión total de las necesidades del sector hotelero hacen que recomendemos con plena confianza a Indoor Play Concept como socio para crear soluciones de este tipo, al nivel de un fabricante de parques infantiles interiores fiable.”",
    author: "Marta – propietaria de un hotel",
  },
];

/* ---------- Play Magazine (6 entradas más recientes, miniaturas a tamaño completo – los mismos archivos que en PL) ---------- */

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

/* ---------- Sobre nosotros ---------- */

export const aboutImage = {
  src: "/images/home/zespol-indoor-play-concept.webp",
  alt: "Indoor Play Concept Team2",
};

export const aboutChecks = [
  "Cumplimiento de EN 1176/1177 y apoyo durante la recepción.",
  "Variantes y alcance de costes transparente, decisiones basadas en cifras.",
  "Sistemas modulares, mantenimiento sencillo y disponibilidad de repuestos.",
];

export const aboutStats: { value: string; label: string }[] = [
  { value: "150+", label: "centros instalados" },
  { value: "6-10 semanas", label: "plazo típico de implementación" },
  { value: "9.1", label: "NPS" },
  { value: "2 años", label: "Garantía" },
];

/* ---------- Contacto ---------- */

// Animowany nagłówek (Elementor "animated headline", efekt pisania) – kolejne frazy.
export const headlinePhrases = [
  "Proyectos adaptados a tu espacio",
  "Precios transparentes y competitivos",
  "Control total del presupuesto de inversión",
  "¡Tu estrategia es nuestra prioridad!",
  "Materiales certificados de la más alta calidad",
  "Estructuras seguras conforme a las normas europeas",
  "Producción en Europa, garantía de calidad",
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
