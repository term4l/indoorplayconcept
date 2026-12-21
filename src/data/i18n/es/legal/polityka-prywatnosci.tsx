import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna ES – 1:1 z oryginału https://indoorplayconcept.com/es/politica-de-privacidad/

const EMAIL = "hello@indoorplayconcept.com";

export const privacySections: LegalSection[] = [
  {
    title: "1. Información general",
    body: (
      <>
        <p>Fecha de la última actualización: 31.12.2025</p>
        <p>
          La presente Política de privacidad describe las normas de tratamiento de los datos personales por Indoor Play Concept en relación
          con su actividad, que incluye la ejecución, el montaje y el servicio de parques infantiles interiores en Europa, así como en
          relación con el uso del sitio web, el contacto telefónico y por correo electrónico y la cooperación comercial.
        </p>
      </>
    ),
  },
  {
    title: "2. Responsable del tratamiento",
    body: (
      <>
        <p>El responsable del tratamiento de los datos personales es:</p>
        <p>
          <strong>Indoor Play Concept</strong>
          <br />
          Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Polska
          <br />
          NIF IVA: PL8672111678
          <br />
          tel.: +48 663 960 969
          <br />
          e-mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          Horario de contacto: lun–vie 8:00–16:00
        </p>
      </>
    ),
  },
  {
    title: "3. Qué datos podemos tratar",
    body: (
      <>
        <p>En función de la relación y la finalidad, podemos tratar en particular:</p>
        <ul>
          <li>
            <p>datos de identificación y de contacto (por ejemplo, nombre, apellidos, cargo, nombre de la empresa, e-mail, teléfono),</p>
          </li>
          <li>
            <p>datos de facturación (por ejemplo, dirección, NIF/IVA, datos para la factura),</p>
          </li>
          <li>
            <p>
              datos relativos a la prestación del servicio (por ejemplo, lugar de montaje, acuerdos de proyecto y de servicio,
              correspondencia),
            </p>
          </li>
          <li>
            <p>datos procedentes de la correspondencia y conversaciones (contenido de las consultas, acuerdos),</p>
          </li>
          <li>
            <p>
              datos técnicos relacionados con el uso del sitio (por ejemplo, dirección IP, identificadores de cookies, registros del
              servidor), si utilizas el Sitio.
            </p>
          </li>
        </ul>
        <p>
          Facilitar los datos es voluntario, pero puede ser necesario para celebrar o ejecutar un contrato, preparar una oferta, atender
          una consulta o cumplir obligaciones legales.
        </p>
      </>
    ),
  },
  {
    title: "4. Finalidades y bases legales del tratamiento",
    body: (
      <>
        <p>Tratamos los datos para las siguientes finalidades y sobre las siguientes bases legales:</p>
        <ol>
          <li>
            <p>
              Contacto y atención de consultas (teléfono, e-mail, formulario, correspondencia)
              <br />
              Base legal: artículo 6, apartado 1, letra f del RGPD (interés legítimo del responsable consistente en la comunicación y la
              atención de consultas) o artículo 6, apartado 1, letra b del RGPD cuando las actuaciones estén dirigidas a la celebración de
              un contrato.
            </p>
          </li>
          <li>
            <p>
              Preparación de la oferta, celebración y ejecución del contrato (ejecución, montaje, servicio)
              <br /> Base legal: artículo 6, apartado 1, letra b del RGPD (contrato o medidas precontractuales).
            </p>
          </li>
          <li>
            <p>
              Liquidaciones, contabilidad, impuestos (emisión de facturas, mantenimiento de documentación)
              <br />
              Base legal: artículo 6, apartado 1, letra c del RGPD (obligación legal).
            </p>
          </li>
          <li>
            <p>
              Ejercer reclamaciones y defenderse frente a reclamaciones (por ejemplo, disputas, reclamaciones)
              <br /> Base legal: artículo 6, apartado 1, letra f del RGPD (interés legítimo del responsable).
            </p>
          </li>
          <li>
            <p>
              Marketing de nuestros propios servicios (por ejemplo, envío de información comercial a clientes que facilitaron datos en el
              marco de la cooperación)
              <br />
              Base legal: artículo 6, apartado 1, letra f del RGPD (interés legítimo) o artículo 6, apartado 1, letra a del RGPD
              (consentimiento) si es necesario, así como la normativa sobre comunicaciones electrónicas (si es aplicable).
            </p>
          </li>
          <li>
            <p>
              Funcionamiento y seguridad del Sitio (estadísticas, seguridad, prevención de abusos)
              <br />
              Base legal: artículo 6, apartado 1, letra f del RGPD (interés legítimo).
            </p>
          </li>
        </ol>
      </>
    ),
  },
  {
    title: "5. Destinatarios de los datos",
    body: (
      <>
        <p>
          Los datos pueden ser comunicados a entidades que nos apoyan en el desarrollo de la actividad, únicamente en la medida necesaria,
          en particular a:
        </p>
        <ul>
          <li>
            <p>empresas de TI y proveedores de hosting,</p>
          </li>
          <li>
            <p>proveedores de correo electrónico y herramientas de comunicación,</p>
          </li>
          <li>
            <p>gestoría/asesoría contable y asesores,</p>
          </li>
          <li>
            <p>
              subcontratistas y socios que prestan servicios (por ejemplo, montaje, servicio, transporte) si es necesario para ejecutar
              el contrato,
            </p>
          </li>
          <li>
            <p>empresas de mensajería y transporte,</p>
          </li>
          <li>
            <p>autoridades públicas competentes cuando así lo exija la ley.</p>
          </li>
        </ul>
        <p>Cuando es necesario, celebramos acuerdos de encargo de tratamiento con las entidades que tratan datos en nuestro nombre.</p>
      </>
    ),
  },
  {
    title: "6. Transferencia de datos fuera del Espacio Económico Europeo",
    body: (
      <p>
        Por regla general, tratamos los datos dentro del EEE. Si, debido a las herramientas utilizadas (por ejemplo, correo, hosting,
        analítica), se produce una transferencia de datos fuera del EEE, garantizaremos las salvaguardas adecuadas exigidas por el RGPD,
        en particular las cláusulas contractuales tipo.
      </p>
    ),
  },
  {
    title: "7. Plazo de conservación de los datos",
    body: (
      <>
        <p>Conservamos los datos durante un período que depende de la finalidad:</p>
        <ul>
          <li>
            <p>
              datos relativos a contratos y prestación de servicios: durante la vigencia del contrato y posteriormente durante el plazo
              de prescripción de reclamaciones,
            </p>
          </li>
          <li>
            <p>documentos contables y fiscales: durante el período exigido por la normativa,</p>
          </li>
          <li>
            <p>
              datos de correspondencia: durante el tiempo necesario para la comunicación y el archivo de acuerdos, y no más allá del
              plazo de prescripción de reclamaciones,
            </p>
          </li>
          <li>
            <p>datos tratados sobre la base del consentimiento: hasta su retirada o hasta que se alcance la finalidad.</p>
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "8. Derechos de las personas afectadas",
    body: (
      <>
        <p>Tienes derecho a:</p>
        <ul>
          <li>
            <p>acceso a los datos,</p>
          </li>
          <li>
            <p>rectificación de los datos,</p>
          </li>
          <li>
            <p>supresión de los datos,</p>
          </li>
          <li>
            <p>limitación del tratamiento,</p>
          </li>
          <li>
            <p>portabilidad de los datos,</p>
          </li>
          <li>
            <p>oponerte al tratamiento (cuando la base sea el interés legítimo),</p>
          </li>
          <li>
            <p>
              retirar el consentimiento en cualquier momento (si el tratamiento se basa en el consentimiento), sin que ello afecte a la
              licitud del tratamiento previo a su retirada.
            </p>
          </li>
        </ul>
        <p>
          Para ejercer tus derechos, ponte en contacto con nosotros: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "9. Derecho a presentar una reclamación",
    body: (
      <p>
        Si consideras que tratamos los datos de forma ilícita, tienes derecho a presentar una reclamación ante la autoridad de control.
        En Polonia es el Presidente de la Oficina de Protección de Datos Personales (UODO).
      </p>
    ),
  },
  {
    title: "10. Toma de decisiones automatizada y elaboración de perfiles",
    body: (
      <p>
        No adoptamos decisiones que te afecten basadas exclusivamente en el tratamiento automatizado, incluida la elaboración de
        perfiles, que produzcan efectos jurídicos o te afecten significativamente de forma similar.
      </p>
    ),
  },
  {
    title: "11. Seguridad",
    body: (
      <p>
        Aplicamos medidas técnicas y organizativas adecuadas para proteger los datos frente a pérdida, acceso no autorizado,
        modificación o divulgación.
      </p>
    ),
  },
  {
    title: "12. Cambios en la Política de privacidad",
    body: (
      <p>
        Podemos actualizar la Política de privacidad en caso de cambios en la normativa, la tecnología o la forma de funcionamiento. La
        versión vigente se publica en el Sitio.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału ES). */
export const privacyPage: LegalPageContent = {
  title: "Política de privacidad",
  subtitle: "Protección y tratamiento de tus datos",
  lead: "Descubre cómo protegemos tus datos personales.",
  image: "/images/strony-prawne/hero.avif",
  sections: privacySections,
};
