import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderPage } from "@/components/pages/registry";
import { intlLang } from "@/lib/intl-route";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata("home", { lang: await intlLang(params) });
}

/** Strona główna wersji językowej (/en/, /de/ …) – widok z rejestru komponentów, treść z src/data/i18n/<lang>/. */
export default async function IntlHomePage({ params }: Props) {
  const node = renderPage("home", await intlLang(params));
  if (node === undefined) notFound();
  return node;
}
