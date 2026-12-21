import type { Metadata } from "next";
import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { getSite, pathFor, sites } from "@/data/i18n";
import { isLang, type Lang } from "@/lib/locale";

async function currentLang(): Promise<Lang> {
  const value = await rootLang();
  // Nieznany prefiks (/xx/…) → dokument i teksty PL, jak na stronie 404 wersji polskiej.
  return typeof value === "string" && isLang(value) && sites[value] ? value : "pl";
}

export async function generateMetadata(): Promise<Metadata> {
  const site = getSite(await currentLang());
  return { title: site.ui.notFound.metaTitle, robots: { index: false } };
}

export default async function NotFound() {
  const lang = await currentLang();
  const site = getSite(lang);
  return (
    <div style={{ padding: "120px 16px", textAlign: "center" }}>
      <h1 style={{ color: "var(--c-text)" }}>{site.ui.notFound.title}</h1>
      <p>
        <Link href={pathFor(lang, "play-magazine") ?? `/${lang}/`} style={{ textDecoration: "underline" }}>
          {site.ui.notFound.back}
        </Link>
      </p>
    </div>
  );
}
