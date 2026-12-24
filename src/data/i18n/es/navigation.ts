import type { PageKey } from "@/data/pages";
import { languageByCode } from "@/lib/locale";
import type { NavItem } from "@/data/navigation";
import { pages } from "./pages";

export type { NavLink, NavItem } from "@/data/navigation";
export { languages, type Language } from "@/lib/locale";
import { languages } from "@/lib/locale";

export const currentLanguage = languageByCode("es");

const path = (key: PageKey) => pages[key]!.path;

// Menú del encabezado del original /es/ (etiquetas 1:1; posiciones sin equivalente en es omitidas – ver uwagi/braki/es-firmowe.md).
export const mainNav: NavItem[] = [
  { label: "Página Principal", href: path("home") },
  { label: "Proyectos 3D", href: path("sale-zabaw-projekty-3d") },
  {
    label: "Servicios",
    href: "#",
    children: [
      { label: "Instalación", href: path("montaz-sal-zabaw") },
      { label: "Servicio e inspecciones Soft play", href: path("serwis-sal-zabaw") },
      { label: "Reforma y modernización", href: path("przebudowa") },
    ],
  },
  { label: "Sobre Nosotros", href: path("o-nas") },
  {
    label: "Para el Inversor",
    href: "#",
    children: [
      { label: "Play Magazine", href: path("play-magazine") },
      { label: "FAQ", href: path("faq") },
      { label: "Calculadora ROI", href: path("kalkulator-roi") },
      { label: "Proceso de colaboración", href: path("proces-wspolpracy") },
      { label: "Reportar Servicio Soft Play", href: path("zgloszenie-serwisowe") },
    ],
  },
  { label: "Contacto", href: path("kontakt") },
  { label: currentLanguage.label, href: "#", children: languages, isLanguageSwitcher: true },
];

// Przycisk w nagłówku: jak w PL „IPC PLANNER 3D” → Planner 3D (decyzja 21.12.2026; w oryginale xx „Umów konsultację
// inwestycyjną” → strona konsultacji, której nowa witryna nie ma – przekierowana 308 na kontakt).
export const consultationCta = {
  label: "IPC PLANNER 3D",
  href: "https://planner3d.indoorplayconcept.com/",
};
