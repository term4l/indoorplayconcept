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
import { languages } from "@/lib/locale";

export const currentLanguage = languages[0];

export const mainNav: NavItem[] = [
  { label: "Strona Główna", href: "/pl/" },
  { label: "Projekty 3d", href: "/pl/sale-zabaw-projekty-3d/" },
  {
    label: "Usługi",
    href: "#",
    children: [
      { label: "Montaż", href: "/pl/montaz-sal-zabaw/" },
      { label: "Serwis", href: "/pl/serwis-sal-zabaw/" },
      { label: "Przebudowa", href: "/pl/przebudowa/" },
    ],
  },
  { label: "O nas", href: "/pl/o-nas/" },
  {
    label: "Dla inwestora",
    href: "#",
    children: [
      { label: "Play magazine", href: "/pl/play-magazine/" },
      { label: "FAQ", href: "/pl/faq/" },
      { label: "Kalkulator ROI", href: "/pl/kalkulator-roi/" },
      { label: "Proces współpracy", href: "/pl/proces-wspolpracy/" },
      { label: "Zgłoszenie serwisowe", href: "/pl/zgloszenie-serwisowe/" },
    ],
  },
  { label: "Kontakt", href: "/pl/kontakt/" },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Przycisk w nagłówku: od 24.11.2026 „IPC PLANNER 3D” zamiast „Umów konsultację inwestycyjną” (decyzja klienta);
// prowadzi do podstrony Plannera (od 26.11.2026 pod /pl/zaprojektuj-wlasna-strefe-zabaw/; stare adresy przekierowują).
export const consultationCta = {
  label: "IPC PLANNER 3D",
  href: "/pl/zaprojektuj-wlasna-strefe-zabaw/",
};
