import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/RootDocument";
import { intlLangs, sites } from "@/data/i18n";
import { isLang } from "@/lib/locale";
import { rootMetadata } from "@/lib/seo";

/*
 * Root layout wersji językowych innych niż PL (/en/, /de/, /nl/, /fr/, /es/). Osobny root layout (grupa tras),
 * bo <html lang> zależy od języka. Prerenderowane są języki z src/data/i18n/index.ts; nieznany prefiks (/xx/)
 * dostaje dokument PL, a strona pod nim rzuca notFound() → 404 z nagłówkiem i stopką (jak przed podziałem
 * na grupy tras). Layout sam nie rzuca notFound(): błąd z root layoutu nie ma już boundary i dałby pustą powłokę.
 */
export const dynamicParams = true;

export function generateStaticParams() {
  return intlLangs().map((lang) => ({ lang }));
}

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default async function IntlLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const known = isLang(lang) && lang !== "pl" && Boolean(sites[lang]);
  return <RootDocument lang={known ? lang : "pl"}>{children}</RootDocument>;
}
