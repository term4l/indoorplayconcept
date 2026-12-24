// Fußbereich der deutschen Version – Daten und Etiketten 1:1 aus dem Fußbereich von indoorplayconcept.com/de/,
// Adressen aus ./pages. Struktur wie in src/data/footer.ts (PL).
import type { PageKey } from "@/data/pages";
import type { ContactLine, SocialNetwork } from "@/data/footer";
import type { NavLink } from "./navigation";
import { pages } from "./pages";

export type { ContactIcon, SocialNetwork, ContactLine } from "@/data/footer";

const href = (key: PageKey) => pages[key]!.path;

export const company = {
  name: "Indoor Play Concept",
  contact: [
    { icon: "marker", text: "Aleje Jana Pawła II 13/220A" },
    { icon: "building", text: "37-450 Stalowa Wola, Poland" },
    { icon: "globe", text: "USt-IdNr.: PL8672111678" },
    { icon: "phone", text: "+48 663 960 969", href: "tel:+48663960969" },
    { icon: "envelope", text: "hello@indoorplayconcept.com", href: "mailto:hello@indoorplayconcept.com" },
    { icon: "calendar", text: "Öffnungszeiten: Mo–Fr 8:00–16:00" },
  ] satisfies ContactLine[],
  social: [
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/indoorplayconcept/" },
    { network: "linkedin", label: "Linkedin", href: "https://www.linkedin.com/company/indoorplayconcept" },
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/IndoorPlayConcept" },
    { network: "youtube", label: "Youtube", href: "https://www.youtube.com/@IndoorPlayConcept" },
  ] satisfies { network: SocialNetwork; label: string; href: string }[],
};

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Navigation",
    links: [
      { label: "Startseite", href: href("home") },
      { label: "Projekte", href: href("sale-zabaw-projekty-3d") },
      { label: "Über uns", href: href("o-nas") },
      { label: "Kontakt", href: href("kontakt") },
    ],
  },
  {
    title: "Leistungen",
    links: [
      { label: "Montage", href: href("montaz-sal-zabaw") },
      { label: "Service", href: href("serwis-sal-zabaw") },
      { label: "Umbau", href: href("przebudowa") },
    ],
  },
  {
    title: "FÜR INVESTOREN",
    links: [
      { label: "Play Magazine", href: href("play-magazine") },
      { label: "FAQ", href: href("faq") },
      { label: "ROI-Rechner", href: href("kalkulator-roi") },
      { label: "Zusammenarbeitsprozess", href: href("proces-wspolpracy") },
      { label: "Serviceanfrage", href: href("zgloszenie-serwisowe") },
    ],
  },
  {
    title: "UNTERNEHMEN",
    links: [
      { label: "Kundenbereich", href: href("strefa-klienta") },
      { label: "Karriere", href: href("kariera") },
      { label: "Partner oder Lieferant werden", href: href("dostawcy") },
      { label: "Für Medien / Presse-Kit", href: href("media") },
    ],
  },
  {
    title: "Informationen",
    links: [
      { label: "Datenschutzrichtlinie", href: href("polityka-prywatnosci") },
      { label: "Cookie-Richtlinie", href: href("polityka-plikow-cookies") },
      { label: "Nutzungsbedingungen", href: href("regulamin-serwisu") },
      { label: "Erklärung zur Barrierefreiheit", href: href("deklaracja-dostepnosci") },
      // Mapa strony dla ludzi w tym języku (strona nowej witryny; w oryginale nl link „Sitemap” → /nl/sitemap/).
      { label: "Sitemap", href: href("mapa-strony") },
    ],
  },
];
