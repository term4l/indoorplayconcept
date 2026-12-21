/**
 * Języki strony. „pl” to wersja bazowa (src/app/(pl)/pl/**, treść w src/data/content/**);
 * pozostałe są renderowane przez src/app/(intl)/[lang]/** z treścią w src/data/i18n/<lang>/**.
 */
export const LANGS = ["pl", "en", "de", "nl", "fr", "es"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "pl";

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

export type Language = {
  code: Lang;
  /** Nazwa języka w nim samym (przełącznik języka). */
  label: string;
  /** Domyślny cel przełącznika (gdy bieżąca strona nie ma odpowiednika) – strona Play Magazine jak w oryginale. */
  href: string;
  /** Atrybut lang/hreflang (BCP 47). */
  lang: string;
  ogLocale: string;
};

export const languages: Language[] = [
  { code: "pl", label: "Polski", href: "/pl/play-magazine/", lang: "pl-PL", ogLocale: "pl_PL" },
  { code: "en", label: "English", href: "/en/play-magazine-3/", lang: "en-GB", ogLocale: "en_GB" },
  { code: "de", label: "Deutsch", href: "/de/play-magazine-2/", lang: "de-DE", ogLocale: "de_DE" },
  { code: "nl", label: "Nederlands", href: "/nl/play-magazine-4/", lang: "nl-NL", ogLocale: "nl_NL" },
  { code: "fr", label: "Français", href: "/fr/play-magazine-5/", lang: "fr-FR", ogLocale: "fr_FR" },
  { code: "es", label: "Español", href: "/es/play-magazine-6/", lang: "es-ES", ogLocale: "es_ES" },
];

export const languageByCode = (code: Lang): Language => languages.find((l) => l.code === code) ?? languages[0];

/** Język z początku ścieżki („/en/contact/” → „en”); brak prefiksu → „pl”. */
export function langFromPath(pathname: string): Lang {
  const first = pathname.split("/")[1] ?? "";
  return isLang(first) ? first : DEFAULT_LANG;
}
