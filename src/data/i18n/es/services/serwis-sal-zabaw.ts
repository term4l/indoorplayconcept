import type { ServicePageContent } from "@/components/pages/services/types";

const WHITE = "#ffffff";
const ROSE = "#f43f5e";
const ASK: { label: string; href: string } = { label: "Consulta el paquete", href: "/es/contacto/" };

export const serwisContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/serwis-sal-zabaw/hero.webp",
    kicker: "Servicio y mantenimiento de zonas soft play",
    h1: "kicker",
    kickerStyle: "labelBold",
    title: "Servicio e inspecciones Soft play",
    titleSize: 32,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    // Pogrubiona fraza jak w oryginale es.
    lead: ["El servicio de tu zona soft play garantiza la continuidad de funcionamiento: respuesta rápida, cumplimiento de EN 1176/1177 y documentación completa dentro de ", { strong: "Servicio e inspecciones Soft play" }, "."],
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "El servicio protege tu inversión" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Seguridad y cumplimiento",
              text: "Controles realizados según EN 1176/1177, con actas y recomendaciones, listos para auditorías y para la aseguradora.",
            },
            {
              icon: { name: "fileCheckSolid", color: WHITE },
              title: "Previsibilidad de costes",
              text: "La detección temprana del desgaste y de las piezas a sustituir reduce paradas costosas y reparaciones de emergencia en tu espacio soft play.",
            },
            {
              icon: { name: "clock" },
              title: "Imagen e ingresos",
              text: "Una zona bien cuidada genera confianza en los padres y un flujo constante. Actuamos rápido para no bloquear las ventas.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Alcance de nuestros servicios" },
        {
          type: "cards",
          titleColor: "#d4d4d4",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 2,
          tone: "glass",
          items: [
            {
              icon: { name: "clipboardList", color: WHITE },
              title: "Inspecciones periódicas",
              text: "Revisión de la estructura, fijaciones, redes, espumas, recubrimientos y el desgaste de otros materiales. Informe PDF más recomendaciones y prioridades de reparación.",
              list: ["Pruebas funcionales y de seguridad", "Lista de piezas y presupuesto de reparaciones", "Cumplimiento de EN 1176/1177"],
            },
            {
              icon: { name: "wrench", color: WHITE },
              title: "Mantenimiento y reparaciones",
              text: "Sustitución de elementos desgastados, reposición de recubrimientos, tensado de redes, apriete de uniones y reparaciones mecánicas y estéticas en sistemas soft play.",
              list: ["Piezas estándar en stock", "Trabajos fuera del horario de apertura", "Documentación posterior a la intervención"],
            },
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Higiene y desinfección",
              text: "Limpieza de elementos tapizados, paneles y redes con productos profesionales adecuados para instalaciones soft play.",
              list: ["Plan de higiene adaptado a la instalación", "Productos con certificación", "Limpieza de piscinas de bolas o de fosos de espuma"],
            },
            {
              icon: { name: "message", color: WHITE },
              title: "Modernización y ampliación",
              text: "Asesoramiento e instalación de nuevos módulos (por ejemplo paneles interactivos), sustitución por generaciones más nuevas y ajuste del diseño según el flujo de visitantes en zonas soft play.",
              list: ["Auditoría de atractivo de la zona", "Diferentes opciones de precio", "Ejecución llave en mano"],
            },
            {
              icon: { name: "clock", color: "var(--c-blue)" },
              title: "Servicio de emergencia",
              text: "Normalmente respondemos en ≤ 120 h, y en casos críticos es posible intervenir en 24 h. Minimizamos las paradas y operamos en toda la Unión Europea.",
              tone: "info",
              wide: true,
              titleColor: "#e5e7eb",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Estándar de servicio" },
        {
          type: "prose",
          sizeMobile: 14,
          paragraphs: ["Clasificamos cada aviso por prioridad, para que puedas contar con tiempos de respuesta y reparación previsibles."],
        },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "alert", color: ROSE },
              title: "Seguridad y cumplimiento",
              text: "Respuesta inmediata en caso de riesgo de seguridad o interrupción del funcionamiento de la zona.",
              rows: [
                ["Respuesta", "≤ 24h"],
                ["Reparación", "hasta 48 h"],
                ["Disponibilidad", "7 días a la semana"],
              ],
            },
            {
              icon: { name: "clock", color: "#d1a81e" },
              title: "Aviso estándar",
              text: "Avisos habituales de reparación y mantenimiento, sin riesgo de seguridad.",
              rows: [
                ["Respuesta", "≤ 120h"],
                ["Reparación", "hasta 72 h"],
                ["Disponibilidad", "lun-vie"],
              ],
            },
            {
              icon: { name: "clipboardList", color: "#0ea5e9" },
              title: "Revisión periódica",
              text: "Revisiones técnicas planificadas conforme a EN 1176/1177 y al calendario del cliente.",
              rows: [
                ["Programación de la fecha", "con antelación"],
                ["Tiempo en el lugar", "5-10 días (típico)"],
                ["Documentos", "Informe PDF más recomendaciones"],
              ],
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Por qué los propietarios eligen el servicio IPC" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              title: "Especialización en sistemas soft play y parques de trampolines",
              text: "Trabajamos exclusivamente en nuestro sector: soft play, parques de trampolines, circuitos ninja y estructuras modulares. Así conocemos cada detalle, cada norma y los posibles problemas técnicos antes de que aparezcan.",
            },
            {
              title: "Componentes originales o equivalentes",
              text: "Priorizamos piezas originales de nuestra producción. Si atendemos una instalación de otro fabricante, seleccionamos sustitutos certificados con parámetros comparables para mantener la seguridad y la estética.",
            },
            {
              title: "Documentación y certificados",
              text: "Después de cada visita recibes un paquete completo: acta de servicio, informe fotográfico y confirmación de cumplimiento con EN 1176/1177, listo para auditoría y aseguradora.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Paquetes de servicio para soft play" },
        {
          type: "cards",
          cols: 3,
          tone: "blue",
          titleSize: 22,
          titleSizeMobile: 17,
          items: [
            {
              title: "Basic",
              list: ["1 revisión al año", "Descuento en piezas", "Respuesta estándar (≤ 96 h)"],
              button: ASK,
            },
            {
              title: "Business",
              tone: "amber",
              list: ["2 revisiones al año", "Formación del personal", "Prioridad en el calendario"],
              button: ASK,
            },
            {
              title: "Premium",
              tone: "green",
              list: ["4 revisiones al año", "Ruta de atención prioritaria", "Atención de servicio ampliada"],
              button: ASK,
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Cuándo conviene solicitar el servicio" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          titleSize: 16,
          titleWeight: 400,
          titleSizeMobile: 13,
          items: [
            { icon: { name: "wrenchSmall", color: "#0ea5e9" }, title: "Ves fijaciones flojas, rozaduras o redes desgastadas." },
            { icon: { name: "shield", color: "#34d399" }, title: "Los elementos pierden color, tensión o elasticidad." },
            { icon: { name: "clock", color: "#cabd1c" }, title: "La última revisión fue hace más de 12 meses." },
            { icon: { name: "alert", color: ROSE }, title: "Los niños empiezan a evitar algunas zonas." },
            { icon: { name: "clipboardList", color: WHITE }, title: "Se acerca una auditoría o una inspección del organismo certificador." },
            {
              icon: { name: "fileCheck", color: ROSE },
              title: "Tus clientes empiezan a fijarse en el estado del equipamiento o en la limpieza de la zona.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "FAQ: preguntas más frecuentes" },
        {
          type: "prose",
          sizeMobile: 13,
          color: "var(--c-soft)",
          paragraphs: [
            "Reunimos la información clave sobre el servicio de instalaciones soft play para ayudarte a planificar mejor revisiones y mantenimiento. Nuestro equipo cuida la seguridad, la comodidad y la tranquilidad del propietario.",
          ],
        },
        {
          type: "faq",
          questionSize: 18,
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "¿Con qué frecuencia solicitar una revisión?",
                answer: "Como mínimo 1 vez al año. Con mucho tráfico, recomendamos 2 revisiones al año.",
              },
              {
                question: "¿Tengo que cerrar la zona durante el servicio?",
                answer: "No siempre. En la mayoría de los casos basta con desactivar una parte de la zona.",
              },
              {
                question: "¿Con qué rapidez podéis empezar?",
                answer: "En modo estándar en ≤ 120 h, y en casos urgentes ofrecemos intervención exprés.",
              },
              {
                question: "¿Ofrecéis mantenimiento continuo?",
                answer: "Sí. Proponemos paquetes anuales con revisiones regulares e informes online.",
              },
              {
                question: "¿El servicio incluye también limpieza?",
                answer: "Sí. También ofrecemos limpieza integral de la estructura y de las zonas de juego.",
              },
            ],
            [
              {
                question: "¿Qué recibiré al finalizar los trabajos?",
                answer: "Informe PDF, acta, lista de piezas y recomendaciones, todo en formato digital y listo para auditoría.",
              },
              {
                question: "¿Puedo encargar la reparación justo después de la revisión?",
                answer: "Sí. Si es posible, nuestros técnicos pueden realizar las reparaciones directamente tras la revisión.",
              },
              {
                question: "¿Cómo es la solicitud de servicio?",
                answer: "Basta con rellenar un breve formulario online. Nos pondremos en contacto para acordar la fecha de la visita.",
              },
              {
                question: "¿Puedo obtener ayuda fuera del horario laboral?",
                answer: "Sí. Disponemos de una línea de emergencias 24/7 para clientes con paquete de servicio.",
              },
              {
                question: "¿Puedo recibir un recordatorio de la próxima revisión?",
                answer: "Sí. Nuestro sistema recuerda automáticamente las fechas próximas.",
              },
            ],
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Solicitud de servicio para soft play: paso a paso" },
        {
          type: "steps",
          items: [
            {
              title: "Envía una solicitud o llama",
              subtitle: "Formulario online, teléfono o WhatsApp.",
              body: [
                "Ni la mejor conversación sustituye a las fotos. Nos permiten evaluar con precisión no solo el elemento dañado, sino también todo el contexto. Adjunta varias fotos o un vídeo corto con descripción y ubicación.",
                "Cuantos más detalles aportes, más rápido y con mayor precisión planificaremos las acciones. Recomendamos WhatsApp como la vía más rápida y gratuita, sin costes de llamada.",
                "Si lo prefieres, también puedes enviar la solicitud por correo. Entonces se marcará como prioritaria en nuestro sistema y se analizará entre las primeras al inicio de la jornada laboral.",
              ],
            },
            {
              title: "Diagnóstico y plan",
              subtitle: "Análisis de materiales, presupuesto y fecha de visita.",
              body: [
                "Analizamos todas las fotos y materiales enviados para comprender con exactitud el alcance de la avería. Después, preparamos el presupuesto de piezas y mano de obra y te enviamos la estimación con una fecha de ejecución propuesta.",
                "Tras aceptar el presupuesto, enviamos una factura pro forma para su pago, si no utilizas nuestros paquetes de servicio.",
                "Todo se gestiona de forma electrónica para acortar al máximo el tiempo de respuesta.",
              ],
            },
            {
              title: "Visita de servicio",
              subtitle: "Ejecución de trabajos y comunicación con el cliente.",
              body: [
                "Recibirás el plan de la visita con antelación por correo electrónico, para saber exactamente qué zona se desactivará primero y en qué elementos nos centraremos inicialmente.",
                "Nuestros técnicos trabajan por etapas para no bloquear toda la zona y reducir las paradas al mínimo. Llevamos preparadas todas las piezas necesarias antes de la llegada del equipo, gracias al análisis previo de fotos y materiales.",
                "Así, la mayoría de las reparaciones se realizan en el momento, sin necesidad de una segunda visita y sin retrasos innecesarios.",
              ],
            },
            {
              title: "Informe, recomendaciones y factura final",
              subtitle: "Documentación completa más recomendaciones.",
              body: [
                [
                  "Al finalizar el servicio recibes un informe PDF completo con la lista de acciones realizadas, recomendaciones y un plan de pasos siguientes dentro de ",
                  { strong: "Servicio e inspecciones Soft play" },
                  ".",
                ],
                "También adjuntamos la factura final y la documentación fotográfica, para que lo tengas todo en un solo lugar, listo para auditoría o para presentarlo a la aseguradora.",
                "En el informe encontrarás además una propuesta de calendario para las próximas revisiones, para mantener la seguridad y la continuidad de funcionamiento.",
              ],
            },
          ],
          contacts: [
            { label: "Llama", href: "tel:+48663960969", icon: "phone" },
            {
              label: "WhatsApp",
              href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0",
              icon: "whatsapp",
            },
            { label: "Solicita servicio", href: "/es/solicitud-de-servicio/", icon: "arrowRight" },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "¿No encontraste respuesta a tus preguntas?", align: "center" },
        {
          type: "prose",
          align: "center",
          narrow: true,
          color: "var(--c-text)",
          paragraphs: [
            [
              "Contacta con nosotros. Te asesoraremos sobre revisiones, reparaciones y modernización de la estructura. Si el estado de tu zona requiere una intervención mayor, quizá sea el momento adecuado para elevar el estándar y el atractivo mediante una modernización completa. Te ayudaremos a evaluar qué solución será la mejor para tu instalación, con ",
              { strong: "Servicio e inspecciones Soft play" },
              " como base de planificación.",
            ],
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "Contacta con nosotros", href: "/es/contacto/", arrow: true },
            { label: "Descubre cómo es una modernización", href: "/es/reforma/", arrow: true },
          ],
        },
      ],
    },
  ],
};
