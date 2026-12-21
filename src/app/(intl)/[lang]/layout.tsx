import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { RootDocument } from "@/components/RootDocument";
import { intlLangs, sites } from "@/data/i18n";
import { isLang } from "@/lib/locale";
import { rootMetadata } from "@/lib/seo";

/*
 * Root layout wersji językowych innych niż PL (/en/, /de/, /nl/, /fr/, /es/). Osobny root layout (grupa tras),
 * bo <html lang> zależy od języka. Generowane są tylko języki zarejestrowane w src/data/i18n/index.ts;
 * wszystko inne pod /xx/ to 404.
 */
export const dynamicParams = false;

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
  if (!isLang(lang) || lang === "pl" || !sites[lang]) notFound();
  return <RootDocument lang={lang}>{children}</RootDocument>;
}
