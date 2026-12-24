import type { NavLink } from "./navigation";
import { pages } from "./pages";

export type ContactIcon = "marker" | "building" | "globe" | "phone" | "envelope" | "calendar";
export type SocialNetwork = "instagram" | "linkedin" | "facebook" | "youtube";

export type ContactLine = { icon: ContactIcon; text: string; href?: string };

const path = (key: keyof typeof pages): string => pages[key]!.path;

export const company = {
  name: "Indoor Play Concept",
  contact: [
    { icon: "marker", text: "Aleje Jana Pawła II 13/220A" },
    { icon: "building", text: "37-450 Stalowa Wola, Poland" },
    { icon: "globe", text: "VAT ID: PL8672111678" },
    { icon: "phone", text: "+48 663 960 969", href: "tel:+48663960969" },
    { icon: "envelope", text: "hello@indoorplayconcept.com", href: "mailto:hello@indoorplayconcept.com" },
    { icon: "calendar", text: "Opening hours: Mon–Fri 8:00–16:00" },
  ] satisfies ContactLine[],
  social: [
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/indoorplayconcept/" },
    { network: "linkedin", label: "Linkedin", href: "https://www.linkedin.com/company/indoorplayconcept" },
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/IndoorPlayConcept" },
    { network: "youtube", label: "Youtube", href: "https://www.youtube.com/@IndoorPlayConcept" },
  ] satisfies { network: SocialNetwork; label: string; href: string }[],
};

// Kolumny jak w stopce oryginału en. Pominięte (brak w en): „Proces współpracy”, „Mapa strony” (w oryginale link do sitemap_index.xml).
export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: path("home") },
      { label: "Projects", href: path("sale-zabaw-projekty-3d") },
      { label: "About us", href: path("o-nas") },
      { label: "Contact", href: path("kontakt") },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Installation", href: path("montaz-sal-zabaw") },
      { label: "Service", href: path("serwis-sal-zabaw") },
      { label: "Refurbishment", href: path("przebudowa") },
    ],
  },
  {
    title: "FOR INVESTORS",
    links: [
      { label: "Play Magazine", href: path("play-magazine") },
      { label: "FAQ", href: path("faq") },
      { label: "ROI Calculator", href: path("kalkulator-roi") },
      { label: "Collaboration Process", href: path("proces-wspolpracy") },
      { label: "Service Request", href: path("zgloszenie-serwisowe") },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "Client Portal", href: path("strefa-klienta") },
      { label: "Careers", href: path("kariera") },
      { label: "Become a Partner / Supplier", href: path("dostawcy") },
      { label: "For media / Press kit", href: path("media") },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Privacy Policy", href: path("polityka-prywatnosci") },
      { label: "Cookie Policy", href: path("polityka-plikow-cookies") },
      { label: "Terms of Service", href: path("regulamin-serwisu") },
      { label: "Accessibility Statement", href: path("deklaracja-dostepnosci") },
      // Mapa strony dla ludzi w tym języku (strona nowej witryny; w oryginale nl link „Sitemap” → /nl/sitemap/).
      { label: "Sitemap", href: path("mapa-strony") },
    ],
  },
];
