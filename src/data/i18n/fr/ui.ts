/**
 * Drobne teksty interfejsu wersji fr (przyciski, etykiety, aria-label). Kształt identyczny z src/data/i18n/pl/ui.ts.
 * Wartości z oryginału fr tam, gdzie oryginał ma odpowiednik; pozostałe to PROPOZYCJE (uwagi/braki/fr-firmowe.md).
 * Szablony z {polami} wypełnia fmt() z src/lib/fmt.ts.
 */
export const ui = {
  skipToContent: "Aller au contenu",
  nav: {
    menuLabel: "Menu",
    menuToggle: "Permuter le menu",
    expand: "Développer",
    collapse: "Réduire",
    closeMenu: "Fermer le menu",
    logoAlt: "IndoorPlayConcept",
  },
  footer: {
    rights: "Tous droits réservés.",
  },
  notFound: {
    metaTitle: "La page ne peut pas être trouvée. | IndoorPlayConcept",
    title: "La page ne peut pas être trouvée.",
    back: "Retour au Play Magazine",
  },
  /** Mapa strony dla ludzi – proste teksty interfejsu (PROPOZYCJA; strony nie ma w oryginale). */
  sitemap: {
    kicker: "INFORMATIONS",
    title: "Plan du site",
    lead: "Toutes les pages du site au même endroit : services, projets d'aires de jeux intérieures, articles Play Magazine et informations sur l'entreprise.",
    projects: "Projets 3D d'aires de jeux intérieures",
    magazine: "Play Magazine – articles",
    category: "Catégorie : {name}",
    rest: "Autres pages",
    xml: "Plan du site pour les moteurs de recherche (XML) : ",
  },
  seo: {
    /** Pierwszy okruszek (BreadcrumbList) – nazwa strony głównej. */
    home: "Page d’accueil",
    writtenBy: "Écrit par",
    readingTime: "Durée de lecture estimée",
    /** Dopisek do tytułu kolejnych stron listy: „… - Page 2 sur 3”. */
    pageOf: "Page {n} sur {total}",
  },
  pagination: {
    label: "Pagination",
    page: "Page ",
  },
  magazine: {
    readMore: "EN SAVOIR PLUS »",
    readMoreAria: "En savoir plus sur {title}",
    introMore: "Lire la suite",
    introLess: "Réduire",
    categoryPrefix: "Catégorie : ",
  },
  article: {
    /** Kotwice (id) sekcji „Więcej artykułów” i jej wpisów – widoczne w adresie po kliknięciu w spisie treści. */
    moreId: "plus-d-articles",
    postId: "article-{slug}",
    back: "Retour aux articles",
    more: "PLUS D'ARTICLES",
    /** Nagłówek i aria-label spisu treści artykułu. */
    toc: "Contenu",
    /** Przyciski „En savoir plus >>” w sekcji „Plus d’articles”. */
    readMore: "En savoir plus >>",
    readMoreAria: "En savoir plus sur {title}",
    /** Lista przycisków udostępniania (aria-label) i aria-label jednego przycisku. */
    share: "Partagez",
    shareOn: "Partager sur {network}",
  },
  project: {
    toc: {
      description: "Description du projet",
      gallery: "Galerie photos",
      specs: "Données techniques",
      advantages: "Avantages",
      articles: "Articles",
      similar: "Projets similaires",
    },
    articleExcerpt: "Un guide pratique pour les investisseurs et les exploitants de centres de divertissement familial.",
    zoom: "Agrandir : {alt}",
    /** Nagłówek spisu treści strony projektu. */
    tocTitle: "Sommaire",
    /** Ramka ceny w opisie projektu. */
    priceLabel: "Prix de l’ensemble",
    priceNote: "Prix de base. Montage et adaptations après audit.",
    /** Przycisk pod opisem – prowadzi do strony kontaktu. */
    cta: "Demandez des détails",
    /** Karty artykułów na stronie projektu. */
    readMore: "PLUS »",
    readMoreAria: "En savoir plus sur {title}",
    /** Lightbox galerii. */
    gallery: {
      close: "Fermer",
      prev: "Précédent",
      next: "Suivant",
    },
  },
  faq: {
    askMore: "Vous avez une autre question ? Parlons-en.",
  },
  siteMap: {
    kicker: "INFORMATIONS",
    title: "Plan du site",
    lead: "",
    projects: "Projets 3D de salles de jeux",
    articles: "Play Magazine – articles",
    categoryPrefix: "Catégorie : ",
    other: "Autres pages",
    xmlNote: "Plan du site pour les moteurs de recherche (XML) :",
  },
  carousel: {
    goToSlide: "Aller à la diapositive {n}",
    prev: "Diapositive précédente",
    next: "Diapositive suivante",
    /** aria-label slajdu: „2 sur 5”. */
    slideOf: "{n} sur {total}",
  },
  beforeAfter: {
    label: "Comparaison avant et après",
    valueText: "{before} % avant, {after} % après",
  },
};
