import { availableLangs, getSite } from "@/data/i18n";
import type { PageKey } from "@/data/pages";
import { hreflangFor } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

/*
 * Mapa strony /sitemap.xml – wszystkie wersje językowe w jednym pliku, każdy adres z odnośnikami hreflang
 * (xhtml:link) do swoich odpowiedników, jak zaleca Google dla stron wielojęzycznych.
 * Zamiast konwencji `app/sitemap.ts` własny handler, bo dołączamy arkusz XSL (public/sitemap.xsl): przeglądarka
 * pokazuje czytelną tabelę adresów, tak jak mapa Yoast w oryginale (sitemap_index.xml), a nie goły XML.
 */

export const dynamic = "force-static";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function urlEntry(path: string, lastModified?: string, alternates: Record<string, string> = {}) {
  const lines = [`    <loc>${escapeXml(absoluteUrl(path))}</loc>`];
  for (const [code, altPath] of Object.entries(alternates)) {
    if (altPath) lines.push(`    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(absoluteUrl(altPath))}" />`);
  }
  if (lastModified) lines.push(`    <lastmod>${escapeXml(lastModified)}</lastmod>`);
  return `  <url>\n${lines.join("\n")}\n  </url>`;
}

export function GET() {
  const entries: string[] = [];
  for (const lang of availableLangs()) {
    const { pages, magazine } = getSite(lang);
    for (const key of Object.keys(pages) as PageKey[]) {
      const page = pages[key]!;
      // hreflangFor pomija języki, których nie ma na nowej stronie, i dodaje x-default → wersja PL.
      entries.push(urlEntry(page.path, page.dateModified, hreflangFor(key, lang, page.path)));
    }
    // Kolejne strony Play Magazine i archiwum kategorii (z hreflang do tych samych stron w innych językach).
    for (let n = 2; n <= magazine.totalPages(); n++) {
      const path = magazine.pagePath(n);
      entries.push(urlEntry(path, pages["play-magazine"]?.dateModified, hreflangFor("play-magazine", lang, path)));
    }
    for (let n = 2; n <= magazine.categoryTotalPages(); n++) {
      const path = magazine.categoryPagePath(n);
      entries.push(urlEntry(path, pages["category-wewnetrzne-place-zabaw"]?.dateModified, hreflangFor("category-wewnetrzne-place-zabaw", lang, path)));
    }
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...entries,
    `</urlset>`,
    ``,
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
