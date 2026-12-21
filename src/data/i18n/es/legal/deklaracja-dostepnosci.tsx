import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść ES – 1:1 z oryginału https://indoorplayconcept.com/es/declaracion-de-accesibilidad/

export const accessibilitySections: LegalSection[] = [
  {
    title: "Introducción",
    body: (
      <>
        <p>
          La presente declaración se aplica al sitio web indoorplayconcept.com, gestionado por Indoor Play Concept (IPC Rafał Nowicki).
          Nuestro objetivo es garantizar la accesibilidad digital de acuerdo con las directrices WCAG 2.1 en el nivel AA.
        </p>
        <p>Fecha de publicación de la declaración: 1 de agosto de 2024</p>
        <p>Fecha de la última actualización: 4 de octubre de 2025</p>
      </>
    ),
  },
  {
    title: "Estado de conformidad",
    body: (
      <p>
        El sitio web es parcialmente conforme con las directrices WCAG 2.1 en el nivel AA. A continuación enumeramos las limitaciones
        conocidas que planeamos corregir en el corto plazo.
      </p>
    ),
  },
  {
    title: "Limitaciones de accesibilidad conocidas",
    body: (
      <>
        <ul>
          <li>
            Control deslizante « antes/después »: falta de soporte completo por teclado y ausencia de atributos ARIA para el rol del
            control deslizante.
          </li>
          <li>Ventanas modales: falta de focus trap y descripciones ARIA incompletas.</li>
          <li>
            Enlace « Saltar al contenido »: actualmente no existe un atajo que permita omitir la navegación repetitiva.
          </li>
          <li>Foco visible: en algunos elementos puede ser menos perceptible.</li>
          <li>Animaciones: algunas animaciones no respetan el ajuste « Reducir movimiento ».</li>
          <li>Contraste de textos pequeños: algunos textos pequeños tienen un contraste insuficiente.</li>
        </ul>
        <p>Estas limitaciones no afectan al acceso a los contenidos clave. Estamos trabajando para mejorarlas de forma progresiva.</p>
      </>
    ),
  },
  {
    title: "Alcance del sitio y información técnica",
    body: (
      <ul>
        <li>El sitio web es responsive y está adaptado a dispositivos móviles.</li>
        <li>Los contenidos están organizados de forma semántica (encabezados, aria-labels).</li>
        <li>Las imágenes incluyen textos alternativos cuando es posible.</li>
        <li>Los formularios tienen etiquetas de campo claras.</li>
        <li>Navegadores compatibles: Chrome, Edge, Firefox, Safari.</li>
      </ul>
    ),
  },
  {
    title: "Metodología de evaluación de la conformidad",
    body: (
      <p>
        La evaluación inicial se realizó internamente: revisión de la semántica HTML, la navegación por teclado, el marcado ARIA, el
        contraste y el comportamiento de las ventanas modales. A medida que el sitio evolucione, planificamos revisiones periódicas y
        pruebas con usuarios.
      </p>
    ),
  },
  {
    title: "Notificación de problemas y contacto",
    body: (
      <>
        <p>Si encuentras dificultades al utilizar el sitio, ponte en contacto con nosotros:</p>
        <ul>
          <li>Correo electrónico: hello@indoorplayconcept.com</li>
          <li>
            Teléfono: <a href="tel:+48663960969">+48 663 960 969</a>
          </li>
        </ul>
        <p>
          Indica la URL de la subpágina, una descripción del problema y tus datos de contacto. Normalmente respondemos en un plazo de 14
          días laborables.
        </p>
        <p>
          Somos una entidad privada – esta declaración es voluntaria. Proporcionamos un canal de contacto alternativo (teléfono o correo
          electrónico) si algún contenido específico resulta inaccesible.
        </p>
      </>
    ),
  },
  {
    title: "Medidas de apoyo y formas alternativas de acceso",
    body: (
      <ul>
        <li>A petición, podemos facilitar el contenido en una forma más sencilla por correo electrónico.</li>
        <li>Describimos los materiales gráficos por escrito en nuestra respuesta.</li>
        <li>En el caso de los vídeos, facilitamos una transcripción a petición.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału ES). */
export const accessibilityPage: LegalPageContent = {
  title: "Declaración de accesibilidad",
  subtitle: (
    <>
      Accesibilidad del sitio web <br />
      indoorplayconcept.com
    </>
  ),
  lead: "Queremos que todas las personas – incluidas las personas con discapacidad – puedan utilizar nuestro sitio web cómodamente. A continuación describimos el estado de conformidad y cómo informar de los problemas.",
  image: "/images/play-magazine/marketing-sali-zabaw.avif",
  sections: accessibilitySections,
};
