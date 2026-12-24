/** Stopka (fr) – dane i linki ze stopki oryginału fr (indoorplayconcept.com/fr/). */
import type { NavLink } from "./navigation";
import { pages } from "./pages";

export type { ContactIcon, SocialNetwork, ContactLine } from "@/data/footer";
import type { ContactLine, SocialNetwork } from "@/data/footer";

export const company = {
  name: "Indoor Play Concept",
  contact: [
    { icon: "marker", text: "Aleje Jana Pawła II 13/220A" },
    { icon: "building", text: "37-450 Stalowa Wola, Poland" },
    { icon: "globe", text: "N° de TVA : PL8672111678" },
    { icon: "phone", text: "+48 663 960 969", href: "tel:+48663960969" },
    { icon: "envelope", text: "hello@indoorplayconcept.com", href: "mailto:hello@indoorplayconcept.com" },
    { icon: "calendar", text: "Horaires d’ouverture : lun–ven 8:00–16:00" },
  ] satisfies ContactLine[],
  social: [
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/indoorplayconcept/" },
    { network: "linkedin", label: "Linkedin", href: "https://www.linkedin.com/company/indoorplayconcept" },
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/IndoorPlayConcept" },
    { network: "youtube", label: "Youtube", href: "https://www.youtube.com/@IndoorPlayConcept" },
  ] satisfies { network: SocialNetwork; label: string; href: string }[],
};

// Pominięte (brak w fr nowej witryny): „Plan du site” (w oryginale link do sitemap_index.xml) – uwagi/braki/fr-firmowe.md.
export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Navigation",
    links: [
      { label: "Accueil", href: pages.home!.path },
      { label: "Projets", href: pages["sale-zabaw-projekty-3d"]!.path },
      { label: "À propos", href: pages["o-nas"]!.path },
      { label: "Contact", href: pages.kontakt!.path },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Montage", href: pages["montaz-sal-zabaw"]!.path },
      { label: "Service", href: pages["serwis-sal-zabaw"]!.path },
      { label: "Réaménagement", href: pages.przebudowa!.path },
    ],
  },
  {
    title: "POUR LES INVESTISSEURS",
    links: [
      { label: "Play Magazine", href: pages["play-magazine"]!.path },
      { label: "FAQ", href: pages.faq!.path },
      { label: "Calculateur de ROI", href: pages["kalkulator-roi"]!.path },
      { label: "Processus de collaboration", href: pages["proces-wspolpracy"]!.path },
      { label: "Demande de service", href: pages["zgloszenie-serwisowe"]!.path },
    ],
  },
  {
    title: "ENTREPRISE",
    links: [
      { label: "Espace client", href: pages["strefa-klienta"]!.path },
      { label: "Carrières", href: pages.kariera!.path },
      { label: "Devenir partenaire / fournisseur", href: pages.dostawcy!.path },
      { label: "Pour les médias / Press kit", href: pages.media!.path },
    ],
  },
  {
    title: "Informations",
    links: [
      { label: "Politique de confidentialité", href: pages["polityka-prywatnosci"]!.path },
      { label: "Politique relative aux cookies", href: pages["polityka-plikow-cookies"]!.path },
      { label: "Conditions d’utilisation", href: pages["regulamin-serwisu"]!.path },
      { label: "Déclaration d’accessibilité", href: pages["deklaracja-dostepnosci"]!.path },
      // Mapa strony dla ludzi w tym języku (strona nowej witryny; w oryginale nl link „Sitemap” → /nl/sitemap/).
      { label: "Plan du site", href: pages["mapa-strony"]!.path },
    ],
  },
];
