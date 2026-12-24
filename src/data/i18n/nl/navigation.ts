import type { PageKey } from "@/data/pages";
import { languageByCode } from "@/lib/locale";
import type { NavItem } from "@/data/navigation";
import { pages } from "./pages";

export type { NavLink, NavItem } from "@/data/navigation";
export { languages, type Language } from "@/lib/locale";
import { languages } from "@/lib/locale";

export const currentLanguage = languageByCode("nl");

const path = (key: PageKey) => pages[key]!.path;

// Menu z nagłówka oryginału /nl/ (etykiety 1:1; pozycje bez odpowiednika w nl pominięte – patrz uwagi/braki/nl-firmowe.md).
export const mainNav: NavItem[] = [
  { label: "Startpagina", href: path("home") },
  { label: "3D-Projecten", href: path("sale-zabaw-projekty-3d") },
  {
    label: "Diensten",
    href: "#",
    children: [
      { label: "Installatie van Indoor Speeltuinen", href: path("montaz-sal-zabaw") },
      { label: "Soft play service", href: path("serwis-sal-zabaw") },
      { label: "VERBOUWING", href: path("przebudowa") },
    ],
  },
  { label: "Over ons", href: path("o-nas") },
  {
    label: "Voor de Investeerder",
    href: "#",
    children: [
      { label: "Play Magazine", href: path("play-magazine") },
      { label: "FAQ", href: path("faq") },
      { label: "ROI-Calculator", href: path("kalkulator-roi") },
      { label: "Samenwerkingsproces", href: path("proces-wspolpracy") },
      { label: "Serviceaanvraag", href: path("zgloszenie-serwisowe") },
    ],
  },
  { label: "Contact", href: path("kontakt") },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Przycisk w nagłówku: jak w PL „IPC PLANNER 3D” → podstrona Plannera (od 24.12.2026 w każdym języku; wcześniej prosto do konfiguratora).
export const consultationCta = {
  label: "IPC PLANNER 3D",
  href: pages["zaprojektuj-wlasna-strefe-zabaw"]!.path,
};
