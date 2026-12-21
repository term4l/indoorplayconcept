/**
 * Drobne teksty interfejsu wersji EN. Kształt identyczny z src/data/i18n/pl/ui.ts.
 * Wartości „z oryginału” pochodzą ze strony indoorplayconcept.com/en/; pozostałe to propozycje tłumaczeń
 * (lista w uwagi/braki/en-firmowe.md, sekcja PROPOZYCJE).
 */
export const ui = {
  skipToContent: "Skip to content",
  nav: {
    menuLabel: "Menu",
    menuToggle: "Menu Toggle",
    expand: "Expand",
    collapse: "Collapse",
    closeMenu: "Close menu",
    logoAlt: "IndoorPlayConcept",
  },
  footer: {
    rights: "All rights reserved.",
  },
  notFound: {
    metaTitle: "Page not found | IndoorPlayConcept",
    title: "Page not found",
    back: "Back to Play Magazine",
  },
  /** Mapa strony dla ludzi – proste teksty interfejsu (PROPOZYCJA; strony nie ma w oryginale). */
  sitemap: {
    kicker: "INFORMATION",
    title: "Sitemap",
    lead: "All pages of the site in one place: services, indoor playground projects, Play Magazine articles and company information.",
    projects: "3D indoor playground projects",
    magazine: "Play Magazine – articles",
    category: "Category: {name}",
    rest: "Other pages",
    xml: "Sitemap for search engines (XML): ",
  },
  seo: {
    /** Pierwszy okruszek (BreadcrumbList) – nazwa strony głównej. */
    home: "Home",
    writtenBy: "Written by",
    readingTime: "Estimated reading time",
    /** Dopisek do tytułu kolejnych stron listy: „… - Page 2 of 3”. */
    pageOf: "Page {n} of {total}",
  },
  pagination: {
    label: "Pagination",
    page: "Page ",
  },
  magazine: {
    readMore: "READ MORE »",
    readMoreAria: "Read more about {title}",
    introMore: "Read more",
    introLess: "Show less",
    categoryPrefix: "Category: ",
  },
  article: {
    /** Kotwice (id) sekcji „Więcej artykułów” i jej wpisów – widoczne w adresie po kliknięciu w spisie treści. */
    moreId: "more-articles",
    postId: "post-{slug}",
    back: "Back to articles",
    more: "MORE ARTICLES",
    /** Nagłówek i aria-label spisu treści artykułu. */
    toc: "Table of contents",
    /** Przyciski „Read more >>” w sekcji „MORE ARTICLES”. */
    readMore: "Read more >>",
    readMoreAria: "Read more about {title}",
    /** Lista przycisków udostępniania (aria-label) i aria-label jednego przycisku. */
    share: "Share",
    shareOn: "Share on {network}",
  },
  project: {
    toc: {
      description: "Project Description",
      gallery: "Photo Gallery",
      specs: "Technical Data",
      advantages: "Benefits",
      articles: "Articles",
      similar: "Similar Projects",
    },
    articleExcerpt: "A practical guide for investors and operators of family entertainment centers.",
    zoom: "Enlarge: {alt}",
    /** Nagłówek spisu treści strony projektu. */
    tocTitle: "Table of contents",
    /** Ramka ceny w opisie projektu. */
    priceLabel: "Set price",
    priceNote: "Base price. Installation and adaptations after the audit.",
    /** Przycisk pod opisem – prowadzi do strony kontaktu. */
    cta: "Ask for details",
    /** Karty artykułów na stronie projektu. */
    readMore: "More »",
    readMoreAria: "Read more about {title}",
    /** Lightbox galerii. */
    gallery: {
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
    },
  },
  faq: {
    askMore: "Do you have another question? Let’s talk.",
  },
  siteMap: {
    kicker: "INFORMATION",
    title: "Sitemap",
    lead: "All subpages of the website in one place: services, playroom projects, Play Magazine articles and company information.",
    projects: "3D playroom projects",
    articles: "Play Magazine – articles",
    categoryPrefix: "Category: ",
    other: "Other pages",
    xmlNote: "Sitemap for search engines (XML):",
  },
  carousel: {
    goToSlide: "Go to slide {n}",
    prev: "Previous slide",
    next: "Next slide",
    /** aria-label slajdu: „2 of 5”. */
    slideOf: "{n} of {total}",
  },
  beforeAfter: {
    label: "Before and after comparison",
    valueText: "{before}% before, {after}% after",
  },
};
