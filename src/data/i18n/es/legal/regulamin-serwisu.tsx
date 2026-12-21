import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna ES – 1:1 z oryginału https://indoorplayconcept.com/es/terminos-y-condiciones-del-sitio/

const EMAIL = "hello@indoorplayconcept.com";

export const termsSections: LegalSection[] = [
  {
    title: "Introducción",
    body: (
      <>
        <p>Fecha de última actualización: 4 de octubre de 2025</p>
        <p>
          Los presentes términos y condiciones (“Términos”) establecen las reglas de uso del sitio web{" "}
          <a href="http://www.indoorplayconcept.com">www.indoorplayconcept.com</a>.
        </p>
      </>
    ),
  },
  {
    title: "1. Disposiciones generales",
    body: (
      <ul>
        <li>El propietario del sitio web es Indoor Play Concept, Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Polonia.</li>
        <li>El uso del sitio web implica la aceptación de estos Términos.</li>
        <li>
          Contacto: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </li>
      </ul>
    ),
  },
  {
    title: "2. Alcance de los servicios y funcionalidades",
    body: (
      <ul>
        <li>
          El sitio web es de carácter informativo y de presentación y se refiere al diseño, la producción y el montaje de parques
          infantiles interiores.
        </li>
        <li>
          Ponemos a disposición formularios: de contacto, de reclutamiento (Carrera) y para proveedores (Proveedores) para enviar
          consultas y ofertas.
        </li>
        <li>El sitio web no realiza ventas en línea ni ofrece pagos electrónicos.</li>
      </ul>
    ),
  },
  {
    title: "3. Reglas de uso del sitio web",
    body: (
      <ul>
        <li>Utiliza el sitio web de acuerdo con la ley, las buenas costumbres y estos Términos.</li>
        <li>Está prohibido publicar contenidos ilegales, ofensivos, publicitarios (spam) o que vulneren derechos de terceros.</li>
        <li>
          Están prohibidas las acciones que puedan interrumpir el funcionamiento del sitio web (por ejemplo, intentos de ataque o scripts
          de automatización).
        </li>
        <li>El uso de los datos de contacto con fines de marketing requiere el consentimiento previo del propietario del sitio web.</li>
      </ul>
    ),
  },
  {
    title: "4. Responsabilidad",
    body: (
      <ul>
        <li>
          Nos esforzamos para que la información del sitio web sea actual y fiable; no obstante, pueden producirse omisiones o cambios
          tras la publicación.
        </li>
        <li>
          El sitio web puede contener enlaces a sitios externos. No somos responsables del contenido ni de las políticas de privacidad de
          terceros.
        </li>
        <li>Los contenidos del sitio web son informativos y no constituyen una oferta en el sentido del Código Civil.</li>
      </ul>
    ),
  },
  {
    title: "5. Derechos de autor",
    body: (
      <ul>
        <li>
          Los materiales del sitio web (textos, gráficos, fotos, proyectos, vídeos) están protegidos por derechos de autor. Titular:
          Indoor Play Concept, IPC Rafał Nowicki, o los licenciatarios.
        </li>
        <li>Se prohíbe copiar y difundir los contenidos sin consentimiento por escrito, salvo que se indique expresamente lo contrario.</li>
      </ul>
    ),
  },
  {
    title: "6. Datos personales y contacto",
    body: (
      <>
        <p>
          Las reglas sobre el tratamiento de datos personales y cookies se describen en la Política de Privacidad y la Política de
          Cookies.
        </p>
        <p>
          Para asuntos relacionados con el sitio web, contacta con: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "7. Cambios en los Términos y ley aplicable",
    body: (
      <ul>
        <li>
          Indoor Play Concept se reserva el derecho de modificar estos Términos; la nueva versión entra en vigor en el momento de su
          publicación en el sitio web.
        </li>
        <li>En los asuntos no regulados, se aplicará la legislación polaca.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału ES). */
export const termsPage: LegalPageContent = {
  title: "Términos y condiciones del sitio",
  subtitle: "Reglas de uso del sitio web",
  lead: "Reglas claras, responsabilidad y derechos de los usuarios.",
  image: "/images/strony-prawne/hero.avif",
  sections: termsSections,
};
