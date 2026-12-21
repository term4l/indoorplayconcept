import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canRender, renderPage } from "@/components/pages/registry";
import { getSite, intlLangs } from "@/data/i18n";
import type { PageKey } from "@/data/pages";
import { fmt } from "@/lib/fmt";
import { intlLang, resolveSlug, slugOf } from "@/lib/intl-route";
import { pageMetadata } from "@/lib/seo";

/*
 * Wszystkie podstrony wersji językowych innych niż PL: /en/contact/, /de/ueber-uns/, /en/play-magazine-3/page/2/ …
 * Adres → klucz strony PL (przez rejestr języka) → widok z rejestru komponentów. Tylko statycznie wygenerowane
 * adresy istnieją (dynamicParams = false); strony bez treści w danym języku nie są generowane.
 */
export const dynamicParams = false;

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

async function resolve(params: Props["params"]) {
  const lang = await intlLang(params);
  const { slug } = await params;
  const site = getSite(lang);
  const hit = resolveSlug(site, slug);
  if (!hit || hit.page > listTotalPages(hit.key, lang)) notFound();
  const path = `/${lang}/${slug.join("/")}/`;
  return { lang, site, ...hit, path };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, site, key, page, path } = await resolve(params);
  if (page === 1) return pageMetadata(key, { lang });
  const total = listTotalPages(key, lang);
  return pageMetadata(key, { lang, path, title: `${site.pages[key]!.title} - ${fmt(site.ui.seo.pageOf, { n: page, total })}` });
}

export default async function IntlPage({ params }: Props) {
  const { lang, key, page, path } = await resolve(params);
  const node = renderPage(key, lang, page, page > 1 ? path : undefined);
  if (node === undefined) notFound();
  return node;
}
