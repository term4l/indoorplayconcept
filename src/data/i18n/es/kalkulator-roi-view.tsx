/** Treść strony /es/calculadora-roi/ – 1:1 z surowego HTML oryginału es (orig-cache/es_calculadora-roi.html, w tym skrypt kalkulatora). */
import type { RoiCalculatorLabels } from "@/data/content/kalkulator-roi-view";

export const kalkulatorRoiView = {
  hero: {
    image: "/images/kalkulator-roi/hero.webp",
    kicker: "CALCULADORA ROI",
    title: "Calculadora de retorno de la inversión",
    lead: "Introduce tus propias hipótesis. Consulta los ingresos, costes estimados y el plazo orientativo de recuperación de la inversión.",
  },
  intro: {
    heading: "¿Cuál es el retorno de la inversión (ROI) de un parque infantil indoor?",
    readMore: { more: "leer mas", less: "leer menos" },
    description: (
      <>
        <p>
          El retorno de la inversión (ROI, Return on Investment) es una de las cuestiones más importantes para cualquier
          inversor que planifique abrir un parque infantil indoor. En la práctica, el ROI muestra con qué rapidez los
          fondos destinados a la construcción y al equipamiento del local empiezan a recuperarse gracias a los ingresos
          generados por los visitantes. En Indoor Play Concept llevamos años ayudando a empresarios e inversores a
          evaluar el potencial de este tipo de inversiones, diseñando zonas de juego que combinan funcionalidad,
          seguridad y rentabilidad.
        </p>
        <p>
          La calculadora ROI de Indoor Play Concept es una herramienta sencilla que permite estimar cuánto tiempo tardará
          en recuperarse la inversión en tu parque. Con datos como la población en el área de influencia, el porcentaje
          de visitantes, el precio de la entrada o los costes fijos, puedes comprobar rápidamente si el proyecto previsto
          es rentable y en qué plazo empezará a generar beneficios.
        </p>
        <div role="heading" aria-level={2}>
          Qué influye en el ROI
        </div>
        <p>El resultado del ROI depende de muchos factores:</p>
        <ul>
          <li>la ubicación del local y el número de visitantes potenciales,</li>
          <li>el precio de la entrada y las fuentes adicionales de ingresos (cumpleaños, restauración, máquinas),</li>
          <li>el coste del alquiler, los salarios del personal y los gastos de explotación,</li>
          <li>la estacionalidad y la forma de llevar el marketing,</li>
          <li>la durabilidad y la calidad de los materiales usados en las estructuras soft play.</li>
        </ul>
        <p>
          Como fabricante de parques infantiles indoor, Indoor Play Concept no solo proporciona estructuras
          profesionales, sino también conocimiento sobre cómo aumentar la rentabilidad de la inversión. Gracias a
          nuestra experiencia en diseño, producción y montaje de parques, podemos aconsejar cómo optimizar el espacio,
          elegir las atracciones adecuadas y equilibrar los costes de explotación con los ingresos.
        </p>
        <div role="heading" aria-level={2}>
          Con qué rapidez se recupera la inversión
        </div>
        <p>
          Una inversión bien planificada en un parque infantil puede recuperarse en pocos años, y el diseño adecuado de
          zonas de cumpleaños, una cafeteria o espacios temáticos puede acortar significativamente ese plazo. El ROI no
          son solo números, es una imagen real de cómo un proyecto bien pensado se traduce en un negocio estable de zona
          familiar.
        </p>
        <p>
          Las estadísticas muestran que hasta el 34% de las empresas no mide regularmente su ROI, y solo alrededor del
          30% de los profesionales de marketing sabe evaluar de forma fiable el retorno de sus acciones. Mientras tanto,
          las empresas que monitorizan el ROI logran una mayor eficacia y toman decisiones acertadas con mayor rapidez.
        </p>
        <div role="heading" aria-level={2}>
          Por qué merece la pena usar la calculadora
        </div>
        <p>
          Por eso merece la pena dedicar un momento a completar la calculadora. Te permitirá ver el potencial de tu
          parque, evitar supuestos erróneos y tomar decisiones basadas en hechos. Vuestro éxito es nuestro éxito, cuanto
          mejor conozcas los números, con más seguridad construirás el futuro.
        </p>
        <p>
          Empieza con el análisis. Comprueba qué resultados obtiene tu idea en nuestra calculadora ROI y luego hablemos
          del concepto.
        </p>
      </>
    ),
  },
  interpret: {
    heading: "Cómo interpretar los resultados",
    text: "La calculadora muestra un resultado orientativo basado en tus datos. Trátalo como un punto de partida para hablar del presupuesto y del modelo de operación. Los resultados dependen del mercado local y de la forma de organizar el trabajo.",
    notes: (
      <>
        <p>Población y visitantes: en un nuevo establecimiento, normalmente 2-5% de la población al mes. Verifícalo a nivel local.</p>
        <p>Ingresos por niño: entrada + gastos adicionales (restauración, máquinas, cumpleaños).</p>
        <p>Costes de personal: dependen de los turnos y de la superficie. Ten en cuenta pausas, formación y estacionalidad.</p>
        <p>Leasing: normalmente 5-7 años; su coste influye en el plazo de recuperación.</p>
      </>
    ),
    tips: {
      heading: "Consejos prácticos",
      items: [
        "Analiza el flujo de fines de semana y de días laborables – ajusta el horario de apertura.",
        "Planifica las inspecciones técnicas con antelación (EN 1176/1177).",
        "Supervisa las opiniones de los clientes – pequeños ajustes suelen aportar un gran efecto.",
        "Combina la oferta de cumpleaños con la restauración – facilita la decisión de los padres.",
      ],
    },
  },
  assumptions: {
    heading: "Supuestos básicos",
    text: "Introduce tus datos y observa cómo cambia el resultado. La calculadora recalcula todo automáticamente.",
  },
  results: {
    heading: "Resultados del cálculo",
    cta: "Hablemos de tus supuestos",
    note: "Los resultados son orientativos. Juntos verificaremos el potencial local y el modelo de operación óptimo.",
  },
  calculator: {
    format: { locale: "es-ES", paybackUnavailable: "No disponible (resultado negativo)", monthsSuffix: "meses" },
    rangeTitle: "De {min} a {max}",
    investment: {
      heading: "Inversión",
      city: { label: "Ciudad del proyecto", placeholder: "p. ej. Varsovia" },
      cityHelp: "La ciudad se incluirá en el resultado enviado por correo.",
    },
    revenue: { heading: "Ingresos" },
    birthdays: {
      heading: "Cumpleaños (ingresos adicionales)",
      help: (
        <>
          Indique el número de fiestas por <strong>mes</strong>.
        </>
      ),
    },
    costs: { heading: "Costes" },
    fields: {
      population: { label: "Población (personas en el área)", placeholder: "p. ej. 100000" },
      visitors_percent: { label: "Tasa de visitantes / mes (%)", placeholder: "p. ej. 3" },
      ticket_price: { label: "Precio de la entrada", placeholder: "p. ej. 30" },
      additional_revenue: { label: "Ingresos adicionales por niño", placeholder: "p. ej. 10" },
      parties_per_month: { label: "Fiestas de cumpleaños / mes", placeholder: "p. ej. 26" },
      kids_per_party: { label: "Niños por fiesta (prom.)", placeholder: "p. ej. 12" },
      birthday_ticket: { label: "Entrada de cumpleaños / niño", placeholder: "p. ej. 49" },
      birthday_upsell: { label: "Gastos adicionales / niño", placeholder: "p. ej. 15" },
      area: { label: "Superficie / m²", placeholder: "p. ej. 200" },
      rent_per_m2: { label: "Alquiler / m²", placeholder: "p. ej. 10" },
      staff_hourly: { label: "Coste de personal / h", placeholder: "p. ej. 25" },
      daily_hours: { label: "Horas de apertura / día", placeholder: "p. ej. 10" },
      employees: { label: "Número de empleados", placeholder: "p. ej. 3" },
      working_days: { label: "Días laborables / mes", placeholder: "p. ej. 26" },
      utilities: { label: "Costes de suministros / mes", placeholder: "p. ej. 2000" },
      equipment_cost: { label: "Coste de construcción y equipamiento", placeholder: "p. ej. 400000" },
      lease_months: { label: "Plazo de leasing (meses)", placeholder: "p. ej. 60" },
      annual_interest: { label: "Tipo de interés anual (%)", placeholder: "p. ej. 6" },
    },
    results: {
      visitors: "Visitantes / mes",
      revenue: "Ingresos mensuales (total)",
      birthdays: "incluyendo cumpleaños: {value}",
      costs: "Costes mensuales totales",
      profit: "Resultado mensual",
      payback: "Plazo de retorno estimado",
    },
    email: {
      heading: "Enviar resultado por correo",
      placeholder: "Su correo electrónico",
      aria: "Su correo electrónico",
      send: "Enviar resultado",
      consent: {
        text: "Doy mi consentimiento para el tratamiento de mis datos personales con el fin de gestionar la consulta de acuerdo con la",
        linkLabel: "Política de privacidad",
        suffix: ".",
      },
      invalid: "Introduzca una dirección de correo válida.",
      noConsent: "Marca la casilla de consentimiento para el tratamiento de datos.",
      sending: "Enviando…",
      sent: "¡Enviado! Revise su bandeja de entrada.",
      failed: "No se pudo enviar el mensaje. Inténtelo de nuevo más tarde.",
    },
  } satisfies RoiCalculatorLabels,
};
