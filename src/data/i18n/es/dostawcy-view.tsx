/** Treść strony /es/colaboracion/ – 1:1 z oryginału es. Typy z modułu PL. */
import type { DostawcyCard, DostawcyTextField } from "@/data/content/dostawcy-view";

export const dostawcyView = {
  intro: {
    kicker: "Colaboración",
    title: "Conviértete en nuestro proveedor",
    lead: "Buscamos socios de producción que se tomen la calidad, la seguridad y la puntualidad tan en serio como nosotros.",
    image: "/images/dostawcy/hero.webp",
  },
  why: {
    heading: "Por qué colaborar con nosotros",
    items: [
      {
        title: "Demanda constante",
        text: "Realizamos proyectos para inversores en Polonia y en la UE. Buscamos proveedores de confianza de componentes para parques infantiles interiores.",
      },
      {
        title: "Estándares claros",
        text: "Trabajamos basándonos en normas y listas de verificación (entre otras, EN 1176), lo que hace que la colaboración sea predecible.",
      },
      {
        title: "Enfoque de colaboración",
        text: "Buscamos soluciones en todo el sector. Si tu producto aporta un valor real al inversor, estaremos encantados de implementarlo.",
      },
    ] satisfies DostawcyCard[],
  },
  steps: {
    heading: "Cómo es la colaboración",
    items: [
      {
        title: "1) Solicitud",
        text: "Envía información sobre tu empresa, capacidades de producción y certificaciones. Añade fotos o un portfolio.",
      },
      {
        title: "2) Verificación",
        text: "Verificamos el cumplimiento de los requisitos (materiales, tolerancias, diseño, normas, lead time, MOQ).",
      },
      {
        title: "3) Piloto",
        text: "Empezamos con una serie pequeña o muestras. Cuando la calidad y los plazos son correctos, te incorporamos a nuestra base de proveedores habituales.",
      },
    ] satisfies DostawcyCard[],
  },
  invite: {
    heading: "Invitación para fabricantes y proveedores",
    title: "¿Fabricas soluciones que puedan aportar valor?",
    text: "Si consideras que tus productos o componentes cumplen altos estándares de calidad y seguridad y, además, ayudan a mejorar la durabilidad, la ergonomía o la estética de nuestras realizaciones, preséntanos tu oferta. Nos interesan, entre otros:",
    interests: [
      "elementos estructurales y fijaciones,",
      "espumas, tejidos, redes,",
      "componentes de plástico, goma, contrachapado, acero y aluminio,",
      "iluminación, módulos interactivos, módulos sensoriales,",
      "recubrimientos, acabados, accesorios de montaje.",
      "atracciones que podamos considerar valiosas para nuestros proyectos.",
    ],
  },
  form: {
    heading: "Solicitud de proveedor",
    submit: "Enviar consulta",
    success: "¡Gracias! La solicitud ha sido enviada; nos pondremos en contacto tras la verificación.",
    textFields: [
      { name: "name", label: "Nombre de la empresa", autoComplete: "organization" },
      { name: "email", label: "Dirección de correo electrónico", type: "email", autoComplete: "email" },
      { name: "phone", label: "Teléfono", type: "tel", autoComplete: "tel" },
      { name: "www", label: "Sitio web / catálogo en línea", autoComplete: "url" },
      { name: "region", label: "Región de suministro (PL/UE/otros)" },
      { name: "categories", label: "Categorías de productos (p. ej., espumas, metal, redes)" },
      { name: "moq", label: "MOQ/modelos de valoración (p. ej., uds./m lineal/m2)" },
      { name: "certificates", label: "Certificaciones/normas (p. ej., EN 1176, ISO 9001)" },
      { name: "portfolio", label: "Enlace al portfolio/fotos (Drive/WeTransfer)", full: true },
    ] satisfies DostawcyTextField[],
    capabilities: {
      label: "Capacidades de producción (materiales, tolerancias, dimensiones, capacidad, lead time)",
      placeholder: "Capacidades de producción (materiales, tolerancias, dimensiones, capacidad, lead time)",
    },
    message: {
      label: "Describe brevemente la colaboración propuesta: qué aportas, cuáles son tus ventajas, ejemplos de realizaciones.",
      placeholder: "Describe brevemente la colaboración propuesta: qué aportas, cuáles son tus ventajas, ejemplos de realizaciones.",
    },
    consent: "Doy mi consentimiento para que me contacten en relación con la consulta. Usaremos los datos únicamente para responder.",
    note: <>O escribe directamente a: hello@indoorplayconcept.com</>,
  },
  faq: {
    heading: "Preguntas frecuentes",
    items: [
      {
        title: "¿Qué buscamos?",
        text: "Calidad, repetibilidad y puntualidad. Preferimos proveedores que puedan proponer mejoras y piensen en todo el ciclo de vida del producto.",
      },
      {
        title: "¿Cómo evaluamos?",
        text: "Muestras, referencias, cumplimiento de normas, flexibilidad de series, transparencia en los precios y lead time. Empezamos con un piloto.",
      },
      {
        title: "¿Qué sigue?",
        text: "Tras la verificación, te añadimos a nuestra base de proveedores habituales y te invitamos a solicitudes de oferta en los siguientes proyectos.",
      },
    ] satisfies DostawcyCard[],
  },
};
