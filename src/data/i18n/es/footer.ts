import type { PageKey } from "@/data/pages";
import type { NavLink } from "@/data/navigation";
import type { ContactLine, SocialNetwork } from "@/data/footer";
import { pages } from "./pages";

export type { ContactIcon, SocialNetwork, ContactLine } from "@/data/footer";

const path = (key: PageKey) => pages[key]!.path;

// Datos y etiquetas del pie de página del original /es/ (en el original los enlaces del pie apuntan a páginas PL/por defecto – aquí: equivalentes es).
export const company = {
  name: "Indoor Play Concept",
  contact: [
    { icon: "marker", text: "Aleje Jana Pawła II 13/220A" },
    { icon: "building", text: "37-450 Stalowa Wola, Poland" },
    { icon: "globe", text: "NIF IVA: PL8672111678" },
    { icon: "phone", text: "+48 663 960 969", href: "tel:+48663960969" },
    { icon: "envelope", text: "hello@indoorplayconcept.com", href: "mailto:hello@indoorplayconcept.com" },
    { icon: "calendar", text: "Horario de apertura: lun–vie 8:00–16:00" },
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
    title: "Navegación",
    links: [
      { label: "Inicio", href: path("home") },
      { label: "Proyectos", href: path("sale-zabaw-projekty-3d") },
      { label: "Sobre nosotros", href: path("o-nas") },
      { label: "Contacto", href: path("kontakt") },
    ],
  },
  {
    title: "Servicios",
    links: [
      { label: "Montaje", href: path("montaz-sal-zabaw") },
      { label: "Servicio", href: path("serwis-sal-zabaw") },
      { label: "Reforma", href: path("przebudowa") },
    ],
  },
  {
    title: "PARA INVERSORES",
    links: [
      { label: "Play Magazine", href: path("play-magazine") },
      { label: "Preguntas frecuentes", href: path("faq") },
      { label: "Calculadora de ROI", href: path("kalkulator-roi") },
      { label: "Proceso de colaboración", href: path("proces-wspolpracy") },
      { label: "Solicitud de servicio", href: path("zgloszenie-serwisowe") },
    ],
  },
  {
    title: "EMPRESA",
    links: [
      { label: "Área de cliente", href: path("strefa-klienta") },
      { label: "Carrera", href: path("kariera") },
      { label: "Conviértete en socio / proveedor", href: path("dostawcy") },
      { label: "Para medios / Press kit", href: path("media") },
    ],
  },
  {
    title: "Información",
    links: [
      { label: "Política de privacidad", href: path("polityka-prywatnosci") },
      { label: "Política de cookies", href: path("polityka-plikow-cookies") },
      { label: "Términos del servicio", href: path("regulamin-serwisu") },
      { label: "Declaración de accesibilidad", href: path("deklaracja-dostepnosci") },
      // Mapa strony dla ludzi w tym języku (strona nowej witryny; w oryginale nl link „Sitemap” → /nl/sitemap/).
      { label: "Mapa del sitio", href: path("mapa-strony") },
    ],
  },
];
