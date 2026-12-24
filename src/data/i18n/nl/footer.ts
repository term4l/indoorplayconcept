import type { PageKey } from "@/data/pages";
import type { NavLink } from "@/data/navigation";
import type { ContactLine, SocialNetwork } from "@/data/footer";
import { pages } from "./pages";

export type { ContactIcon, SocialNetwork, ContactLine } from "@/data/footer";

const path = (key: PageKey) => pages[key]!.path;

// Dane i etykiety ze stopki oryginału /nl/ (w oryginale linki stopki wskazują strony PL/domyślne – tu: odpowiedniki nl).
export const company = {
  name: "Indoor Play Concept",
  contact: [
    { icon: "marker", text: "Aleje Jana Pawła II 13/220A" },
    { icon: "building", text: "37-450 Stalowa Wola, Poland" },
    { icon: "globe", text: "Btw-nummer: PL8672111678" },
    { icon: "phone", text: "+48 663 960 969", href: "tel:+48663960969" },
    { icon: "envelope", text: "hello@indoorplayconcept.com", href: "mailto:hello@indoorplayconcept.com" },
    { icon: "calendar", text: "Openingstijden: ma–vr 8:00–16:00" },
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
    title: "Navigatie",
    links: [
      { label: "Home", href: path("home") },
      { label: "Projecten", href: path("sale-zabaw-projekty-3d") },
      { label: "Over ons", href: path("o-nas") },
      { label: "Contact", href: path("kontakt") },
    ],
  },
  {
    title: "Diensten",
    links: [
      { label: "Montage", href: path("montaz-sal-zabaw") },
      { label: "Service", href: path("serwis-sal-zabaw") },
      { label: "Verbouwing", href: path("przebudowa") },
    ],
  },
  {
    title: "VOOR INVESTEERDERS",
    links: [
      { label: "Play Magazine", href: path("play-magazine") },
      { label: "FAQ", href: path("faq") },
      { label: "ROI-calculator", href: path("kalkulator-roi") },
      { label: "Samenwerkingsproces", href: path("proces-wspolpracy") },
      { label: "Serviceverzoek", href: path("zgloszenie-serwisowe") },
    ],
  },
  {
    title: "BEDRIJF",
    links: [
      { label: "Klantenportaal", href: path("strefa-klienta") },
      { label: "Carrière", href: path("kariera") },
      { label: "Word partner / leverancier", href: path("dostawcy") },
      { label: "Voor de media / perskit", href: path("media") },
    ],
  },
  {
    title: "Informatie",
    links: [
      { label: "Privacybeleid", href: path("polityka-prywatnosci") },
      { label: "Cookiebeleid", href: path("polityka-plikow-cookies") },
      { label: "Servicevoorwaarden", href: path("regulamin-serwisu") },
      { label: "Toegankelijkheidsverklaring", href: path("deklaracja-dostepnosci") },
      // Mapa strony dla ludzi w tym języku (strona nowej witryny; w oryginale nl link „Sitemap” → /nl/sitemap/).
      { label: "Sitemap", href: path("mapa-strony") },
    ],
  },
];
