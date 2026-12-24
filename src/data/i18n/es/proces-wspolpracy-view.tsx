/** Proces współpracy (es, forma „tú”) – tłumaczenie z PL (src/data/content/proces-wspolpracy.tsx), 24.12.2026; strony nie było w oryginale. */
import { localizeCooperation } from "@/data/content/proces-wspolpracy";
import { pages } from "./pages";

export const procesWspolpracyView = localizeCooperation({
  contactUrl: pages.kontakt!.path,
  ui: {
    heroKicker: "Indoor Play Concept • El primer paso",
    heroTitle: "Tu camino hacia",
    heroTitleAccent: "tu propio proyecto",
    heroLead:
      "Cada inversor empieza en un punto distinto. Elige la respuesta que mejor describa tu situación. Descubre las distintas posibilidades y decide tú mismo cómo quieres empezar a colaborar con IPC.",
    mapLabel: "Mapa de colaboración • elige tu camino",
    reset: "Reiniciar",
    startTitle: "Soy inversor",
    startHint: "Haz clic para empezar",
    startHintActive: "Elige uno de los caminos siguientes",
    step: "Paso",
    stepStage: "¿En qué etapa te encuentras?",
    stepBudget: "¿Ya sabes cuánto quieres invertir?",
    stepNeeds: "¿Qué se ajusta mejor a tus necesidades?",
    stepExpressPlanner: "Empieza con IPC Planner 3D",
    stepExpressKit: "Ahora elige el kit para la ejecución",
    openPlanner: "Abrir IPC Planner 3D",
    chosenPath: "El camino que has elegido",
    whatNext: "¿Y ahora qué?",
    downloadPdf: "Descargar el documento PDF",
    downloadingPdf: "Descargando PDF...",
    docReadyPlanner: "Se ha iniciado la descarga del documento. Ya puedes abrir IPC Planner 3D y empezar a diseñar.",
    docReadyContact:
      "Se ha iniciado la descarga del documento. Rellena los campos del PDF, guarda el archivo y envíalo a IPC para que podamos hablar juntos de los siguientes pasos.",
    startDesigning: "Empezar a diseñar",
    talkAboutProject: "Hablemos de tu proyecto",
    pdfError: "No se ha podido descargar el documento PDF. Inténtalo de nuevo en unos instantes o escríbenos.",
    chooseAnother: "Elegir otra posibilidad",
    startOver: "Empezar desde el principio",
  },
  budget: {
    defined: { title: "Tengo un importe definido", teaser: "Sé qué cantidad quiero destinar a la ejecución." },
    estimate: { title: "Quiero conocer los costes", teaser: "Necesito saber cuánto puede costar mi inversión." },
  },
  paths: {
    building: {
      title: "Tengo un edificio",
      intro:
        "Tienes un edificio o local sobre el que dispones de título legal y una primera visión de un parque infantil interior, un parque de trampolines o una zona Ninja. La decisión de invertir ya está tomada — ahora buscas un proveedor de confianza al que encargar la ejecución.",
      needs: (
        <>
          <p>
            Ahora conviene comprobar cómo aprovechar mejor el espacio: adaptar la distribución de las zonas y las atracciones a las
            dimensiones, la altura y las limitaciones técnicas del edificio.
          </p>
          <p>
            <strong>Prepara la documentación técnica del edificio</strong> — planos, secciones, dimensiones e información sobre las
            instalaciones. Con ella te será más fácil elaborar un concepto realista y evitarás planificar soluciones que no se pueden ejecutar
            en ese lugar.
          </p>
        </>
      ),
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Quiero elaborar por mi cuenta un primer concepto.",
          lead: "Tienes el espacio y tu propia visión, pero antes de concretar los detalles quieres ver cómo pueden encajar las atracciones en el edificio.",
          body: "Necesitas una herramienta en la que definir las dimensiones de la nave, colocar los elementos y comparar distintas ideas sin esperar a las primeras visualizaciones. IPC Planner 3D permite crear una primera distribución en 2D/3D, comprobar la colocación de las atracciones y consultar el coste orientativo de los elementos. Es un punto de partida para seguir hablando con nuestro equipo, no un proyecto de ejecución terminado.",
          tasks: [
            "Prepara las dimensiones y la altura del espacio.",
            "Señala las limitaciones más importantes del edificio.",
            "Prueba varias distribuciones de atracciones y guarda la variante elegida.",
          ],
          cta: "Ir a IPC Planner 3D",
        },
        "paid-design": {
          title: "Proyecto por encargo",
          teaser: "Necesito que especialistas elaboren el proyecto.",
          lead: "Tienes un edificio, pero no quieres elegir las atracciones ni analizar toda la distribución del espacio por tu cuenta.",
          body: "Necesitas un concepto elaborado por profesionales que tenga en cuenta el carácter del centro, las expectativas del público, el espacio disponible y el presupuesto. En los trabajos de diseño de pago se pueden acordar el alcance, el número de variantes, los plazos y las reglas para introducir cambios. Los detalles y el precio se acuerdan individualmente antes de empezar.",
          tasks: [
            "Envíanos el plano y las dimensiones del edificio.",
            "Define los grupos de edad, los tipos de atracciones y el presupuesto.",
            "Acuerda con IPC el alcance y las condiciones del proyecto.",
          ],
          cta: "Consultar sobre un proyecto",
        },
        "design-agreement": {
          title: "Contrato de diseño",
          teaser: "Estoy listo para acordar las condiciones formales del diseño.",
          lead: "Ya tienes definido el espacio y has decidido pasar de las conversaciones al encargo formal de los trabajos de diseño.",
          body: "Necesitas etapas de colaboración descritas con claridad: alcance del proyecto, plazos, remuneración, materiales de partida, forma de aprobar el concepto y reglas para los cambios. El contrato de diseño ordena las obligaciones de ambas partes e indica cuál será el resultado del trabajo. Antes de firmar, concretaremos juntos estas condiciones.",
          tasks: [
            "Prepara los datos del inversor y la ubicación del edificio.",
            "Acuerda el alcance y el calendario de la documentación.",
            "Habla con IPC sobre las condiciones del contrato.",
          ],
          cta: "Hablar del contrato",
        },
        video: {
          title: "Videollamada",
          teaser: "Quiero hablar de las posibilidades del edificio en una reunión en línea.",
          lead: "Tienes un edificio y preguntas que se responden mejor repasando el espacio juntos.",
          body: "Necesitas una conversación rápida sobre dimensiones, altura, atracciones posibles, presupuesto y próximas etapas. La reunión en línea ayudará a determinar qué información falta todavía, qué variantes conviene considerar y si hará falta una visita al lugar o más trabajo de diseño.",
          tasks: ["Prepara un plano o fotos del edificio.", "Anota tus preguntas más importantes.", "Indícanos la fecha que prefieres para la conversación."],
          cta: "Concertar una videollamada",
        },
        "site-paid": {
          title: "Visita al lugar por encargo",
          teaser: "Necesito una inspección del edificio en el lugar.",
          lead: "Tienes un edificio, pero el plano y las fotos no bastan para valorar sus posibilidades de forma fiable.",
          body: "Necesitas una visita para hablar juntos de las dimensiones, el acceso, los obstáculos estructurales y las condiciones del montaje previsto. La visita por encargo es un servicio independiente cuyo alcance, coste y fecha acordamos antes del desplazamiento. No sustituye las recepciones obligatorias ni los peritajes de construcción.",
          tasks: ["Indica la dirección y la información básica del edificio.", "Señala las cuestiones que hay que comprobar.", "Acuerda la fecha y las condiciones de la visita."],
          cta: "Consultar sobre una visita",
        },
      },
    },
    "no-building": {
      title: "Busco un local",
      intro:
        "Ya has elegido un local o edificio y estás a punto de firmar el contrato de alquiler o compra. La decisión de invertir está casi tomada. Sabes que preparar un proyecto requiere tiempo y que los cambios posteriores pueden generar costes adicionales — por eso quieres empezar a planificar con suficiente antelación.",
      needs:
        "Es el momento adecuado para revisar la documentación del local elegido: planos, alturas, instalaciones y limitaciones técnicas. Así podrás valorar cómo distribuir las atracciones y preparar un concepto basado en los parámetros reales del edificio. Aclarar estos puntos pronto facilitará las siguientes decisiones y reducirá el riesgo de correcciones costosas después de firmar.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Quiero comprobar la distribución de las atracciones en el local elegido.",
          lead: "Tienes un local concreto en mente y quieres comprobar las posibles distribuciones de atracciones antes de cerrar el alquiler o la compra.",
          body: "Necesitas comprobar cómo encajan tus ideas en el local elegido. En IPC Planner 3D puedes reproducir las dimensiones del espacio, colocar atracciones, comparar variantes y conocer el coste orientativo de los elementos. Así te será más fácil definir tus prioridades antes de firmar el contrato. Después, el concepto debe verificarse con la documentación y las condiciones técnicas del edificio.",
          tasks: [
            "Piensa qué atracciones son las más importantes.",
            "Introduce las dimensiones del local elegido y prueba la distribución de las atracciones.",
            "Guarda la variante elegida para los siguientes pasos.",
          ],
          cta: "Empezar con IPC Planner 3D",
        },
        "paid-design": {
          title: "Proyecto por encargo",
          teaser: "Quiero encargar un proyecto para un local que pienso alquilar o comprar.",
          lead: "Has elegido un local y quieres encargar un concepto antes de asumir compromisos definitivos.",
          body: "La elaboración de un concepto de pago permitirá definir la distribución de las zonas, la selección de atracciones y el alcance de los trabajos previstos para el local indicado. Conviene empezar con suficiente antelación: preparar el proyecto y las posibles correcciones requiere tiempo, y los cambios pueden suponer costes adicionales. El alcance, el resultado y el precio se acuerdan individualmente; las soluciones definitivas exigen verificar los parámetros técnicos del edificio.",
          tasks: ["Describe el grupo de clientes previsto.", "Indica las atracciones que esperas y tus prioridades principales.", "Acuerda el alcance del primer concepto."],
          cta: "Consultar sobre un concepto",
        },
        video: {
          title: "Videollamada",
          teaser: "Quiero hablar del local elegido antes de firmar el contrato.",
          lead: "Estás a punto de alquilar o comprar un local y quieres hablar de sus posibilidades antes de tomar la decisión final.",
          body: "En la videollamada podemos hablar del plano del local elegido, su altura, las limitaciones técnicas, las atracciones previstas y el calendario de preparación del proyecto. Determinaremos qué información conviene comprobar todavía antes de firmar el contrato de alquiler o compra. La conversación no sustituye una evaluación técnica del edificio.",
          tasks: [
            "Prepara una breve descripción de tu idea.",
            "Indica la ubicación y el importe previsto de la inversión.",
            "Prepara el plano, fotos y los datos técnicos disponibles del local.",
          ],
          cta: "Concertar una primera conversación",
        },
      },
    },
    modernization: {
      title: "Modernización",
      intro: "Ya gestionas un centro de ocio o tienes una estructura existente y quieres reformarla, renovarla o ampliarla con nuevas atracciones.",
      needs: "Necesitas valorar el estado del equipamiento actual, el espacio disponible, el efecto de los cambios en el funcionamiento del centro y el alcance de los posibles trabajos de montaje.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Quiero planificar por mi cuenta las nuevas atracciones.",
          lead: "Ya conoces tu centro y tienes ideas para los cambios, pero primero quieres visualizarlas.",
          body: "Necesitas una forma sencilla de preparar una primera distribución de los nuevos elementos y mostrar a tu equipo qué piensas cambiar. IPC Planner 3D permite crear un concepto en 2D/3D y una relación orientativa de los elementos. Antes de ejecutar la modernización es imprescindible verificar por separado la compatibilidad, las fijaciones y la seguridad de la estructura existente.",
          tasks: ["Reúne las dimensiones de la zona existente.", "Elige qué elementos conservar y cuáles sustituir.", "Prepara un concepto de los cambios para comentarlo juntos."],
          cta: "Abrir IPC Planner 3D",
        },
        "paid-design": {
          title: "Proyecto por encargo",
          teaser: "Quiero encargar a IPC el proyecto de modernización.",
          lead: "Planeas reformar o ampliar una estructura existente y prefieres confiar el concepto a especialistas.",
          body: "Necesitas un proyecto de los cambios que tenga en cuenta la distribución actual del centro, los elementos que se conservan, las nuevas atracciones y el alcance previsto de los trabajos. A partir de la documentación disponible y de tus expectativas, acordaremos el alcance del trabajo de pago, su precio y su calendario. Antes de la ejecución puede ser necesaria una verificación adicional del estado, las fijaciones y la seguridad de la estructura existente — el concepto por sí solo no sustituye esa evaluación.",
          tasks: [
            "Prepara fotos, dimensiones y la documentación disponible de la estructura existente.",
            "Indica qué elementos quieres conservar, sustituir o añadir.",
            "Describe el resultado esperado, el alcance de los cambios y el presupuesto orientativo, si lo conoces.",
          ],
          cta: "Consultar sobre un proyecto de modernización",
        },
        video: {
          title: "Videollamada",
          teaser: "Quiero hablar de la reforma con IPC en línea.",
          lead: "Sabes qué quieres cambiar, pero necesitas hablar del alcance y las posibilidades técnicas de la modernización.",
          body: "En la videollamada podemos revisar juntos las fotos, los dibujos disponibles y la descripción de los problemas. Determinaremos si la información basta para preparar la siguiente etapa o si hacen falta más mediciones o una inspección del centro. Una evaluación a distancia no sustituye las revisiones técnicas obligatorias.",
          tasks: ["Prepara fotos y dimensiones de la zona.", "Indica qué debe quedarse y qué hay que sustituir.", "Describe cuándo te gustaría realizar los trabajos."],
          cta: "Concertar una videollamada",
        },
        "site-opportunity": {
          title: "Visita aprovechando otro viaje",
          teaser: "Puedo esperar a que IPC me visite aprovechando otro viaje.",
          lead: "Planeas una modernización, pero no necesitas una inspección inmediata y puedes ser flexible con la fecha.",
          body: "Si nuestro equipo va a trabajar en tu región, podemos comprobar si es posible combinar las visitas. Esa fecha depende del calendario real y no está garantizada. Antes de acordarla, confirmaremos el alcance de la inspección y los posibles costes; así podrás valorar si merece la pena esperar o si es mejor una visita específica.",
          tasks: ["Envíanos la ubicación del centro.", "Describe el alcance de la inspección que necesitas.", "Indica qué flexibilidad tiene la fecha de la modernización."],
          cta: "Consultar una fecha conveniente",
        },
        "site-paid": {
          title: "Visita al lugar por encargo",
          teaser: "Necesito una visita organizada expresamente.",
          lead: "Tu modernización requiere una inspección de la estructura existente, mediciones o una consulta directamente en el centro.",
          body: "Necesitas concertar una visita específica de IPC, independiente de otros proyectos. Durante la inspección acordada podemos reunir la información necesaria para seguir valorando los cambios previstos y organizar los trabajos. Acordaremos el alcance, la fecha y el coste de la visita antes del encargo. Las evaluaciones especializadas y las recepciones, si son necesarias, se acuerdan por separado.",
          tasks: ["Indica la dirección del centro y tus datos de contacto.", "Envía fotos y una descripción del equipamiento existente.", "Define las prioridades y una fecha propuesta para la visita."],
          cta: "Encargar una visita",
        },
      },
    },
    research: {
      title: "Primera exploración",
      intro: "Te interesa invertir en un espacio de ocio, pero todavía no tienes un plan concreto, un edificio ni un presupuesto.",
      needs: "Para empezar, necesitas ver los posibles tipos de atracciones y entender de qué dependen la escala y el coste orientativo del proyecto.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Quiero conocer las posibilidades y probar mis propias ideas.",
          lead: "Estás conociendo el sector y todavía no quieres comprometerte con un alcance concreto de la inversión.",
          body: "Necesitas explorar con libertad cómo puede ser un parque infantil interior, un parque de trampolines o una zona Ninja. IPC Planner 3D permite experimentar con la distribución y conocer los precios orientativos de los elementos. Puedes tomarlo como una primera inspiración, sin necesidad de encargar un proyecto. Más adelante, cuando tu idea sea más concreta, será más fácil pasar a hablar de una inversión real.",
          tasks: ["Elige el tipo de centro que te interesa.", "Prueba distribuciones y atracciones de ejemplo.", "Anota preguntas e ideas para la siguiente etapa."],
          cta: "Empezar tu proyecto",
        },
      },
    },
    express: {
      title: "Vía exprés de colaboración",
      intro:
        "¿Quieres crear un parque infantil interior, un parque de trampolines o una zona Ninja en condiciones aún más ventajosas? Tú creas el proyecto y organizas el montaje, e IPC aporta los materiales, la documentación y el apoyo. Juntos reducimos los costes de ejecución.",
      needs:
        "No tienes que indicar un presupuesto. Empieza con IPC Planner 3D y comprueba tu idea y los precios orientativos. Después elige un kit completo de materiales para ejecutarlo por tu cuenta. Tú asumes parte de las tareas y nosotros aportamos el respaldo técnico y los conocimientos — así, la colaboración entre dos socios independientes puede ser mucho más rentable.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Quiero comprobar las posibilidades y preparar el proyecto por mi cuenta.",
          lead: "Quieres empezar sin indicar un presupuesto y decidir tú mismo cómo debe ser tu inversión.",
          body: "En IPC Planner 3D puedes introducir las dimensiones del espacio, colocar atracciones en vista 2D/3D y comprobar el coste orientativo de los elementos elegidos. Así prepararás un concepto que puedes entregar a IPC como punto de partida para acordar el kit completo de materiales, la documentación y el alcance del apoyo. No tienes que encargar un proyecto aparte desde el principio.",
          tasks: [
            "Prepara las dimensiones y la información básica del espacio.",
            "Coloca tú mismo las atracciones y guarda la variante elegida.",
            "Entrega el proyecto a IPC cuando estés listo para pedir los materiales.",
          ],
          cta: "Abrir IPC Planner 3D",
        },
        "express-kit": {
          title: "Kit completo para ejecutarlo por tu cuenta",
          teaser: "Quiero pedir materiales, documentación y apoyo de montaje a IPC.",
          lead: "Unimos fuerzas: tú planificas y organizas el montaje, e IPC aporta los materiales y el apoyo. Este reparto de tareas permite reducir considerablemente el coste de toda la ejecución.",
          body: "Recibes un kit completo de materiales con toda la documentación, y un coordinador en línea te apoya durante el montaje. Si hace falta, también puedes pedir la visita de un especialista. Ofrecemos condiciones de compra atractivas, y a los Distribuidores les proponemos condiciones de colaboración negociadas individualmente. No tienes que indicar un presupuesto. El precio final depende del kit elegido y de las condiciones acordadas.",
          tasks: [
            "Envía tu proyecto de IPC Planner 3D o describe la estructura prevista.",
            "Indica el lugar de entrega y el alcance de los materiales necesarios.",
            "Acuerda la documentación, el apoyo del coordinador en línea y las posibles visitas.",
          ],
          cta: "Empezar tu proyecto",
        },
      },
    },
  },
});
