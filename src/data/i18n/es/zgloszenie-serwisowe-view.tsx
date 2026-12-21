/** Treść strony /es/solicitud-de-servicio/ – 1:1 z oryginału es (elementy bez odpowiednika: PROPOZYCJE w uwagi/braki/es-widoki.md). */
import type { ServiceFormLabels } from "@/data/content/zgloszenie-serwisowe-view";

export const zgloszenieSerwisoweView = {
  hero: {
    image: "/images/zgloszenie-serwisowe/hero.webp",
    kicker: "Solicitud de servicio",
    title: "Reportar servicio Soft Play",
    lead: "Envíanos información y fotos. Con base en el material, prepararemos un diagnóstico preliminar, un presupuesto y la fecha disponible más cercana.",
  },
  accordion: {
    title: "¿Por qué Indoor Play Concept para el servicio de parques infantiles interiores?",
    body: (
      <>
        <p>
          Somos un equipo de especialistas en el servicio de parques infantiles interiores (Soft Play). Combinamos
          práctica de fabricación con experiencia de montaje, por eso diagnosticamos fallas rápidamente, realizamos
          reparaciones duraderas y documentamos todo conforme a las normas EN 1176 / EN 1177. Nuestro objetivo es simple:
          seguridad, continuidad operativa y el mínimo de paradas en tu instalación.
        </p>
        <h3>Qué reparamos y mantenemos</h3>
        <ul>
          <li>
            <strong>Sustitución de redes, fundas, espumas y cuerdas</strong>: ajuste de colores y gramaje, confección a
            medida.
          </li>
          <li>
            <strong>Reparación de la estructura</strong>: uniones, anclajes, perfiles, insonorización y reposición de
            elementos de protección.
          </li>
          <li>
            <strong>Servicio de atracciones</strong>: toboganes, obstáculos, puentes, circuitos de obstáculos y zonas
            para peques.
          </li>
          <li>
            <strong>Revisiones periódicas y auditoría de seguridad</strong> con informe y lista de recomendaciones.
          </li>
          <li>
            <strong>Repuestos</strong>: entrega rápida, también para instalaciones más antiguas (servicio multimarcas).
          </li>
        </ul>
        <h3>Cómo trabajamos</h3>
        <p>
          Ofrecemos servicio Soft Play en garantía y fuera de garantía, modalidades urgentes y trabajos fuera del horario
          de apertura. Para clientes B2B preparamos un SLA con tiempo de respuesta garantizado, y después de la visita
          recibes un informe de servicio con documentación fotográfica y la valoración de posibles piezas. Antes de
          llegar, solicitamos fotos o vídeo: esto acelera el diagnóstico y reduce el coste.
        </p>
        <h3>Por qué merece la pena</h3>
        <p>
          El mantenimiento regular reduce el riesgo de averías, mejora la experiencia de los visitantes y protege los
          ingresos en los picos de afluencia. Como fabricante y ejecutor, sabemos cómo planificar el servicio Soft Play
          para mantener la coherencia de colores, la estética y la seguridad, sin paradas innecesarias.
        </p>
        <h3>Para quién</h3>
        <p>
          Apoyamos salas de juego, centros comerciales, hoteles, parques de atracciones y operadores de cadenas.
          Independientemente de la escala, desde una sustitución rápida de la cubierta hasta una revisión completa EN
          1176/1177, ofrecemos una solución que realmente restablece el funcionamiento y la seguridad.
        </p>
      </>
    ),
  },
  buttons: {
    whatsappHref: "https://wa.me/48663960969",
    whatsapp: "Pregunta por WhatsApp",
    toForm: "Ir al formulario",
  },
  formSection: {
    heading: "Formulario de solicitud de servicio",
    intro: "Rellena los campos abajo…",
  },
  contact: {
    heading: "¿Tienes preguntas o prefieres hablar?",
    contact: "Contacto",
    projects: "Explora nuestros proyectos 3D",
  },
  links: {
    whatsapp: "https://wa.me/48663960969",
    mail: "mailto:biuro@indoorplayconcept.com?subject=Adjuntos%20para%20la%20solicitud%20de%20servicio",
    phone: "tel:+48663960969",
  },
  form: {
    submit: "Enviar solicitud",
    success: "Solicitud enviada. ¡Gracias! Te responderemos lo antes posible.",
    contact: {
      heading: "Datos de contacto",
      name: { label: "Nombre y apellidos*", placeholder: "Juan Pérez" },
      phone: { label: "Teléfono*", placeholder: "+48 ..." },
      email: { label: "Correo electrónico*", placeholder: "tu@mail.com" },
    },
    venue: {
      heading: "Local y ubicación",
      venue: { label: "Nombre del local*", placeholder: "p. ej. FunPark Zielona" },
      city: { label: "Ciudad*", placeholder: "Ciudad" },
      postalCode: { label: "Código postal", placeholder: "Código postal" },
      country: { label: "País", placeholder: "p. ej. Polonia / Alemania / EE. UU." },
      address: { label: "Dirección (calle, número)", placeholder: "Calle, número" },
    },
    map: {
      heading: "Acceso y aparcamiento — marca en el mapa",
      help: "Haz clic en el mapa para añadir marcadores:",
      hint: (
        <>
          Consejo: después de añadirlo, puedes <strong>arrastrar</strong> el pin a la ubicación exacta.
        </>
      ),
      parking: "Aparcamiento de servicio",
      entrance: "Entrada técnica",
      clearParking: "Eliminar aparcamiento",
      clearEntrance: "Eliminar entrada",
      current: "Actualmente: {mode}",
      parkingStatus: "Aparcamiento: {value}",
      entranceStatus: "Entrada: {value}",
      aria: "Mapa: haz clic para añadir un marcador",
      zoomIn: "Acercar",
      zoomOut: "Alejar",
    },
    issue: {
      heading: "Descripción del problema",
      issue: { label: "¿Qué ocurre?*", placeholder: "Describe brevemente la avería…" },
      priority: {
        label: "Prioridad*",
        options: [
          { value: "standard", label: "Estándar (≤120h)" },
          { value: "high", label: "Alto" },
          { value: "critical", label: "Crítico (seguridad)" },
        ],
      },
      date: "Fecha preferida",
      time: "Hora",
    },
    files: {
      heading: "Fotos / vídeo (máx. 12 archivos)",
      add: "Añadir archivos",
      whatsapp: "Enviar por WhatsApp",
      mail: "Enviar por correo",
      remove: "eliminar",
      skipped: "Se omitieron {skipped} archivo(s): máximo 4 MB en total y {max} archivos. Envía el material más grande por correo o por WhatsApp.",
      note: "Lo ideal: una foto general (contexto), un primer plano de la avería y un vídeo corto (si aplica).",
    },
    consent: "Doy mi consentimiento para ser contactado/a con el fin de gestionar la solicitud y para el tratamiento de mis datos conforme a la política de privacidad.",
    call: "Llamar",
    aside: {
      heading: "¿Qué acelera la gestión?",
      checklist: [
        "Fotos/vídeo con descripción de la ubicación de la avería",
        "Nombres de módulos, nivel, puntos de referencia cercanos",
        "Mención de la última revisión o reparaciones anteriores",
        "Franja horaria preferida (noche, temprano, después del cierre)",
        "Información de acceso técnico (entrada, ascensor, etc.)",
      ],
      note: (
        <>
          La solicitud por <strong>WhatsApp</strong> es gratuita y suele ser la más rápida…
        </>
      ),
    },
  } satisfies ServiceFormLabels,
};
