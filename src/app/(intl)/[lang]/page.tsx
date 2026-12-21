import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderPage } from "@/components/pages/registry";
import { intlLang, tryIntlLang } from "@/lib/intl-route";
import { pageMetadata } from "@/lib/seo";

// Nieznany prefiks (/xx/) renderowany na żądanie: intlLang() → notFound() → strona 404 z układem (zob. layout.tsx).
export const dynamicParams = true;
export const dynamic = "force-static";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await tryIntlLang(params);
  return lang ? pageMetadata("home", { lang }) : {};
}

/** Strona główna wersji językowej (/en/, /de/ …) – widok z rejestru komponentów, treść z src/data/i18n/<lang>/. */
export default async function IntlHomePage({ params }: Props) {
  const node = renderPage("home", await intlLang(params));
  if (node === undefined) notFound();
  return node;
}
