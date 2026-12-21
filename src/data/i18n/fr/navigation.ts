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

// Przycisk w nagłówku: etykieta z oryginału fr (stare CTA „konsultacja inwestycyjna”); cel jak w PL – planner 3D,
// który nie ma wersji fr (uwagi/braki/fr-firmowe.md).
export const consultationCta = {
  label: "RÉSERVEZ UNE CONSULTATION D’INVESTISSEMENT",
  href: "https://planner3d.indoorplayconcept.com/",
};
