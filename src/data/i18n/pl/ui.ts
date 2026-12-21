/**
 * Drobne teksty interfejsu wersji PL (przyciski, etykiety, aria-label). Wartości 1:1 z komponentów sprzed
 * wydzielenia wersji językowych. Pozostałe języki mają ten sam kształt w src/data/i18n/<lang>/ui.ts
 * (typ UiStrings w src/data/i18n/types.ts wyprowadzany jest z tego pliku).
 * Szablony z {polami} wypełnia fmt() z src/lib/fmt.ts.
 */
export const ui = {
  skipToContent: "Przejdź do treści",
  nav: {
    menuLabel: "Menu",
    menuToggle: "Menu Toggle",
    expand: "Rozwiń",
    collapse: "Zwiń",
    closeMenu: "Zamknij menu",
    logoAlt: "IndoorPlayConcept",
  },
  footer: {
    rights: "Wszystkie prawa zastrzeżone.",
  },
  notFound: {
    metaTitle: "Nie znaleziono strony | IndoorPlayConcept",
    title: "Nie znaleziono strony",
    back: "Wróć do Play Magazine",
  },
  /** Mapa strony dla ludzi (/xx/sitemap/ itp.) – w PL 1:1 z komponentu MapaStronyView sprzed wersji językowych. */
  sitemap: {
    kicker: "INFORMACJE",
    title: "Mapa strony",
    lead: "Wszystkie podstrony serwisu w jednym miejscu: usługi, projekty sal zabaw, artykuły Play Magazine i informacje o firmie.",
    projects: "Projekty 3D sal zabaw",
    magazine: "Play Magazine – artykuły",
    category: "Kategoria: {name}",
    rest: "Pozostałe strony",
    xml: "Mapa strony dla wyszukiwarek (XML): ",
  },
  seo: {
    /** Pierwszy okruszek (BreadcrumbList) – nazwa strony głównej. */
    home: "Strona główna",
    writtenBy: "Napisane przez",
    readingTime: "Szacowany czas czytania",
    /** Dopisek do tytułu kolejnych stron listy: „… - Strona 2 z 3”. */
    pageOf: "Strona {n} z {total}",
  },
  pagination: {
    label: "Paginacja",
    page: "Strona ",
  },
  magazine: {
    readMore: "Czytaj dalej »",
    readMoreAria: "Czytaj dalej: {title}",
    introMore: "Czytaj więcej",
    introLess: "Zwiń",
    categoryPrefix: "Kategoria: ",
  },
  article: {
    /** Kotwice (id) sekcji „Więcej artykułów” i jej wpisów – widoczne w adresie po kliknięciu w spisie treści. */
    moreId: "wiecej-artykulow",
    postId: "wpis-{slug}",
    back: "Wróc do artykułów",
    more: "Więcej artykułów",
    /** Nagłówek i aria-label spisu treści artykułu. */
    toc: "Spis treści",
    /** Przyciski „Czytaj więcej >>” w sekcji „Więcej artykułów”. */
    readMore: "Czytaj więcej >>",
    readMoreAria: "Read more about {title}",
    /** Lista przycisków udostępniania (aria-label) i aria-label jednego przycisku. */
    share: "Udostępnij",
    shareOn: "Share on {network}",
  },
  project: {
    toc: {
      description: "Opis Realizacji",
      gallery: "Galeria Zdjęć",
      specs: "Dane Techniczne",
      advantages: "Zalety",
      articles: "Artykuły",
      similar: "Podobne Projekty",
    },
    articleExcerpt: "Praktyczny poradnik dla inwestorów i operatorów rodzinnych centrów rozrywki.",
    zoom: "Powiększ: {alt}",
    /** Nagłówek spisu treści strony projektu. */
    tocTitle: "Spis treści",
    /** Ramka ceny w opisie projektu. */
    priceLabel: "Cena zestawu",
    priceNote: "Cena bazowa. Montaż i adaptacje po audycie.",
    /** Przycisk pod opisem – prowadzi do strony kontaktu. */
    cta: "Zapytaj się o szczegóły",
    /** Karty artykułów na stronie projektu. */
    readMore: "WIĘCEJ »",
    readMoreAria: "Read more about {title}",
    /** Lightbox galerii. */
    gallery: {
      close: "Zamknij",
      prev: "Poprzednie zdjęcie",
      next: "Następne zdjęcie",
    },
  },
  faq: {
    askMore: "Masz inne pytanie? Porozmawiajmy",
  },
  siteMap: {
    kicker: "INFORMACJE",
    title: "Mapa strony",
    lead: "Wszystkie podstrony serwisu w jednym miejscu: usługi, projekty sal zabaw, artykuły Play Magazine i informacje o firmie.",
    projects: "Projekty 3D sal zabaw",
    articles: "Play Magazine – artykuły",
    categoryPrefix: "Kategoria: ",
    other: "Pozostałe strony",
    xmlNote: "Mapa strony dla wyszukiwarek (XML):",
  },
  carousel: {
    goToSlide: "Przejdź do slajdu {n}",
    prev: "Poprzedni slajd",
    next: "Następny slajd",
    /** aria-label slajdu: „2 z 5”. */
    slideOf: "{n} z {total}",
  },
  beforeAfter: {
    label: "Porównanie przed i po",
    valueText: "{before}% przed, {after}% po",
  },
};
