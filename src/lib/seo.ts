import type { Metadata } from "next";
import { availableLangs, getSite } from "@/data/i18n";
import type { PageKey, PageSeo } from "@/data/pages";
import { languages, type Lang } from "./locale";
import { GOOGLE_SITE_VERIFICATION, LOGO_URL, SITE_NAME, SITE_URL, absoluteUrl } from "./site";

type MetaOptions = {
  /** Wersja językowa (domyślnie PL). */
  lang?: Lang;
  /** Nadpisuje canonical/url, np. dla kolejnych stron paginacji. */
  path?: string;
  /** Nadpisuje tytuł, np. "… - Strona 2 z 3". */
  title?: string;
};

/** Wpis rejestru SEO strony w danym języku; brak = błąd programisty (strona nie istnieje w tym języku). */
export function seoPage(key: PageKey, lang: Lang = "pl"): PageSeo {
  const page = getSite(lang).pages[key];
  if (!page) throw new Error(`Brak strony „${key}” w rejestrze języka „${lang}”`);
  return page;
}

/** Liczba stron listy (Play Magazine / archiwum kategorii) w danym języku; 1 dla zwykłych stron. */
function listPages(key: PageKey, lang: Lang): number {
  const { magazine } = getSite(lang);
  if (key === "play-magazine") return magazine.totalPages();
  if (key === "category-wewnetrzne-place-zabaw") return magazine.categoryTotalPages();
  return 1;
}

/**
 * Odnośniki hreflang strony: odpowiedniki w dostępnych językach plus x-default → wersja EN (a gdy jej nie ma – PL, dalej sama strona).
 * Dla kolejnych stron list (…/page/N/) wskazuje N-tą stronę w językach, które mają tyle stron (oryginał xx też miał
 * hreflang na stronie 2). Używane w <head> (pageMetadata) i w /sitemap.xml.
 */
export function hreflangFor(key: PageKey, lang: Lang, url: string): Record<string, string> {
  const page = seoPage(key, lang);
  const n = Number(/\/page\/(\d+)\/$/.exec(url)?.[1] ?? 1);
  const out: Record<string, string> = {};
  for (const [code, path] of Object.entries(page.hreflang ?? {})) {
    if (!path || code === "x-default" || !availableLangs().includes(code as Lang)) continue;
    if (n === 1) out[code] = path;
    else if (listPages(key, code as Lang) >= n) out[code] = `${path}page/${n}/`;
  }
  out["x-default"] = out.en ?? out.pl ?? url;
  return out;
}

export function pageMetadata(key: PageKey, { lang = "pl", path, title }: MetaOptions = {}): Metadata {
  const site = getSite(lang);
  const page = seoPage(key, lang);
  const url = path ?? page.path;
  const fullTitle = title ?? page.title;
  const isPaged = url !== page.path;
  const image = page.ogImage;
  const article = page.article;

  // Etykiety twittera jak w Yoast: dla wpisów autor + czas czytania, dla stron sam czas czytania.
  const twitterLabels: [string, string][] = [
    ...(article ? [[site.ui.seo.writtenBy, article.author] as [string, string]] : []),
    ...(page.readingTime ? [[site.ui.seo.readingTime, page.readingTime] as [string, string]] : []),
  ];

  return {
    title: { absolute: fullTitle },
    description: page.description,
    authors: article ? [{ name: article.author }] : undefined,
    alternates: {
      canonical: url,
      languages: hreflangFor(key, lang, url),
    },
    openGraph: {
      type: page.ogType ?? "article",
      locale: site.ogLocale,
      alternateLocale: languages.filter((l) => l.code !== lang).map((l) => l.ogLocale),
      title: fullTitle,
      description: page.description,
      url,
      siteName: SITE_NAME,
      images: image ? [{ url: image, ...page.ogImageSize }] : undefined,
      publishedTime: article?.publishedTime,
      modifiedTime: page.dateModified,
    },
    twitter: { card: "summary_large_image" },
    other: Object.fromEntries(
      twitterLabels.flatMap(([label, data], i) => [
        [`twitter:label${i + 1}`, label],
        [`twitter:data${i + 1}`, data],
      ]),
    ),
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  verification: { google: GOOGLE_SITE_VERIFICATION },
  // Ikony z paczki klienta (3.12.2026) w public/icons/; favicon.ico leży w public/. Manifest: src/app/manifest.ts.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  other: {
    "msapplication-TileImage": "/icons/icon-192.png",
  },
};

