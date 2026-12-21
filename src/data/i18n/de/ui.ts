/**
 * Kleine Oberflächentexte der deutschen Version (Schaltflächen, Etiketten, aria-label) – gleiche Struktur wie
 * src/data/i18n/pl/ui.ts. Werte „aus dem Original“ stammen von indoorplayconcept.com/de/; die übrigen sind
 * einfache Übersetzungen (stehen in uwagi/braki/de-firmowe.md, Abschnitt PROPOZYCJE).
 * Vorlagen mit {Feldern} füllt fmt() aus src/lib/fmt.ts.
 */
export const ui = {
  skipToContent: "Zum Inhalt springen",
  nav: {
    menuLabel: "Menü",
    menuToggle: "Menü Umschalter",
    expand: "Aufklappen",
    collapse: "Zuklappen",
    closeMenu: "Menü schließen",
    logoAlt: "IndoorPlayConcept",
  },
  footer: {
    rights: "Alle Rechte vorbehalten.",
  },
  notFound: {
    metaTitle: "Seite nicht gefunden | IndoorPlayConcept",
    title: "Seite nicht gefunden",
    back: "Zurück zum Play Magazine",
  },
  /** Mapa strony dla ludzi – proste teksty interfejsu (PROPOZYCJA; strony nie ma w oryginale). */
  sitemap: {
    kicker: "INFORMATIONEN",
    title: "Sitemap",
    lead: "Alle Unterseiten der Website an einem Ort: Leistungen, Indoor-Spielplatzprojekte, Play-Magazine-Artikel und Informationen über das Unternehmen.",
    projects: "3D-Projekte von Indoor-Spielplätzen",
    magazine: "Play Magazine – Artikel",
    category: "Kategorie: {name}",
    rest: "Weitere Seiten",
    xml: "Sitemap für Suchmaschinen (XML): ",
  },
  seo: {
    /** Erster Breadcrumb (BreadcrumbList) – Name der Startseite. */
    home: "Startseite",
    writtenBy: "Verfasst von",
    readingTime: "Geschätzte Lesezeit",
    /** Zusatz im Titel weiterer Listenseiten: „… - Seite 2 von 3“. */
    pageOf: "Seite {n} von {total}",
  },
  pagination: {
    label: "Seitennummerierung",
    page: "Seite ",
  },
  magazine: {
    readMore: "MEHR LESEN »",
    readMoreAria: "Weiterlesen: {title}",
    introMore: "Mehr lesen",
    introLess: "Weniger anzeigen",
    categoryPrefix: "Kategorie: ",
  },
  article: {
    /** Kotwice (id) sekcji „Więcej artykułów” i jej wpisów – widoczne w adresie po kliknięciu w spisie treści. */
    moreId: "weitere-artikel",
    postId: "beitrag-{slug}",
    back: "Zurück zu den Artikeln",
    more: "WEITERE ARTIKEL",
    /** Titel und aria-label des Inhaltsverzeichnisses. */
    toc: "Inhaltsverzeichnis",
    /** Schaltflächen „Mehr lesen >>“ im Abschnitt „Weitere Artikel“. */
    readMore: "Mehr lesen >>",
    readMoreAria: "Mehr über {title}",
    /** Liste der Teilen-Schaltflächen (aria-label) und aria-label einer Schaltfläche. */
    share: "Teilen",
    shareOn: "Teilen auf {network}",
  },
  project: {
    toc: {
      description: "Beschreibung der Realisierung",
      gallery: "Fotogalerie",
      specs: "Technische Daten",
      advantages: "Vorteile",
      articles: "Artikel",
      similar: "Ähnliche Projekte",
    },
    articleExcerpt: "Ein praktischer Leitfaden für Investoren und Betreiber von Familienunterhaltungszentren.",
    zoom: "Vergrößern: {alt}",
    /** Titel des Inhaltsverzeichnisses der Projektseite. */
    tocTitle: "Inhaltsverzeichnis",
    /** Preisbox in der Projektbeschreibung. */
    priceLabel: "Setpreis",
    priceNote: "Basispreis. Montage und Anpassungen nach dem Audit.",
    /** Schaltfläche unter der Beschreibung – führt zur Kontaktseite. */
    cta: "Fragen Sie nach Details",
    /** Artikelkarten auf der Projektseite. */
    readMore: "Mehr »",
    readMoreAria: "Mehr über {title}",
    /** Lightbox der Galerie. */
    gallery: {
      close: "Schließen",
      prev: "Vorheriges Foto",
      next: "Nächstes Foto",
    },
  },
  faq: {
    askMore: "Haben Sie eine weitere Frage? Sprechen wir darüber.",
  },
  siteMap: {
    kicker: "INFORMATIONEN",
    title: "Sitemap",
    lead: "Alle Unterseiten der Website an einem Ort: Leistungen, Projekte von Spielbereichen, Artikel des Play Magazine und Informationen zum Unternehmen.",
    projects: "3D-Projekte von Spielbereichen",
    articles: "Play Magazine – Artikel",
    categoryPrefix: "Kategorie: ",
    other: "Weitere Seiten",
    xmlNote: "Sitemap für Suchmaschinen (XML):",
  },
  carousel: {
    goToSlide: "Zu Folie {n} wechseln",
    prev: "Voriger",
    next: "Nächster",
    /** aria-label einer Folie: „2 von 5“. */
    slideOf: "{n} von {total}",
  },
  beforeAfter: {
    label: "Vorher-Nachher-Vergleich",
    valueText: "{before}% vorher, {after}% nachher",
  },
};
