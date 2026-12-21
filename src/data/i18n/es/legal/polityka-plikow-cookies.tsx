import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna ES – 1:1 z oryginału https://indoorplayconcept.com/es/politica-de-cookies/

export const cookiesSections: LegalSection[] = [
  {
    title: "1. Qué son las cookies",
    body: (
      <>
        <p>Fecha de la última actualización: 31.12.2025</p>
        <p>
          Las cookies son pequeños archivos de texto que se guardan en el dispositivo del usuario (ordenador, teléfono, tableta) durante el
          uso de un sitio web. Las cookies pueden apoyar el funcionamiento del Sitio, mejorar su seguridad y comodidad de uso, y permitir
          el análisis del tráfico.
        </p>
      </>
    ),
  },
  {
    title: "2. Quién utiliza cookies",
    body: (
      <>
        <p>Las cookies pueden ser establecidas por:</p>
        <ul>
          <li>Indoor Play Concept (cookies propias),</li>
          <li>terceros, si el Sitio utiliza sus herramientas (cookies de terceros).</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Para qué usamos las cookies",
    body: (
      <>
        <p>En el Sitio, las cookies pueden utilizarse para los siguientes fines:</p>
        <ol>
          <li>Cookies necesarias: garantizan el correcto funcionamiento del Sitio y de sus funciones básicas.</li>
          <li>Cookies funcionales: recuerdan la configuración y las elecciones del usuario (por ejemplo, preferencias).</li>
          <li>Cookies analíticas: ayudan a entender cómo los usuarios utilizan el Sitio (estadísticas, mejora del funcionamiento).</li>
          <li>
            Cookies de marketing: pueden servir para mostrar contenidos adaptados o realizar acciones publicitarias, si se utilizan dichas
            herramientas.
          </li>
        </ol>
        <p>Las categorías que se utilicen realmente dependen de la configuración del Sitio y de los consentimientos otorgados.</p>
      </>
    ),
  },
  {
    title: "4. Base para el uso de cookies y consentimiento",
    body: (
      <>
        <ul>
          <li>Las cookies necesarias pueden utilizarse sin consentimiento, ya que son imprescindibles para el funcionamiento del Sitio.</li>
          <li>
            En el caso de cookies analíticas, funcionales y de marketing, cuando la ley lo exija, las utilizamos sobre la base del
            consentimiento del usuario expresado en el banner de cookies o en los ajustes de privacidad.
          </li>
        </ul>
        <p>
          Puedes retirar tu consentimiento en cualquier momento o cambiar la configuración de cookies en el Sitio (si hay un panel de
          configuración disponible) o en la configuración del navegador.
        </p>
      </>
    ),
  },
  {
    title: "5. Cookies de terceros",
    body: (
      <p>
        Si utilizamos herramientas externas en el Sitio (por ejemplo, analíticas o de marketing), sus proveedores pueden utilizar sus
        propias cookies y tratar datos según sus propias normas, incluida su política de privacidad. Esto se aplica en particular a
        herramientas de estadísticas, medición de tráfico o campañas publicitarias, si están implementadas en el Sitio (Google Search
        Console, GA4, Microsoft Clarity).
      </p>
    ),
  },
  {
    title: "6. Cómo gestionar cookies en el navegador",
    body: (
      <>
        <p>
          Puedes gestionar las cookies por tu cuenta en la configuración del navegador, incluida la posibilidad de bloquearlas o
          eliminarlas. Ten en cuenta que desactivar algunas cookies puede afectar al funcionamiento del Sitio.
        </p>
        <p>Encontrarás instrucciones en la configuración de los navegadores, por ejemplo:</p>
        <ul>
          <li>Google Chrome</li>
          <li>Mozilla Firefox</li>
          <li>Microsoft Edge</li>
          <li>Safari</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Registros del servidor",
    body: (
      <p>
        Al utilizar el Sitio, nuestros sistemas pueden registrar automáticamente logs (por ejemplo, dirección IP, hora de la solicitud,
        información del navegador) con fines técnicos, administrativos y de seguridad. Estos datos se utilizan principalmente para
        garantizar el correcto funcionamiento del Sitio y protegerlo contra abusos.
      </p>
    ),
  },
  {
    title: "8. Cambios en la Política de Cookies",
    body: (
      <p>
        La Política de Cookies puede actualizarse en caso de cambios tecnológicos o legales. La versión vigente se publica en el Sitio.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału ES). */
export const cookiesPage: LegalPageContent = {
  title: "Política de Cookies",
  subtitle: "Protección y tratamiento de cookies",
  lead: "Descubre cómo cuidamos la protección de tus datos personales.",
  image: "/images/strony-prawne/hero.avif",
  sections: cookiesSections,
};
