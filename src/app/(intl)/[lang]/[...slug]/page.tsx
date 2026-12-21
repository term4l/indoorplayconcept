import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canRender, renderPage } from "@/components/pages/registry";
import { getSite, intlLangs } from "@/data/i18n";
import type { PageKey } from "@/data/pages";
import { fmt } from "@/lib/fmt";
import { intlLang, resolveSlug, slugOf, tryIntlLang } from "@/lib/intl-route";
import { pageMetadata } from "@/lib/seo";

/*
 * Wszystkie podstrony wersji językowych innych niż PL: /en/contact/, /de/ueber-uns/, /en/play-magazine-3/page/2/ …
 * Adres → klucz strony PL (przez rejestr języka) → widok z rejestru komponentów. Znane adresy są prerenderowane
 * (generateStaticParams); każdy inny jest renderowany na żądanie i kończy się notFound() → not-found.tsx w języku
 * strony (dynamicParams = false dawałoby surowe, angielskie 404 Next bez układu).
 */
export const dynamicParams = true;
export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string; slug: string[] }> };

export function generateStaticParams() {
  const params: { lang: string; slug: string[] }[] = [];
  for (const lang of intlLangs()) {
    const site = getSite(lang);
    for (const key of Object.keys(site.pages) as PageKey[]) {
      if (key === "home" || !canRender(key, lang)) continue;
      const slug = slugOf(site.pages[key]!.path, lang);
      if (!slug?.length) continue;
      params.push({ lang, slug });
      const total = listTotalPages(key, lang);
      for (let n = 2; n <= total; n++) params.push({ lang, slug: [...slug, "page", String(n)] });
    }
  }
  return params;
}

/** Liczba stron listy (Play Magazine / kategoria) w danym języku; 1 dla zwykłych stron. */
function listTotalPages(key: PageKey, lang: string): number {
  const { magazine } = getSite(lang as Parameters<typeof getSite>[0]);
  if (key === "play-magazine") return magazine.totalPages();
  if (key === "category-wewnetrzne-place-zabaw") return magazine.categoryTotalPages();
  return 1;
}

/** Adres → język, klucz strony i numer strony listy; undefined = nieznany adres (404). */
async function resolve(params: Props["params"]) {
  const lang = await tryIntlLang(params);
  if (!lang) return undefined;
  const { slug } = await params;
  const site = getSite(lang);
  const hit = resolveSlug(site, slug);
  if (!hit || hit.page > listTotalPages(hit.key, lang)) return undefined;
  const path = `/${lang}/${slug.join("/")}/`;
  return { lang, site, ...hit, path };
}

// Bez notFound() w generateMetadata – patrz intlLang() w src/lib/intl-route.ts.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const { lang, site, key, page, path } = r;
  if (page === 1) return pageMetadata(key, { lang });
  const total = listTotalPages(key, lang);
  return pageMetadata(key, { lang, path, title: `${site.pages[key]!.title} - ${fmt(site.ui.seo.pageOf, { n: page, total })}` });
}

export default async function IntlPage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, key, page, path } = r;
  const node = renderPage(key, lang, page, page > 1 ? path : undefined);
  if (node === undefined) notFound();
  return node;
}
