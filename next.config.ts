import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WordPress URL-e kończą się "/", zachowujemy je 1:1, żeby nie zgubić pozycji w Google.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "indoorplayconcept.com", pathname: "/wp-content/**" },
      // Wizualizacje „przed / po” z Google Drive klienta (case study na stronie głównej); Drive przekierowuje na lh3.
      { protocol: "https", hostname: "drive.google.com", pathname: "/thumbnail" },
      { protocol: "https", hostname: "lh3.googleusercontent.com", pathname: "/d/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/", destination: "/pl/", permanent: false },
      { source: "/pl/play-magazine/page/1/", destination: "/pl/play-magazine/", permanent: true },
      // Stare, krótkie adresy ze stopki WordPressa → kanoniczne URL-e.
      ...[
        ["/projekty-3d/", "/pl/sale-zabaw-projekty-3d/"],
        ["/o-nas/", "/pl/o-nas/"],
        ["/kontakt/", "/pl/kontakt/"],
        ["/konsultacja/", "/pl/zaprojektuj-wlasna-strefe-zabaw/"],
        ["/pl/konsultacja/", "/pl/zaprojektuj-wlasna-strefe-zabaw/"],
        ["/pl/proceswspolpracy/", "/pl/proces-wspolpracy/"],
        ["/montaz/", "/pl/montaz-sal-zabaw/"],
        ["/serwis/", "/pl/serwis-sal-zabaw/"],
        ["/przebudowa/", "/pl/przebudowa/"],
        ["/play-magazine/", "/pl/play-magazine/"],
        ["/faq/", "/pl/faq/"],
        ["/kalkulator-roi/", "/pl/kalkulator-roi/"],
        ["/zgloszenie-serwisowe/", "/pl/zgloszenie-serwisowe/"],
        ["/kariera/", "/pl/kariera/"],
        ["/dostawcy/", "/pl/dostawcy/"],
        ["/media/", "/pl/media/"],
        ["/strefa-klienta/", "/pl/strefa-klienta/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // Adresy ze starej sitemapy WP, których nowa strona nie ma (sklep WooCommerce, archiwa) – 3.12.2026.
      // Dwa produkty bez własnej podstrony PL otwierają się jako podgląd na stronie głównej (#ipc-project-ID);
      // gdy dostaną pełny opis, te wpisy można usunąć.
      ...[
        ["/pl/produkt/malpi-gaj-w-silowni/", "/pl/malpi-gaj-podwodny-swiat-w-silowni/"],
        ["/pl/produkt/malpi-gaj-w-restauracji/", "/pl/#ipc-project-3500"],
        ["/pl/malpi-gaj-dzieciecy-swiat-w-restauracji/", "/pl/#ipc-project-3500"],
        ["/pl/produkt/malpi-gaj-w-kregielni/", "/pl/#ipc-project-3513"],
        ["/pl/malpi-gaj-w-kregielni-niebieska-zabawa/", "/pl/#ipc-project-3513"],
        ["/pl/produkt/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/shop/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/projekt-soft-play/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/kategoria-produktu/soft-play/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/moje-konto/", "/pl/strefa-klienta/"],
        ["/pl/author/admin/", "/pl/play-magazine/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // Pozostałe produkty mają podstrony pod tym samym slugiem, tylko bez /produkt/.
      { source: "/pl/produkt/:slug/", destination: "/pl/:slug/", permanent: true },
      // Mapy Yoast z WordPressa → jedna mapa nowej strony (Search Console nie zgłosi błędu pobierania starej mapy).
      ...[
        "/sitemap_index.xml",
        "/post-sitemap.xml",
        "/page-sitemap.xml",
        "/product-sitemap.xml",
        "/category-sitemap.xml",
        "/product_cat-sitemap.xml",
        "/author-sitemap.xml",
      ].map((source) => ({ source, destination: "/sitemap.xml", permanent: true })),
    ];
  },
};

export default nextConfig;
