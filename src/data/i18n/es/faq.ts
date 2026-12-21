// Contenido FAQ 1:1 de la página original es (/es/faq-para-inversores/, dos columnas de acordeones).

export type FaqEntry = { question: string; answer: string };

export const faqIntro = [
  "Cada nueva inversión en una zona de juegos empieza con preguntas – sobre normas, documentación, el desarrollo del proyecto y cómo prepararse mejor para la apertura.",
  "En este FAQ hemos recopilado consejos prácticos del trabajo diario en proyectos de soft play – desde el diseño y la valoración hasta las inspecciones, las revisiones y la puesta en marcha.",
  "Sin marketing, pero con experiencia – para que sea más fácil planificar cada etapa y evitar errores que pueden retrasar la apertura del recinto.",
];

export const faqColumns: FaqEntry[][] = [
  [
    {
      question: "¿Por dónde empezar a planificar una nueva zona de juegos?",
      answer: "Primero define la edad de los usuarios, la superficie y la altura del espacio. En base a eso, seleccionaremos el concepto, un primer diseño y el presupuesto.",
    },
    {
      question: "¿Cuánto dura la realización de un proyecto de soft play?",
      answer: "De media, 6 a 10 semanas: diseño conceptual 2 a 3 semanas, producción 3 a 5 semanas, montaje 3 a 14 días según la escala y el acceso al recinto.",
    },
    {
      question: "¿Necesito un proyecto de arquitecto ya terminado?",
      answer: "No. Basta con un plano del espacio con dimensiones y alturas. Nuestro equipo de diseño preparará el concepto y los planos de montaje.",
    },
    {
      question: "¿Cómo es el proceso de valoración y presupuesto?",
      answer: "A partir de los planos y una conversación sobre expectativas, preparamos el presupuesto y una visualización.",
    },
    {
      question: "¿Qué normas se aplican en la construcción de una zona de juegos?",
      answer: "Diseñamos y fabricamos todas las estructuras de acuerdo con EN 1176 y EN 1177 – las normas europeas de seguridad para equipos recreativos.",
    },
    {
      question: "¿Son necesarias las inspecciones técnicas?",
      answer: "Sí. Tras finalizar el montaje, cada recinto pasa una inspección inicial realizada por una entidad certificadora. Después del control de conformidad con EN 1176/EN 1177, recibes un conjunto completo de documentos para la aseguradora y para tu propio archivo.",
    },
    {
      question: "¿Qué documentos recibiré después del montaje?",
      answer: "Informe de la inspección inicial, certificados de materiales, instrucciones de uso, plan de inspecciones y documentación as-built en formato PDF.",
    },
    {
      question: "¿Ayudáis a preparar el espacio?",
      answer: "Sí. Antes del montaje enviamos directrices sobre el suelo, la iluminación, las tomas de corriente y la protección de paredes. Gracias a ello, el montaje se realiza sin paradas.",
    },
    {
      question: "¿Cuáles son las alturas mínimas del espacio?",
      answer: "El mínimo recomendado es 300 cm. Para espacios más bajos, diseñamos una distribución horizontal sin niveles.",
    },
    {
      question: "¿Se puede combinar soft play con una cafeteria o una zona para padres?",
      answer: "Por supuesto. Ayudamos a planificar una distribución ergonómica – para que las zonas encajen visualmente y sean seguras para los niños.",
    },
  ],
  [
    {
      question: "¿Cómo funciona la garantía?",
      answer: "De forma estándar, ofrecemos 24 meses de garantía para la estructura y los elementos tapizados.",
    },
    {
      question: "¿Ofrecéis ayuda después de la apertura?",
      answer: "Sí. Ofrecemos formación para el personal, un plan de controles diarios y soporte de servicio durante todo el periodo de explotación.",
    },
    {
      question: "¿Cómo planificar las revisiones después de la apertura?",
      answer: "Recomendamos una revisión cada 6 o 12 meses – según la intensidad de uso.",
    },
    {
      question: "¿Se puede encargar un diseño conceptual sin compromiso?",
      answer: "Sí. Preparamos un concepto 2D junto con el presupuesto – solo después de la aprobación pasamos al diseño posterior.",
    },
    {
      question: "¿Realizáis proyectos en el extranjero?",
      answer: "Sí, entregamos, montamos y damos servicio a las estructuras en todos los países de la Unión Europea.",
    },
    {
      question: "¿Cuáles son los costes orientativos de la inversión?",
      answer: "El coste depende principalmente del tamaño y la complejidad del proyecto – del número de niveles, del tipo de atracciones y del acabado.",
    },
    {
      question: "¿Puedo ver realizaciones en vivo?",
      answer: "Sí. Puedes visitar algunas realizaciones de soft play para ver cómo son nuestras estructuras y el estándar de ejecución en recintos en funcionamiento.",
    },
    {
      question: "¿Cómo son el transporte y el montaje?",
      answer: "Llevamos todos los elementos listos para el montaje. El equipo de montaje de IPC realiza la instalación.",
    },
    {
      question: "¿Ayudáis en la promoción del nuevo recinto?",
      answer: "Sí, podemos compartir materiales fotográficos y de video del montaje o ayudar a preparar materiales para la apertura.",
    },
    {
      question: "¿Qué ocurre después de la apertura?",
      answer: "Te apoyamos durante los primeros meses – recordatorios de revisiones, acceso al servicio y posibilidad de modernización cuando la zona se desarrolle.",
    },
  ],
];
