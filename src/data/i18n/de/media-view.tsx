/**
 * Texte der Seite „Medien“ (/de/medien/) – 1:1 von indoorplayconcept.com/de/medien/. Struktur und Exportname wie in
 * src/data/content/media-view.tsx (PL). Texte ohne Gegenstück im Original (Erfolgsmeldung) siehe uwagi/braki/de-widoki.md.
 */
export const mediaView = {
  intro: {
    kicker: "FÜR MEDIEN",
    title: "Medien / Press Kit",
    lead: "Geschichte, Logos, Fotos und Kontakt. Alles, was Sie für eine Veröffentlichung über Indoor Play Concept benötigen.",
  },
  historyHeading: "Die Geschichte von Indoor Play Concept",
  shortDescription: {
    heading: "Kurze Beschreibung für Artikel",
    body: (
      <>
        <p>
          Indoor Play Concept ist ein europäischer Hersteller moderner Soft-Play-Zonen. Wir planen und produzieren Konstruktionen, die an
          die Bedürfnisse des Investors angepasst sind, und achten dabei auf Sicherheit, Langlebigkeit und maximale visuelle Wirkung.
          Unsere Umsetzungen erfüllen die Anforderungen der Normen EN 1176 und EN 1177 und werden für den Einsatz in
          Entertainment-Centern konzipiert.
        </p>
        <p>
          Wir bieten einen vollständigen Prozess, vom Audit und einer 3D-Konzeption mit Kostenkalkulation über die Produktion der Elemente
          und die Montage bis hin zu Service sowie Modernisierung bestehender Objekte. Wir unterstützen Investoren in ganz Europa und
          helfen dabei, Orte zu schaffen, die Gäste anziehen, Gemeinschaft fördern und einen realen Return on Investment ermöglichen.
        </p>
        <p>
          Uns zeichnen ein partnerschaftlicher Ansatz, eine starke technische Basis und langjährige Erfahrung in Umsetzungen für
          FEC-Parks, Einkaufszentren, Hotels, Familiencafés und Bildungsräume aus.
        </p>
      </>
    ),
  },
  factSheetHeading: "Fact sheet",
  downloads: {
    heading: "Logos und Materialien",
    kitButton: "Gesamtes Press Kit herunterladen",
    note: "Hochwertige Dateien für Druck und Web.",
  },
  spokespeopleHeading: "Ansprechpartner für Statements",
  milestonesHeading: "Meilensteine",
  form: {
    heading: "Presseanfrage",
    intro: "Schreiben Sie ein paar Sätze zum Beitrag, wir melden uns mit einer Antwort und den notwendigen Informationen zurück.",
    submit: "Anfrage senden",
    success: "Vielen Dank! Die Anfrage wurde gesendet – wir melden uns in Kürze.",
    fields: {
      name: { label: "Name", placeholder: "Vor- und Nachname" },
      outlet: { label: "Redaktion / Portal", placeholder: "Redaktion / Portal" },
      email: { label: "E-mail:", placeholder: "anna@example.com" },
      phone: { label: "Telefon", placeholder: "+48 123 123 123" },
      message: { label: "Thema des Beitrags / der Frage", placeholder: "Thema des Beitrags / der Frage" },
    },
    consent: "Ich stimme zu, dass Sie mich bezüglich meiner Anfrage kontaktieren. Die Daten verwenden wir ausschließlich zur Beantwortung.",
    note: <>Für dringende Themen bitten wir um telefonischen Kontakt:&nbsp;+48 663 960 969</>,
  },
};
