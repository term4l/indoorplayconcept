import type { Inline, ServicePageContent } from "@/components/pages/services/types";

const GREEN = "#34d399";
const AMBER = "#fbbf24";
const ROSE = "#fb7185";
const SKY = "#38bdf8";

/** Pogrubiony fragment powtarzający się w oryginale es. */
const R: Inline = { strong: "reforma de la sala de juegos" };

export const przebudowaContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/przebudowa/hero.webp",
    kicker: "REFORMA",
    h1: "title",
    kickerStyle: "plain",
    title: "Reforma y modernización de tu sala de juegos",
    titleSize: 40,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    // Pogrubiona fraza jak w oryginale es.
    lead: ["Moderniza tu zona de juego: realizamos la ", { strong: "reforma de la sala de juegos" }, ", incorporamos módulos modernos, mejoramos la seguridad y aumentamos el atractivo de tu inversión."],
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "¿Por qué hacer la reforma de la sala de juegos?" },
        {
          type: "prose",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            [
              "Con el tiempo, cualquier zona de juego se desgasta: las cubiertas pierden color, los tapizados se rozan y el atractivo de algunos módulos disminuye a medida que aparecen soluciones nuevas y más avanzadas en el mercado. Por eso, cada pocos años conviene plantearse una modernización. La ",
              R,
              " no tiene por qué significar un cambio total: a veces basta con sustituir algunos elementos clave para que el espacio recupere frescura y atraiga a nuevos visitantes. En el ocio infantil, las tendencias cambian rápidamente: tecnologías interactivas, circuitos de obstáculos inspirados en programas de televisión, toboganes tipo túnel con formas poco habituales. Introducir estos elementos mediante la ",
              R,
              " ayuda a diferenciarse de la competencia y a alargar el ciclo de vida de las instalaciones existentes.",
            ],
            [
              "La ",
              R,
              " también es una oportunidad para optimizar el espacio. Muchas zonas de juego se crean en edificios existentes, donde la superficie es limitada. Con el tiempo, al conocer las preferencias de tus clientes y observar el comportamiento de los niños, puedes identificar áreas que generan aglomeraciones o no se aprovechan del todo. Al modernizar la distribución y combinar los módulos en nuevas configuraciones, la ",
              R,
              " aumenta la capacidad, mejora la fluidez de circulación y permite crear zonas temáticas adaptadas a distintos grupos de edad. Así, los padres controlan más fácilmente el juego y los niños pasan el tiempo de forma activa y segura.",
            ],
            [
              "También es clave la seguridad y el cumplimiento de las normas vigentes. Las normas EN 1176/1177 se actualizan periódicamente y las nuevas directrices pueden exigir adaptar estructuras existentes. La ",
              R,
              " es el mejor momento para introducir cambios derivados de la normativa más reciente y de las recomendaciones del organismo certificador. La modernización incluye, entre otros, el ajuste de la altura de las barreras de protección, el refuerzo de la estructura, la sustitución de cuerdas y redes desgastadas y el uso de nuevos materiales amortiguadores con mejores parámetros de absorción de energía. Con la ",
              R,
              ", ganas la seguridad de que tu zona cumple los estándares más altos y puedes recibir a niños de todas las edades con total tranquilidad.",
            ],
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Beneficios de la modernización" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "sparkles" },
              title: "Nuevas experiencias para los visitantes",
              text: "al incorporar atracciones renovadas, la reforma de la sala de juegos sorprende a los clientes habituales y anima a nuevos usuarios a visitarte. Los estudios indican que las zonas de juego actualizadas pueden generar hasta un 35 % más de afluencia en el primer año tras la modernización.",
            },
            {
              icon: { name: "trendingUp", color: GREEN },
              title: "Aumento de ingresos",
              text: "las novedades permiten justificar una subida de precios y organizar eventos adicionales, como torneos en un circuito ninja o talleres para niños. Además, gracias a la reforma de la sala de juegos, el espacio resulta más atractivo para cumpleaños y celebraciones de grupo.",
            },
            {
              icon: { name: "cpu", color: SKY },
              title: "Adaptación a tendencias cambiantes",
              text: "tecnologías interactivas, módulos sensoriales o zonas VR son elementos que hoy atraen a niños y adolescentes. La reforma de la sala de juegos te permite incorporarlos evitando el coste de construir un espacio nuevo desde cero.",
            },
            {
              icon: { name: "shieldCheck", color: GREEN },
              title: "Ahorro en mantenimiento",
              text: "la sustitución de componentes desgastados y el uso de nuevos materiales estructurales hacen que la zona sea más resistente a daños. Esto reduce los costes de conservación y disminuye el número de averías que requieren intervención técnica.",
            },
            {
              icon: { name: "layoutGrid", color: AMBER },
              title: "Mejor aprovechamiento del espacio",
              text: "al rediseñar la distribución y reorganizar los módulos, puedes obtener más espacio libre para una zona de descanso para padres o separar un área específica para los más pequeños.",
            },
            {
              icon: { name: "gift", color: ROSE },
              title: "Paquete de reapertura incluido",
              text: "recibes materiales promocionales listos (gráficos, vídeos cortos, plantillas de publicaciones), un calendario de campaña y una checklist del evento de reapertura. Resultado: arranque rápido y aumento inmediato de visitas sin costes extra.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Alcance de los servicios de reforma" },
        {
          type: "cards",
          cols: 2,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "lightbulb", color: AMBER },
              title: "Análisis y consultoría",
              text: "realizamos un diagnóstico inicial del estado actual, identificamos los elementos a sustituir y proponemos soluciones para aumentar el atractivo. En el marco de la reforma de la sala de juegos, la consultoría incluye también una estimación de costes y propuestas de marketing.",
            },
            {
              icon: { name: "ruler", color: SKY },
              title: "Proyecto conceptual",
              text: "creamos visualizaciones y planos 3D que muestran nuevas configuraciones del espacio. Consideramos ergonomía, seguridad, capacidad y preferencias de tu público objetivo para que la reforma de la sala de juegos sea coherente y rentable.",
            },
            {
              icon: { name: "rotateCcw" },
              title: "Desmontaje y recuperación",
              text: "desmontamos los módulos antiguos de forma que permita reutilizar las piezas en buen estado. Esto reduce costes y minimiza residuos.",
            },
            {
              icon: { name: "hammer" },
              title: "Sustitución y montaje",
              text: "instalamos nuevos módulos, añadimos elementos interactivos modernos y cambiamos cubiertas, cuerdas y redes. La reforma de la sala de juegos se realiza cumpliendo las normas EN 1176/1177.",
            },
            {
              icon: { name: "boxes", color: GREEN },
              title: "Modernización del suelo",
              text: "si es necesario, instalamos nuevas colchonetas amortiguadoras o materiales antideslizantes en plataformas, mejorando la seguridad y la estética.",
            },
            {
              icon: { name: "layers", color: ROSE },
              title: "Renovación de la imagen",
              text: "cambiamos la paleta de colores, incorporamos temáticas (piratas, espacio, lejano oeste), montamos elementos decorativos e iluminación LED para crear un ambiente único durante la reforma de la sala de juegos.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Proceso de modernización paso a paso" },
        {
          type: "numbered",
          items: [
            [
              "Contacto y valoración inicial. Contáctanos para hablar de las necesidades de tu espacio. Tras una breve entrevista, prepararemos una primera estimación y propondremos una visita, como inicio de la ",
              R,
              ".",
            ],
            [
              "Visita y análisis detallado. Nuestros especialistas visitarán tu instalación para tomar medidas precisas, evaluar el estado técnico de la estructura e identificar el potencial del espacio. En esta fase definimos expectativas, inspiraciones y limitaciones para la ",
              R,
              ".",
            ],
            "Proyecto y calendario. Preparamos varias opciones de modernización con presupuesto detallado y cronograma. Consideramos el orden de etapas y el tiempo de desmontaje, montaje y acabados.",
            [
              "Ejecución de la modernización. Desmontamos elementos antiguos, realizamos reparaciones estructurales si hiciera falta e instalamos nuevos módulos y sistemas. Cuidamos la calidad de ejecución y ampliamos la jornada para reducir el tiempo de cierre durante la ",
              R,
              ".",
            ],
            "Pruebas y recepción. Al finalizar, realizamos pruebas de seguridad, formamos al personal en el uso de los nuevos equipos y entregamos la documentación completa. Tras la puesta en marcha, seguimos disponibles para soporte, servicio y mejoras adicionales.",
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Paquetes de modernización" },
        {
          type: "prose",
          sizeMobile: 13,
          paragraphs: [
            [
              "Cada proyecto es distinto, por eso ofrecemos tres paquetes que se adaptan al presupuesto y a las expectativas. Todos incluyen supervisión técnica y cumplimiento normativo, y pueden formar parte de una ",
              R,
              " a medida.",
            ],
          ],
        },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          titleSize: 19,
          titleSizeMobile: 15,
          descSizeMobile: 13,
          items: [
            {
              title: "Paquete Refresh",
              text: "se centra en sustituir cubiertas, cuerdas y elementos amortiguadores desgastados, realizar una ligera reorganización y añadir nuevos colores y motivos decorativos. Ideal si necesitas aire fresco sin cambios radicales.",
            },
            {
              title: "Paquete Upgrade",
              text: "incluye nuevos módulos (por ejemplo, circuito ninja, trampolines), cambio de configuración de la estructura, modernización del suelo y sustitución de elementos estructurales clave. Es una opción potente para la reforma de la sala de juegos, ya que eleva significativamente el atractivo y la capacidad.",
            },
            {
              title: "Paquete Total",
              text: "reforma integral con desmontaje completo y construcción de una nueva zona basada en las últimas tendencias. Incluye proyecto conceptual, trabajos completos de desmontaje y montaje, e instalaciones multimedia. Ideal para instalaciones que quieren liderar el mercado regional con una reforma de la sala de juegos de alto impacto.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Preguntas frecuentes", sizeMobile: 20 },
        {
          type: "faq",
          questionSize: 16,
          questionColor: "#e5e7eb",
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "¿Cuánto dura la reforma de la sala de juegos?",
                answer:
                  "La duración depende del alcance. Un refresco pequeño puede hacerse en pocos días, mientras que una reforma completa con nuevos módulos y cambios de distribución suele durar alrededor de dos semanas. Definimos el calendario de forma individual para minimizar paradas de actividad.",
              },
              {
                question: "¿Es necesario cerrar el local durante la modernización?",
                answer: [
                  "No siempre. En muchos casos podemos dejar fuera de uso solo una parte y ejecutar los trabajos por fases. En modernizaciones más grandes, proponemos montaje nocturno o fuera de horas punta para mantener la continuidad operativa, también durante la ",
                  R,
                  ".",
                ],
              },
              {
                question: "¿Cuánto cuesta y el presupuesto es gratuito?",
                answer: [
                  "La valoración inicial es gratuita. Tras una breve entrevista y revisar materiales (fotos o vídeo), prepararemos un presupuesto desde un refresco hasta un upgrade completo. Así eliges el alcance con la mejor relación entre resultados y presupuesto para tu ",
                  R,
                  ".",
                ],
              },
              {
                question: "¿Puedo dividir la modernización en etapas para no perder ingresos?",
                answer:
                  "Sí. El plan por fases es la opción más habitual: cerramos solo una parte y trabajamos fuera de horas punta para minimizar interrupciones. Organizamos el orden para que cada etapa aporte un efecto visible y un retorno rápido.",
              },
              {
                question: "¿Ofrecéis financiación (cuotas o leasing) o recompra de la estructura anterior?",
                answer:
                  "Ayudamos a organizar leasing o pagos a plazos y podemos apoyar la reventa de la estructura actual (valoración, anuncio, desmontaje). Esto reduce de forma real el coste de pasar a una zona nueva y más atractiva.",
              },
            ],
            [
              {
                question: "¿Qué documentos recibo después de la reforma?",
                answer:
                  "Tras finalizar, entregamos documentación completa: acta de recepción, certificados de los materiales utilizados, instrucciones de uso y mantenimiento de los nuevos módulos, y documentación del proyecto que facilita futuros servicios y ampliaciones.",
              },
              {
                question: "¿Veré un proyecto 3D antes de decidir?",
                answer: [
                  "Sí, preparamos visualizaciones 3D y variantes de distribución. Verás cómo cambia el flujo de visitantes, las zonas por edad y los módulos clave. Esto facilita la decisión y permite comparar opciones de ",
                  R,
                  ".",
                ],
              },
              {
                question: "¿Con qué rapidez podéis empezar y cuánto tarda la ejecución?",
                answer:
                  "Tras aprobar el proyecto y el presupuesto, reservamos la fecha más próxima del equipo. Las modernizaciones pequeñas suelen cerrarse en pocos días, y las más grandes en 2-4 semanas (por etapas y con impacto mínimo en las ventas).",
              },
              {
                question: "¿Qué cobertura tengo tras la modernización (garantía y servicio)?",
                answer:
                  "Recibes garantía de trabajos y componentes, documentación completa y la opción de unirte a un paquete de servicio (revisiones, prioridad de respuesta, descuentos en piezas). Esto mantiene alta calidad y estabilidad de ingresos.",
              },
              {
                question: "¿Ayudáis con el marketing después de la modernización?",
                answer: [
                  "Sí, compartimos fotos y vídeos de la realización, materiales para redes sociales y recomendaciones promocionales para aumentar el tráfico desde el inicio y activar las ventas más rápido, también después de la ",
                  R,
                  ".",
                ],
              },
            ],
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Contacta con nosotros", align: "center", sizeMobile: 21 },
        {
          type: "prose",
          align: "center",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            [
              "¿Tu zona de juego necesita un refresco? Tanto si planeas pequeños cambios como una metamorfosis completa, te asesoramos y preparamos un presupuesto individual. Confía en nuestra experiencia y comprueba cómo la ",
              R,
              " puede aumentar el atractivo de tu instalación.",
            ],
            [
              "¿Aún no te has decidido? Considera vender la estructura actual: podemos ayudarte con la valoración, la preparación de la oferta, el desmontaje y la búsqueda de un comprador. Como alternativa, sustituiremos tu estructura por una completamente nueva, y podrás elegir una solución de nuestra base de proyectos 3D. Si lo deseas, lo vinculamos con la ",
              R,
              " que mejor encaje con tu plan.",
            ],
            "Si compraste la estructura con nosotros, recibirás un descuento en la modernización o en el cambio por una nueva.",
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "Explorar proyectos 3D", href: "/es/parques-infantiles-interiores-proyectos-3d/" },
            { label: "Diséñalo tú mismo", href: "https://planner3d.indoorplayconcept.com/" },
            { label: "Contacto", href: "/es/contacto/" },
          ],
        },
      ],
    },
  ],
};
