import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WordPress URL-e kończą się "/", zachowujemy je 1:1, żeby nie zgubić pozycji w Google.
  trailingSlash: true,
  // Samodzielna paczka (.next/standalone) na hosting Node.js w seohost (Setup Node.js App).
  output: "standalone",
  // Od 3.12.2026 wszystkie zdjęcia leżą w public/images/ (paczka klienta) – bez zdalnych hostów (WordPress, Google Drive).
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Podział CSS wg grafu tras (Turbopack). Domyślne scalanie łączyło CSS wszystkich widoków z rejestru wersji
    // językowych w jeden wspólny plik ładowany też przez strony PL (~79 KB zamiast ~20 KB na artykule).
    cssChunking: "graph",
  },
  // Nagłówki bezpieczeństwa (HSTS dodaje Vercel). CSP celowo brak – wymaga audytu osadzeń (Google Maps, planner) – patrz uwagi.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/", destination: "/en/", permanent: false },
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
      ...[
        ["/pl/produkt/malpi-gaj-w-silowni/", "/pl/malpi-gaj-podwodny-swiat-w-silowni/"],
        ["/pl/produkt/malpi-gaj-w-restauracji/", "/pl/malpi-gaj-dzieciecy-swiat-w-restauracji/"],
        ["/pl/produkt/malpi-gaj-w-kregielni/", "/pl/malpi-gaj-w-kregielni-niebieska-zabawa/"],
        ["/pl/produkt/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/shop/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/projekt-soft-play/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/kategoria-produktu/soft-play/", "/pl/sale-zabaw-projekty-3d/"],
        ["/pl/moje-konto/", "/pl/strefa-klienta/"],
        ["/pl/author/admin/", "/pl/play-magazine/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // Pozostałe produkty mają podstrony pod tym samym slugiem, tylko bez /produkt/.
      { source: "/pl/produkt/:slug/", destination: "/pl/:slug/", permanent: true },
      // ---- Pozostałe języki (21.12.2026): stare adresy WooCommerce/WordPressa → nowe strony w tym samym języku. ----
      // en: 13 produktów WooCommerce → strony projektów (mapowanie po tłumaczeniach Polylang w oryginale).
      ...[
        ["/en/produkt/indoor-playground-in-a-hotel/", "/en/indoor-playground-in-a-hotel/"],
        ["/en/produkt/indoor-playground-in-a-restaurant/", "/en/soft-play-area-childrens-world-in-a-restaurant/"],
        ["/en/produkt/indoor-playground-in-a-bowling-alley/", "/en/childrens-indoor-playground-in-a-bowling-alley-blue-fun/"],
        ["/en/produkt/indoor-playground-in-a-gym/", "/en/childrens-indoor-playground-underwater-world-in-a-gym/"],
        ["/en/produkt/indoor-playground-in-a-hotel-pastel-paradise/", "/en/childrens-indoor-playground-in-a-hotel-pastel-paradise/"],
        ["/en/produkt/kids-area-indoor-playground-in-a-restaurant/", "/en/kids-area-indoor-playground-in-a-restaurant/"],
        ["/en/produkt/indoor-playground-in-a-bowling-alley-2/", "/en/indoor-playground-in-a-bowling-alley/"],
        ["/en/produkt/playroom-in-a-hotel-volcano/", "/en/hotel-playroom-volcano/"],
        ["/en/produkt/indoor-playground-in-a-restaurant-little-monster/", "/en/indoor-playground-in-a-restaurant-little-monster/"],
        ["/en/produkt/pinkowo-playroom-in-a-restaurant/", "/en/pinkowo-playroom-in-a-restaurant/"],
        ["/en/produkt/themed-playroom-castle/", "/en/themed-indoor-playroom-castle/"],
        ["/en/produkt/indoor-play-areas/", "/en/indoor-play-centers/"],
        ["/en/produkt/indoor-playground/", "/en/indoor-playroom/"],
        ["/en/shop/", "/en/playrooms-3d-designs/"],
        ["/en/cart/", "/en/playrooms-3d-designs/"],
        ["/en/checkout/", "/en/playrooms-3d-designs/"],
        ["/en/kategoria-produktu/soft-play-en/", "/en/playrooms-3d-designs/"],
        ["/en/kategoria-produktu/uncategorized-en/", "/en/playrooms-3d-designs/"],
        ["/en/produkt/", "/en/playrooms-3d-designs/"],
        ["/en/my-account/", "/en/customer-zone/"],
        ["/en/author/admin/", "/en/play-magazine-3/"],
        ["/en/play-magazine-3/page/1/", "/en/play-magazine-3/"],
        ["/en/category/indoor-playgrounds/page/1/", "/en/category/indoor-playgrounds/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // de: 13 produktów WooCommerce → strony projektów (mapowanie po tłumaczeniach Polylang w oryginale).
      ...[
        ["/de/produkt/indoor-spielplatz-im-hotel/", "/de/indoor-spielplatz-im-hotel/"],
        ["/de/produkt/indoor-spielplatz-im-restaurant/", "/de/softplay-bereich-kinderwelt-in-einem-restaurant-2/"],
        ["/de/produkt/indoor-spielplatz-in-einer-bowlingbahn/", "/de/indoor-spielplatz-in-einer-bowlingbahn-blauer-spielspass/"],
        ["/de/produkt/indoor-spielplatz-im-fitnessstudio/", "/de/indoor-spielplatz-unterwasserwelt-im-fitnessstudio/"],
        ["/de/produkt/indoor-spielplatz-im-hotel-pastellparadies/", "/de/softplay-im-hotel-pastellparadies/"],
        ["/de/produkt/kids-area-indoor-spielplatz-im-restaurant/", "/de/kids-area-indoor-spielplatz-im-restaurant/"],
        ["/de/produkt/indoor-spielplatz-in-einer-bowlingbahn-2/", "/de/indoor-spielplatz-in-der-bowlingbahn/"],
        ["/de/produkt/spielraum-im-hotel-vulkan/", "/de/spielraum-im-hotel-vulkan/"],
        ["/de/produkt/indoor-spielplatz-im-restaurant-monsterchen/", "/de/indoor-spielplatz-im-restaurant-kleines-monster/"],
        ["/de/produkt/spielraum-pinkowo-im-restaurant/", "/de/spielraum-pinkowo-im-restaurant/"],
        ["/de/produkt/thematischer-spielraum-schloss/", "/de/thematischer-indoor-spielraum-schloss/"],
        ["/de/produkt/indoor-spielbereiche/", "/de/indoor-spielzentrum-wasserhai/"],
        ["/de/produkt/indoor-spielplatz/", "/de/indoor-spielhalle/"],
        ["/de/softplay-bereich-kinderwelt-in-einem-restaurant/", "/de/softplay-bereich-kinderwelt-in-einem-restaurant-2/"], // zdublowany slug w oryginale (bez tłumaczeń) → wersja z hreflang
        ["/de/shop-2/", "/de/3d-designs-fur-spielzimmer/"],
        ["/de/cart-2/", "/de/3d-designs-fur-spielzimmer/"],
        ["/de/checkout-2/", "/de/3d-designs-fur-spielzimmer/"],
        ["/de/kategoria-produktu/soft-play-de/", "/de/3d-designs-fur-spielzimmer/"],
        ["/de/produkt/", "/de/3d-designs-fur-spielzimmer/"],
        ["/de/my-account-2/", "/de/kundenbereich/"],
        ["/de/author/admin/", "/de/play-magazine-2/"],
        ["/de/play-magazine-2/page/1/", "/de/play-magazine-2/"],
        ["/de/category/indoor-spielplatze/page/1/", "/de/category/indoor-spielplatze/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // nl: 13 produktów WooCommerce → strony projektów (mapowanie po tłumaczeniach Polylang w oryginale).
      ...[
        ["/nl/produkt/indoor-speelruimte-in-een-hotel/", "/nl/indoor-speeltuin-in-een-hotel-2/"],
        ["/nl/produkt/indoor-speelruimte-in-een-restaurant/", "/nl/softplay-zone-kinderwereld-in-een-restaurant/"],
        ["/nl/produkt/indoor-speelruimte-in-een-bowlingcentrum/", "/nl/indoor-speeltuin-in-een-bowlingcentrum-blauwe-pret/"],
        ["/nl/produkt/indoor-speelruimte-in-een-sportschool/", "/nl/indoor-speeltuin-onderwaterwereld-in-een-sportschool/"],
        ["/nl/produkt/indoor-speeltuin-in-een-hotel-pastelparadijs/", "/nl/softplay-in-een-hotel-pastelparadijs/"],
        ["/nl/produkt/kids-area-indoor-speeltuin-in-een-restaurant/", "/nl/kids-area-indoor-speeltuin-in-een-restaurant/"],
        ["/nl/produkt/indoor-speeltuin-in-een-bowlingcentrum/", "/nl/indoor-speeltuin-in-een-bowlingcentrum/"],
        ["/nl/produkt/speelruimte-in-een-hotel-vulkaan/", "/nl/speelruimte-in-een-hotel-vulkaan/"],
        ["/nl/produkt/indoor-speeltuin-in-een-restaurant-monstermaatje/", "/nl/indoor-speeltuin-in-een-restaurant-monstertje/"],
        ["/nl/produkt/speelruimte-pinkowo-in-een-restaurant/", "/nl/speelruimte-pinkowo-in-een-restaurant/"],
        ["/nl/produkt/thematische-speelruimte-kasteel/", "/nl/thematische-indoor-speelruimte-kasteel/"],
        ["/nl/produkt/indoor-speelruimtes/", "/nl/indoor-speelcentrum-waterhaai/"],
        ["/nl/produkt/indoor-speeltuin/", "/nl/indoor-speeltuin/"],
        ["/nl/indoor-speeltuin-in-een-hotel/", "/nl/indoor-speeltuin-in-een-hotel-2/"], // zdublowany slug w oryginale (bez tłumaczeń) → wersja z hreflang
        ["/nl/shop-3/", "/nl/indoor-speeltuinen-3d-projecten/"],
        ["/nl/cart-3/", "/nl/indoor-speeltuinen-3d-projecten/"],
        ["/nl/checkout-3/", "/nl/indoor-speeltuinen-3d-projecten/"],
        ["/nl/kategoria-produktu/soft-play-nl/", "/nl/indoor-speeltuinen-3d-projecten/"],
        ["/nl/produkt/", "/nl/indoor-speeltuinen-3d-projecten/"],
        ["/nl/my-account-3/", "/nl/klantenomgeving/"],
        ["/nl/author/admin/", "/nl/play-magazine-4/"],
        ["/nl/play-magazine-4/page/1/", "/nl/play-magazine-4/"],
        ["/nl/category/binnenspeeltuinen/page/1/", "/nl/category/binnenspeeltuinen/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // fr: 13 produktów WooCommerce → strony projektów (mapowanie po tłumaczeniach Polylang w oryginale).
      ...[
        ["/fr/produkt/aire-de-jeux-interieure-dans-un-hotel/", "/fr/aire-de-jeux-interieure-dans-un-hotel/"],
        ["/fr/produkt/aire-de-jeux-interieure-dans-un-restaurant/", "/fr/aire-de-jeux-soft-play-monde-des-enfants-dans-un-restaurant/"],
        ["/fr/produkt/aire-de-jeux-interieure-dans-un-bowling/", "/fr/aire-de-jeux-interieure-dans-un-bowling-plaisir-bleu/"],
        ["/fr/produkt/aire-de-jeux-interieure-dans-une-salle-de-sport/", "/fr/aire-de-jeux-interieure-monde-sous-marin-dans-une-salle-de-sport/"],
        ["/fr/produkt/aire-de-jeux-interieure-a-lhotel-paradis-pastel/", "/fr/aire-de-jeux-soft-play-a-lhotel-paradis-pastel/"],
        ["/fr/produkt/kids-area-aire-de-jeux-interieure-dans-un-restaurant/", "/fr/kids-area-aire-de-jeux-interieure-dans-un-restaurant/"],
        ["/fr/produkt/aire-de-jeux-interieure-dans-un-bowling-2/", "/fr/aire-de-jeux-interieure-dans-un-bowling/"],
        ["/fr/produkt/salle-de-jeux-a-lhotel-volcan/", "/fr/salle-de-jeux-a-lhotel-volcan/"],
        ["/fr/produkt/aire-de-jeux-interieure-dans-un-restaurant-petit-monstre/", "/fr/aire-de-jeux-interieure-dans-un-restaurant-monstre-potworek/"],
        ["/fr/produkt/salle-de-jeux-pinkowo-dans-un-restaurant/", "/fr/salle-de-jeux-pinkowo-dans-un-restaurant/"],
        ["/fr/produkt/salle-de-jeux-thematique-chateau/", "/fr/salle-de-jeux-interieure-thematique-chateau/"],
        ["/fr/produkt/aires-de-jeux-interieures/", "/fr/salle-de-jeux-interieure-requin-aquatique/"],
        ["/fr/produkt/aire-de-jeux-interieure/", "/fr/salle-de-jeux-interieure/"],
        ["/fr/shop-4/", "/fr/3d-ontwerpen-voor-speelkamers/"],
        ["/fr/cart-4/", "/fr/3d-ontwerpen-voor-speelkamers/"],
        ["/fr/checkout-4/", "/fr/3d-ontwerpen-voor-speelkamers/"],
        ["/fr/kategoria-produktu/soft-play-fr/", "/fr/3d-ontwerpen-voor-speelkamers/"],
        ["/fr/produkt/", "/fr/3d-ontwerpen-voor-speelkamers/"],
        ["/fr/my-account-4/", "/fr/espace-client/"],
        ["/fr/author/admin/", "/fr/play-magazine-5/"],
        ["/fr/play-magazine-5/page/1/", "/fr/play-magazine-5/"],
        ["/fr/category/terrains-de-jeux-interieurs/page/1/", "/fr/category/terrains-de-jeux-interieurs/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // es: 13 produktów WooCommerce → strony projektów (mapowanie po tłumaczeniach Polylang w oryginale).
      ...[
        ["/es/produkt/parque-infantil-interior-en-un-hotel/", "/es/parque-infantil-interior-en-un-hotel/"],
        ["/es/produkt/parque-infantil-interior-en-un-restaurante/", "/es/area-de-soft-play-mundo-infantil-en-un-restaurante/"],
        ["/es/produkt/parque-infantil-interior-en-una-bolera/", "/es/parque-infantil-interior-en-una-bolera-diversion-azul/"],
        ["/es/produkt/parque-infantil-interior-en-un-gimnasio/", "/es/parque-infantil-interior-mundo-submarino-en-un-gimnasio/"],
        ["/es/produkt/parque-infantil-interior-en-un-hotel-paraiso-pastel/", "/es/zona-de-soft-play-en-hotel-paraiso-pastel/"],
        ["/es/produkt/kids-area-parque-infantil-interior-en-un-restaurante/", "/es/kids-area-parque-infantil-interior-en-un-restaurante/"],
        ["/es/produkt/parque-infantil-interior-en-una-bolera-2/", "/es/parque-infantil-interior-en-una-bolera/"],
        ["/es/produkt/sala-de-juegos-en-un-hotel-volcan/", "/es/sala-de-juegos-en-un-hotel-volcan/"],
        ["/es/produkt/parque-infantil-interior-en-un-restaurante-monstruito/", "/es/parque-infantil-interior-en-un-restaurante-monstruito/"],
        ["/es/produkt/sala-de-juegos-pinkowo-en-un-restaurante/", "/es/sala-de-juegos-pinkowo-en-un-restaurante/"],
        ["/es/produkt/sala-de-juegos-tematica-castillo/", "/es/sala-de-juegos-interior-tematica-castillo/"],
        ["/es/produkt/areas-de-juego-interiores/", "/es/sala-de-juego-interior-tiburon-acuatico/"],
        ["/es/produkt/parque-infantil-interior/", "/es/sala-de-juegos-interior/"],
        ["/es/shop-5/", "/es/parques-infantiles-interiores-proyectos-3d/"],
        ["/es/cart-5/", "/es/parques-infantiles-interiores-proyectos-3d/"],
        ["/es/checkout-5/", "/es/parques-infantiles-interiores-proyectos-3d/"],
        ["/es/kategoria-produktu/soft-play-es/", "/es/parques-infantiles-interiores-proyectos-3d/"],
        ["/es/kategoria-produktu/uncategorized-es/", "/es/parques-infantiles-interiores-proyectos-3d/"],
        ["/es/produkt/", "/es/parques-infantiles-interiores-proyectos-3d/"],
        ["/es/my-account-5/", "/es/area-de-clientes/"],
        ["/es/author/admin/", "/es/play-magazine-6/"],
        ["/es/play-magazine-6/page/1/", "/es/play-magazine-6/"],
        ["/es/category/parques-infantiles-interiores/page/1/", "/es/category/parques-infantiles-interiores/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // Strony „bezpłatna konsultacja” oryginału xx (formularz) – nowa witryna ich nie ma; trwale do kontaktu w tym samym
      // języku (decyzja 21.12.2026). Linki w treści prowadzą już bezpośrednio do kontaktu.
      ...[
        ["/en/consultation/", "/en/contact/"],
        ["/de/beratung/", "/de/kontakt-2/"],
        ["/nl/consultatie/", "/nl/contact-2/"],
        ["/fr/consultation-2/", "/fr/contact-3/"],
        ["/es/consultoria/", "/es/contacto/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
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
