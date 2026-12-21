/**
 * Drobne teksty interfejsu wersji NL (przyciski, etykiety, aria-label). Te same klucze co src/data/i18n/pl/ui.ts.
 * Wartości z oryginału nl tam, gdzie oryginał ma odpowiednik; pozostałe to PROPOZYCJE tłumaczeń
 * (wszystkie wpisy: uwagi/braki/nl-firmowe.md, sekcja „PROPOZYCJE tłumaczeń”).
 */
export const ui = {
  skipToContent: "Ga naar de inhoud",
  nav: {
    menuLabel: "Menu",
    menuToggle: "Menu toggle",
    expand: "Uitklappen",
    collapse: "Inklappen",
    closeMenu: "Menu sluiten",
    logoAlt: "IndoorPlayConcept",
  },
  footer: {
    rights: "Alle rechten voorbehouden.",
  },
  notFound: {
    metaTitle: "Pagina niet gevonden | IndoorPlayConcept",
    title: "Pagina niet gevonden",
    back: "Terug naar Play Magazine",
  },
  /** Mapa strony dla ludzi – proste teksty interfejsu (PROPOZYCJA; strony nie ma w oryginale). */
  sitemap: {
    kicker: "INFORMATIE",
    title: "Sitemap",
    lead: "Alle pagina's van de website op één plek: diensten, indoor speeltuinprojecten, Play Magazine-artikelen en informatie over het bedrijf.",
    projects: "3D-projecten van indoor speeltuinen",
    magazine: "Play Magazine – artikelen",
    category: "Categorie: {name}",
    rest: "Overige pagina's",
    xml: "Sitemap voor zoekmachines (XML): ",
  },
  seo: {
    /** Pierwszy okruszek (BreadcrumbList) – nazwa strony głównej. W oryginale nl (Yoast) po polsku: „Strona główna”. */
    home: "Startpagina",
    writtenBy: "Geschreven door",
    readingTime: "Geschatte leestijd",
    /** Dopisek do tytułu kolejnych stron listy: „… - Pagina 2 van 3”. */
    pageOf: "Pagina {n} van {total}",
  },
  pagination: {
    label: "Paginering",
    page: "Pagina ",
  },
  magazine: {
    readMore: "LEES MEER »",
    readMoreAria: "Lees meer: {title}",
    introMore: "Lees meer",
    introLess: "Minder lezen",
    categoryPrefix: "Categorie: ",
  },
  article: {
    /** Kotwice (id) sekcji „Więcej artykułów” i jej wpisów – widoczne w adresie po kliknięciu w spisie treści. */
    moreId: "meer-artikelen",
    postId: "artikel-{slug}",
    back: "Terug naar artikelen",
    more: "Meer artikelen",
    toc: "Inhoud",
    readMore: "Lees meer >>",
    readMoreAria: "Lees meer over {title}",
    share: "Delen",
    shareOn: "Delen op {network}",
  },
  project: {
    toc: {
      description: "Beschrijving van de realisatie",
      gallery: "Fotogalerij",
      specs: "Technische gegevens",
      advantages: "Voordelen",
      articles: "Artikelen",
      similar: "Vergelijkbare projecten",
    },
    articleExcerpt: "Een praktische gids voor investeerders en exploitanten van familie-entertainmentcentra.",
    zoom: "Vergroten: {alt}",
    tocTitle: "Inhoudsopgave",
    priceLabel: "Prijs van de set",
    priceNote: "Basisprijs. Montage en aanpassingen na de audit.",
    cta: "Vraag naar de details",
    readMore: "Meer »",
    readMoreAria: "Lees meer over {title}",
    gallery: {
      close: "Sluiten",
      prev: "Vorige foto",
      next: "Volgende foto",
    },
  },
  faq: {
    askMore: "Heb je nog een vraag? Laten we praten.",
  },
  siteMap: {
    kicker: "INFORMATIE",
    title: "Sitemap",
    lead: "Alle subpagina’s van de website op één plek: diensten, projecten van speelzones, artikelen van Play Magazine en informatie over het bedrijf.",
    projects: "3D-projecten van indoor speeltuinen",
    articles: "Play Magazine – artikelen",
    categoryPrefix: "Categorie: ",
    other: "Overige pagina’s",
    xmlNote: "Sitemap voor zoekmachines (XML):",
  },
  carousel: {
    goToSlide: "Ga naar slide {n}",
    prev: "Vorige",
    next: "Volgende",
    slideOf: "{n} van {total}",
  },
  beforeAfter: {
    label: "Vergelijking voor en na",
    valueText: "{before}% voor, {after}% na",
  },
};
