/**
 * Dostęp do treści w danym języku (tylko w komponentach serwerowych – pakiet zawiera całą treść strony;
 * komponenty klienckie dostają potrzebne wycinki przez propsy).
 * Nowy język rejestruje się tutaj jedną linią, gdy ma gotowy pakiet src/data/i18n/<lang>/index.ts.
 */
import type { PageKey } from "@/data/pages";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { site as de } from "./de";
import { site as en } from "./en";
import { site as es } from "./es";
import { site as fr } from "./fr";
import { site as nl } from "./nl";
import { site as pl } from "./pl";
import type { SiteContent } from "./types";

export const sites: Partial<Record<Lang, SiteContent>> = { pl, en, de, nl, fr, es };

export const availableLangs = (): Lang[] => Object.keys(sites) as Lang[];
/** Języki renderowane przez src/app/(intl)/[lang]/** (wszystkie poza PL). */
export const intlLangs = (): Lang[] => availableLangs().filter((l) => l !== DEFAULT_LANG);

export function getSite(lang: Lang = DEFAULT_LANG): SiteContent {
  const site = sites[lang];
  if (!site) throw new Error(`Brak wersji językowej „${lang}” (src/data/i18n/${lang}/index.ts)`);
  return site;
}

/** Adres strony o kluczu PL w danym języku, np. pathFor("en", "kontakt") → "/en/contact/". */
export const pathFor = (lang: Lang, key: PageKey): string | undefined => getSite(lang).pages[key]?.path;

/** Strona (rejestr SEO) po adresie – w dowolnym dostępnym języku. */
export function pageByPathAnyLang(path: string): { lang: Lang; key: PageKey } | undefined {
  for (const lang of availableLangs()) {
    const pages = getSite(lang).pages;
    for (const key of Object.keys(pages) as PageKey[]) if (pages[key]?.path === path) return { lang, key };
  }
  return undefined;
}
