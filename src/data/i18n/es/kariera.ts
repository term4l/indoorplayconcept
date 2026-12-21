// Contenido de la página /es/carrera/ – 1:1 del original es.
import { pages } from "./pages";

export type CareerTile = { title: string; text: string };

export type JobOffer = {
  title: string;
  type: string;
  columns: { title: string; items: string[] }[];
  note: string;
};

export const careerHero = {
  kicker: "Carrera",
  title: "Únete a Indoor Play Concept",
  lead: "Diseñamos y construimos parques infantiles de interior. Buscamos personas que quieran combinar la estética con la seguridad y un impacto real en el producto final.",
  image: "/images/kariera/hero.webp",
};

export const whyUs: CareerTile[] = [
  {
    title: "Impacto real",
    text: "Cada departamento - desde el diseño, pasando por la atención al cliente, hasta el montaje - participa en la creación del resultado final para el inversor.",
  },
  {
    title: "Trabajo en equipo",
    text: "Apostamos por la colaboración y un flujo de información ágil - tomamos las decisiones en conjunto y cada voz es importante.",
  },
  {
    title: "Desarrollo y estabilidad",
    text: "Ofrecemos formación, estándares claros y condiciones de colaboración estables, gracias a las cuales puedes desarrollarte en tu especialidad.",
  },
];

export const recruitmentSteps: CareerTile[] = [
  { title: "1) Solicitud", text: "Envía tu CV o portfolio y unas líneas sobre ti." },
  { title: "2) Conversación breve", text: "30 minutos online sobre tu experiencia y tu forma de trabajar." },
  { title: "3) Mini tarea", text: "Un caso técnico creativo breve." },
];

const CLOSING_NOTE = "Si quieres trabajar en un equipo que construye espacios creativos y seguros para niños - envía tu candidatura.";

const customerServiceRequirements = (language: string) => [
  `Dominio del ${language} (hablado y escrito).`,
  "Inglés a nivel comunicativo - se valorará.",
  "Capacidad de comunicarse con claridad y de forma profesional.",
  "Buena organización del trabajo y meticulosidad.",
  "La experiencia en atención al cliente será un valor añadido.",
];

const customerServiceOffer = [
  "Empleo estable y desarrollo en el sector B2B.",
  "Formación de incorporación y apoyo del equipo.",
  "Posibilidad de trabajo híbrido.",
  "Condiciones atractivas y bonificaciones por proyecto.",
  "Contacto diario con clientes internacionales.",
];

export const jobOffers: JobOffer[] = [
  {
    title: "Diseñador o Diseñadora 3D (parques infantiles)",
    type: "Jornada completa",
    columns: [
      {
        title: "Responsabilidades",
        items: [
          "Modelado en 3D de conceptos y distribuciones de zonas de juego.",
          "Preparación de planos técnicos y listados.",
          "Selección de materiales y colores según la biblioteca de la empresa.",
          "Colaboración con producción y montaje durante la implementación.",
          "Verificación de las soluciones en términos de seguridad.",
        ],
      },
      {
        title: "Requisitos",
        items: [
          "Experiencia en modelado 3D.",
          "Capacidad para leer y elaborar documentación 2D.",
          "Sentido de la estética y del espacio.",
          "Inglés, francés, neerlandés o alemán a nivel comunicativo (basta con uno de ellos).",
          "Se valorará: conocimiento de normas del sector (por ejemplo, EN 1176), trabajo con colores sin fototexturas.",
          "Precisión, puntualidad, trabajo en equipo.",
        ],
      },
      {
        title: "Ofrecemos",
        items: [
          "Colaboración estable e impacto real en el producto.",
          "Equipamiento y software de trabajo.",
          "Apoyo de un equipo con experiencia y feedback rápido.",
          "Presupuesto para desarrollo y formación.",
          "Horario flexible en un modelo híbrido.",
        ],
      },
    ],
    note: "Postula si tienes un portfolio que muestre distribuciones espaciales (no solo productos) - se agradece enlace a Behance, Drive o GitLab.",
  },
  {
    title: "Especialista en Atención al Cliente (neerlandés)",
    type: "Jornada completa",
    columns: [
      {
        title: "Responsabilidades",
        items: [
          "Contacto por correo y teléfono con clientes de Bélgica y Países Bajos.",
          "Apoyo a los inversores en la etapa de consultas, briefs y ofertas.",
          "Coordinación de tareas administrativas sencillas y documentación.",
          "Colaboración estrecha con el equipo de diseño y montaje.",
          "Construcción de relaciones positivas y a largo plazo con los clientes.",
        ],
      },
      { title: "Requisitos", items: customerServiceRequirements("neerlandés") },
      { title: "Ofrecemos", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Especialista en Atención al Cliente (alemán)",
    type: "Jornada completa",
    columns: [
      {
        title: "Responsabilidades",
        items: [
          "Contacto por correo y teléfono con clientes de Alemania y Austria.",
          "Apoyo a los inversores en la etapa de consultas y preparación de ofertas.",
          "Coordinación de tareas administrativas sencillas y documentación.",
          "Colaboración estrecha con el equipo de diseño y logística.",
          "Construcción de relaciones positivas y a largo plazo con los clientes.",
        ],
      },
      { title: "Requisitos", items: customerServiceRequirements("alemán") },
      { title: "Ofrecemos", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Especialista en Atención al Cliente (francés)",
    type: "Jornada completa",
    columns: [
      {
        title: "Responsabilidades",
        items: [
          "Contacto por correo y teléfono con clientes de Francia y Bélgica.",
          "Apoyo a los inversores en la preparación de consultas y ofertas.",
          "Coordinación de asuntos administrativos diarios.",
          "Colaboración estrecha con el equipo de diseño y montaje.",
          "Creación de relaciones y atención a clientes francófonos.",
        ],
      },
      {
        title: "Requisitos",
        items: [
          "Dominio del francés (hablado y escrito).",
          "Inglés o polaco a nivel comunicativo - se valorará.",
          "Alto nivel de profesionalidad y facilidad para establecer contacto.",
          "Buena organización del trabajo y autonomía.",
          "La experiencia en atención al cliente será un valor añadido.",
        ],
      },
      {
        title: "Ofrecemos",
        items: [
          "Empleo estable en una empresa en crecimiento.",
          "Formación de incorporación y apoyo continuo del equipo.",
          "Posibilidad de trabajo remoto o híbrido.",
          "Remuneración atractiva y bonificaciones según resultados.",
          "Trabajo en un entorno internacional.",
        ],
      },
    ],
    note: CLOSING_NOTE,
  },
];

/** Los botones „Postula ahora” llevan en el original es a /es/contacto/. */
export const APPLY_HREF = pages.kontakt!.path;
