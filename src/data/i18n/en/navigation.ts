export type NavLink = {
  label: string;
  href: string;
  lang?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
  isLanguageSwitcher?: boolean;
};

// Lista języków (kody, etykiety, lang/ogLocale) jest wspólna dla wszystkich wersji – src/lib/locale.ts.
export { languages, type Language } from "@/lib/locale";
import { languageByCode } from "@/lib/locale";
import { languages } from "@/lib/locale";
import { pages } from "./pages";

export const currentLanguage = languageByCode("en");

const path = (key: keyof typeof pages): string => pages[key]!.path;

// Menu z nagłówka oryginału en. Pominięte (brak w en): „Zaprojektuj własną strefę” (Planner), „Proces współpracy”.
export const mainNav: NavItem[] = [
  { label: "Home", href: path("home") },
  { label: "3D Projects", href: path("sale-zabaw-projekty-3d") },
  {
    label: "Services",
    href: "#",
    children: [
      { label: "Indoor Playground Installation", href: path("montaz-sal-zabaw") },
      { label: "Soft Play Service", href: path("serwis-sal-zabaw") },
      { label: "Playroom Renovation", href: path("przebudowa") },
    ],
  },
  { label: "About Us", href: path("o-nas") },
  {
    label: "For The Investor",
    href: "#",
    children: [
      { label: "Play Magazine", href: path("play-magazine") },
      { label: "FAQ", href: path("faq") },
      { label: "ROI Calculator", href: path("kalkulator-roi") },
      { label: "Collaboration Process", href: path("proces-wspolpracy") },
      { label: "Service Request", href: path("zgloszenie-serwisowe") },
    ],
  },
  { label: "Contact", href: path("kontakt") },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Przycisk w nagłówku: jak w PL „IPC PLANNER 3D” → Planner 3D (decyzja 21.12.2026; w oryginale xx „Umów konsultację
// inwestycyjną” → strona konsultacji, której nowa witryna nie ma – przekierowana 308 na kontakt).
export const consultationCta = {
  label: "IPC PLANNER 3D",
  href: "https://planner3d.indoorplayconcept.com/",
};