/**
 * Graf schema.org w układzie Yoast: WebPage (+ CollectionPage), obraz główny, okruszki, WebSite, Organization.
 * `extra` pozwala dołożyć węzły specyficzne dla strony (np. FAQPage, ContactPage).
 */
export function pageJsonLd(key: PageKey, { lang = "pl", path, extra = [] }: { lang?: Lang; path?: string; extra?: object[] } = {}) {
  const site = getSite(lang);
  const page = seoPage(key, lang);
  const url = absoluteUrl(path ?? page.path);
  const home = absoluteUrl(`/${lang}/`);
  const inLanguage = site.htmlLang;
  const homeName = site.ui.seo.home;
  const imageId = `${url}#primaryimage`;
  // primaryImage to ścieżka względna (/images/…) – w JSON-LD potrzebny adres bezwzględny.
  const primaryImage = page.primaryImage && absoluteUrl(page.primaryImage);
  const isHome = page.path === `/${lang}/`;
  // Autor artykułu: w rejestrze PL @id jest bezwzględny, w pakietach innych języków względny (/en/#/schema/person/…).
  const authorId = page.article ? (page.article.authorId.startsWith("/") ? absoluteUrl(page.article.authorId) : page.article.authorId) : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": page.collection ? ["WebPage", "CollectionPage"] : "WebPage",
        "@id": url,
        url,
        name: page.title,
        isPartOf: { "@id": `${home}#website` },
        ...(isHome && { about: { "@id": `${home}#organization` } }),
        ...(primaryImage && {
          primaryImageOfPage: { "@id": imageId },
          image: { "@id": imageId },
          thumbnailUrl: primaryImage,
        }),
        datePublished: page.datePublished,
        dateModified: page.dateModified,
        description: page.description,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage,
        ...(!page.collection && { potentialAction: [{ "@type": "ReadAction", target: [url] }] }),
      },
      ...(page.article
        ? [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              isPartOf: { "@id": url },
              author: { name: page.article.author, "@id": authorId },
              headline: page.article.headline,
              datePublished: page.datePublished,
              dateModified: page.dateModified,
              mainEntityOfPage: { "@id": url },
              wordCount: page.article.wordCount,
              publisher: { "@id": `${home}#organization` },
              ...(primaryImage && { image: { "@id": imageId }, thumbnailUrl: primaryImage }),
              articleSection: page.article.articleSection,
              inLanguage,
            },
          ]
        : []),
      ...(primaryImage
        ? [{ "@type": "ImageObject", inLanguage, "@id": imageId, url: primaryImage, contentUrl: primaryImage }]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: (isHome
          ? [{ name: homeName }]
          : [
              { name: homeName, item: home },
              ...(page.breadcrumbParent ? [{ name: page.breadcrumbParent.name, item: absoluteUrl(page.breadcrumbParent.path) }] : []),
              { name: page.breadcrumb },
            ]
        ).map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
      },
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: SITE_NAME,
        description: SITE_NAME,
        publisher: { "@id": `${home}#organization` },
        potentialAction: [
          {
            "@type": "SearchAction",
            target: { "@type": "EntryPoint", urlTemplate: `${home}?s={search_term_string}` },
            "query-input": { "@type": "PropertyValueSpecification", valueRequired: true, valueName: "search_term_string" },
          },
        ],
        inLanguage,
      },
      {
        "@type": "Organization",
        "@id": `${home}#organization`,
        name: SITE_NAME,
        url: home,
        logo: {
          "@type": "ImageObject",
          inLanguage,
          "@id": `${home}#/schema/logo/image/`,
          url: LOGO_URL,
          contentUrl: LOGO_URL,
          width: 305,
          height: 105,
          caption: SITE_NAME,
        },
        image: { "@id": `${home}#/schema/logo/image/` },
      },
      ...(authorId && site.persons[authorId] ? [site.persons[authorId]] : []),
      ...extra,
    ],
  };
}
