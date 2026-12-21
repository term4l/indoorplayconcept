// Navigation der deutschen Version – Etiketten 1:1 aus dem Kopfbereich von indoorplayconcept.com/de/,
// Adressen aus ./pages (pages[key].path). Struktur und Reihenfolge wie in src/data/navigation.ts (PL).
import { languageByCode } from "@/lib/locale";
import type { PageKey } from "@/data/pages";
import type { NavItem } from "@/data/navigation";
import { pages } from "./pages";

export type { NavLink, NavItem } from "@/data/navigation";
// Die Sprachliste (Codes, Etiketten, lang/ogLocale) ist für alle Versionen gleich – src/lib/locale.ts.
export { languages, type Language } from "@/lib/locale";
import { languages } from "@/lib/locale";

export const currentLanguage = languageByCode("de");

const href = (key: PageKey) => pages[key]!.path;

export const mainNav: NavItem[] = [
  { label: "Homepage", href: href("home") },
  { label: "3D-Projekte", href: href("sale-zabaw-projekty-3d") },
  {
    label: "Dienstleistungen",
    href: "#",
    children: [
      { label: "Montage", href: href("montaz-sal-zabaw") },
      { label: "Service", href: href("serwis-sal-zabaw") },
      { label: "UMBAU", href: href("przebudowa") },
    ],
  },
  { label: "Über uns", href: href("o-nas") },
  {
    label: "Für den Investor",
    href: "#",
    children: [
      { label: "Play Magazine", href: href("play-magazine") },
      { label: "FAQ", href: href("faq") },
      { label: "ROI-KALKULATOR", href: href("kalkulator-roi") },
      { label: "Serviceanfrage", href: href("zgloszenie-serwisowe") },
    ],
  },
  { label: "Kontakt", href: href("kontakt") },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Schaltfläche im Kopfbereich: das Original de zeigt „BUCHEN SIE EINE INVESTITIONSBERATUNG“ (-> /de/beratung/, eine Seite,
// die die neue Website nicht hat). Gemäß Vorgabe führt die Schaltfläche zum 3D-Planer (hat keine deutsche Version).
export const consultationCta = {
  label: "BUCHEN SIE EINE INVESTITIONSBERATUNG",
  href: "https://planner3d.indoorplayconcept.com/",
};
