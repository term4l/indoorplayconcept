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
      { label: "Service Request", href: path("zgloszenie-serwisowe") },
    ],
  },
  { label: "Contact", href: path("kontakt") },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Przycisk w nagłówku: etykieta z oryginału en („BOOK AN INVESTMENT CONSULTATION”, w oryginale → /en/consultation/);
// href jak w PL – Planner 3D (brak wersji en; patrz „Do dopytania” w uwagi/braki/en-firmowe.md).
export const consultationCta = {
  label: "BOOK AN INVESTMENT CONSULTATION",
  href: "https://planner3d.indoorplayconcept.com/",
};
