import { notFound } from "next/navigation";
import { getSite, intlLangs, sites } from "@/data/i18n";
import type { SiteContent } from "@/data/i18n/types";
import type { PageKey } from "@/data/pages";
import { isLang, type Lang } from "@/lib/locale";

/** Język z parametru trasy /[lang]/ – tylko zarejestrowane wersje inne niż PL, inaczej 404. */
export async function intlLang(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang) || lang === "pl" || !sites[lang]) notFound();
  return lang;
}

/** Segmenty adresu bez prefiksu języka: "/en/about-us/" → ["about-us"]; strona główna → []. */
export function slugOf(path: string, lang: Lang): string[] | undefined {
  const prefix = `/${lang}/`;
  if (!path.startsWith(prefix)) return undefined;
  return path.slice(prefix.length).split("/").filter(Boolean);
}

export type Resolved = { key: PageKey; page: number };

/** Klucz strony (PL) i numer strony listy dla adresu /[lang]/[...slug]/. */
export function resolveSlug(site: SiteContent, slug: string[]): Resolved | undefined {
  let page = 1;
  let segments = slug;
  const n = slug.length;
  // Paginacja: …/page/2/ (Play Magazine i archiwum kategorii, jak w WordPressie).
  if (n >= 3 && slug[n - 2] === "page" && /^[2-9]\d*$/.test(slug[n - 1])) {
    page = Number(slug[n - 1]);
    segments = slug.slice(0, n - 2);
  }
  const path = `/${site.lang}/${segments.join("/")}/`;
  for (const key of Object.keys(site.pages) as PageKey[]) {
    if (site.pages[key]?.path === path) return page === 1 || key === "play-magazine" || key === "category-wewnetrzne-place-zabaw" ? { key, page } : undefined;
  }
  return undefined;
}

export { getSite, intlLangs };
