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
      { label: "Zusammenarbeitsprozess", href: href("proces-wspolpracy") },
      { label: "Serviceanfrage", href: href("zgloszenie-serwisowe") },
    ],
  },
  { label: "Kontakt", href: href("kontakt") },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Przycisk w nagłówku: jak w PL „IPC PLANNER 3D” → podstrona Plannera (od 24.12.2026 w każdym języku; wcześniej prosto do konfiguratora).
export const consultationCta = {
  label: "IPC PLANNER 3D",
  href: pages["zaprojektuj-wlasna-strefe-zabaw"]!.path,
};
