/** Teksty strony /es/medios/ (wstęp, nagłówki sekcji, krótki opis, formularz zapytania prasowego) – 1:1 z oryginału es. */
export const mediaView = {
  intro: {
    kicker: "PARA LOS MEDIOS",
    title: "Medios / Dossier de prensa",
    lead: "Historia, logotipos, fotos y contacto. Todo lo que necesitas para publicar sobre Indoor Play Concept.",
  },
  historyHeading: "Historia de Indoor Play Concept",
  shortDescription: {
    heading: "Breve descripción para artículos",
    body: (
      <>
        <p>
          Indoor Play Concept es un fabricante europeo de zonas soft play modernas. Diseñamos y producimos estructuras
          adaptadas a las necesidades del inversor, cuidando la seguridad, la durabilidad y el máximo impacto visual.
          Nuestras realizaciones cumplen los requisitos de las normas EN 1176 y EN 1177 y están diseñadas para su uso en
          centros de ocio.
        </p>
        <p>
          Ofrecemos un proceso completo, desde la auditoría y el concepto 3D con presupuesto, pasando por la producción y
          el montaje, hasta el servicio y la modernización de instalaciones existentes. Apoyamos a inversores en toda
          Europa, ayudando a crear lugares que atraen visitantes, construyen comunidad y generan un retorno real de la
          inversión.
        </p>
        <p>
          Nos distingue un enfoque de colaboración, una sólida base técnica y muchos años de experiencia en proyectos
          para parques FEC, centros comerciales, hoteles, cafeterías familiares y espacios educativos.
        </p>
      </>
    ),
  },
  factSheetHeading: "Ficha informativa",
  downloads: {
    heading: "Logotipos y materiales",
    kitButton: "Descargar el dossier de prensa completo",
    note: "Archivos de alta calidad para impresión y web.",
  },
  spokespeopleHeading: "Portavoces",
  milestonesHeading: "Hitos",
  form: {
    heading: "Consulta de prensa",
    intro: "Escribe unas líneas sobre el material y volveremos con una respuesta y la información necesaria.",
    submit: "Enviar consulta",
    success: "¡Gracias! La consulta ha sido enviada; te responderemos pronto.",
    fields: {
      name: { label: "Nombre y apellidos", placeholder: "Nombre y apellidos" },
      outlet: { label: "Redacción / medio", placeholder: "Redacción / medio" },
      email: { label: "Correo electrónico:", placeholder: "anna@example.com" },
      phone: { label: "Teléfono", placeholder: "+48 123 123 123" },
      message: { label: "Tema del material / pregunta", placeholder: "Tema del material / pregunta" },
    },
    consent:
      "Doy mi consentimiento para que se pongan en contacto conmigo en relación con la consulta. Utilizaremos los datos únicamente para responder.",
    note: <>Para asuntos urgentes, por favor contacte por teléfono: +48 663 960 969</>,
  },
};
