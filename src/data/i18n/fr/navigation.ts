/** Nawigacja (fr) – menu nagłówka z oryginału fr (indoorplayconcept.com/fr/). */
import { languageByCode, languages } from "@/lib/locale";
import type { NavItem } from "@/data/navigation";
import { pages } from "./pages";

export type { NavLink, NavItem } from "@/data/navigation";
export { languages, type Language } from "@/lib/locale";

export const currentLanguage = languageByCode("fr");

// Brak w oryginale fr (pomijamy): „Proces współpracy” (menu Dla inwestora) – patrz uwagi/braki/fr-firmowe.md.
export const mainNav: NavItem[] = [
  { label: "Page d’accueil", href: pages.home!.path },
  { label: "Projets 3D", href: pages["sale-zabaw-projekty-3d"]!.path },
  {
    label: "Services",
    href: "#",
    children: [
      { label: "Installation", href: pages["montaz-sal-zabaw"]!.path },
      { label: "Service et maintenance", href: pages["serwis-sal-zabaw"]!.path },
      { label: "RÉAMÉNAGEMENT", href: pages.przebudowa!.path },
    ],
  },
  { label: "À propos de nous", href: pages["o-nas"]!.path },
  {
    label: "Pour l’investisseur",
    href: "#",
    children: [
      { label: "Play Magazine", href: pages["play-magazine"]!.path },
      { label: "FAQ", href: pages.faq!.path },
      { label: "Calculateur ROI", href: pages["kalkulator-roi"]!.path },
      { label: "Demande de Service", href: pages["zgloszenie-serwisowe"]!.path },
    ],
  },
  { label: "Contact", href: pages.kontakt!.path },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Przycisk w nagłówku: jak w PL „IPC PLANNER 3D” → Planner 3D (decyzja 21.12.2026; w oryginale xx „Umów konsultację
// inwestycyjną” → strona konsultacji, której nowa witryna nie ma – przekierowana 308 na kontakt).
export const consultationCta = {
  label: "IPC PLANNER 3D",
  href: "https://planner3d.indoorplayconcept.com/",
};
