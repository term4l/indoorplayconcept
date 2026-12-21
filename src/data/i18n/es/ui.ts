/**
 * Drobne teksty interfejsu wersji ES (przyciski, etykiety, aria-label). Te same klucze co src/data/i18n/pl/ui.ts.
 * Wartości z oryginału es tam, gdzie oryginał ma odpowiednik; pozostałe to PROPOZYCJE tłumaczeń
 * (wszystkie wpisy: uwagi/braki/es-firmowe.md, sekcja „PROPOZYCJE tłumaczeń”).
 */
export const ui = {
  skipToContent: "Ir al contenido",
  nav: {
    menuLabel: "Menú",
    menuToggle: "Alternar menú",
    expand: "Desplegar",
    collapse: "Contraer",
    closeMenu: "Cerrar menú",
    logoAlt: "IndoorPlayConcept",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  notFound: {
    metaTitle: "Página no encontrada | IndoorPlayConcept",
    title: "Página no encontrada",
    back: "Volver a Play Magazine",
  },
  /** Mapa strony dla ludzi – proste teksty interfejsu (PROPOZYCJA; strony nie ma w oryginale). */
  sitemap: {
    kicker: "INFORMACIÓN",
    title: "Mapa del sitio",
    lead: "Todas las páginas del sitio en un solo lugar: servicios, proyectos de parques infantiles interiores, artículos de Play Magazine e información sobre la empresa.",
    projects: "Proyectos 3D de parques infantiles interiores",
    magazine: "Play Magazine – artículos",
    category: "Categoría: {name}",
    rest: "Otras páginas",
    xml: "Mapa del sitio para buscadores (XML): ",
  },
  seo: {
    /** Pierwszy okruszek (BreadcrumbList) – nazwa strony głównej. W oryginale es (Yoast) po polsku: „Strona główna”. */
    home: "Inicio",
    writtenBy: "Escrito por",
    readingTime: "Tiempo de lectura",
    /** Dopisek do tytułu kolejnych stron listy: „… - Página 2 de 3”. */
    pageOf: "Página {n} de {total}",
  },
  pagination: {
    label: "Paginación",
    page: "Página ",
  },
  magazine: {
    readMore: "LEER MÁS »",
    readMoreAria: "Leer más: {title}",
    introMore: "Leer más",
    introLess: "Leer menos",
    categoryPrefix: "Categoría: ",
  },
  article: {
    /** Kotwice (id) sekcji „Więcej artykułów” i jej wpisów – widoczne w adresie po kliknięciu w spisie treści. */
    moreId: "mas-articulos",
    postId: "articulo-{slug}",
    back: "Volver a artículos",
    more: "MÁS ARTÍCULOS",
    toc: "Contenido",
    readMore: "Leer más >>",
    readMoreAria: "Leer más sobre {title}",
    share: "Compartir",
    shareOn: "Compartir en {network}",
  },
  project: {
    toc: {
      description: "Descripción de la realización",
      gallery: "Galería de fotos",
      specs: "Datos técnicos",
      advantages: "Ventajas",
      articles: "Artículos",
      similar: "Proyectos similares",
    },
    articleExcerpt: "Una guía práctica para inversores y operadores de centros de entretenimiento familiar.",
    zoom: "Ampliar: {alt}",
    tocTitle: "Índice",
    priceLabel: "Precio del conjunto",
    priceNote: "Precio base. Montaje y adaptaciones tras la auditoría.",
    cta: "Solicita más detalles",
    readMore: "Más »",
    readMoreAria: "Leer más sobre {title}",
    gallery: {
      close: "Cerrar",
      prev: "Foto anterior",
      next: "Foto siguiente",
    },
  },
  faq: {
    askMore: "¿Tienes otra pregunta? Hablemos.",
  },
  siteMap: {
    kicker: "INFORMACIÓN",
    title: "Mapa del sitio",
    lead: "",
    projects: "Proyectos 3D de parques infantiles interiores",
    articles: "Play Magazine – artículos",
    categoryPrefix: "Categoría: ",
    other: "Otras páginas",
    xmlNote: "Mapa del sitio para buscadores (XML):",
  },
  carousel: {
    goToSlide: "Ir a la diapositiva {n}",
    prev: "Diapositiva anterior",
    next: "Diapositiva siguiente",
    slideOf: "{n} de {total}",
  },
  beforeAfter: {
    label: "Comparación antes y después",
    valueText: "{before}% antes, {after}% después",
  },
};
