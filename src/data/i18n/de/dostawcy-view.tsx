/**
 * Texte der Seite „Zusammenarbeit“ (/de/zusammenarbeit/) – 1:1 von indoorplayconcept.com/de/zusammenarbeit/.
 * Struktur und Exportname wie in src/data/content/dostawcy-view.tsx (PL); Feldnamen (`name`) sind gleich.
 */
import type { DostawcyCard, DostawcyTextField } from "@/data/content/dostawcy-view";

export const dostawcyView = {
  intro: {
    kicker: "Zusammenarbeit",
    title: "Werden Sie unser Lieferant",
    lead: "Wir suchen Fertigungspartner, die Qualität, Sicherheit und Termintreue ebenso ernst nehmen wie wir.",
    image: "/images/dostawcy/hero.webp",
  },
  why: {
    heading: "Warum sich eine Zusammenarbeit mit uns lohnt",
    items: [
      {
        title: "Stetige Nachfrage",
        text: "Wir realisieren Projekte für Investoren in Polen und in der EU. Wir suchen bewährte Lieferanten von Komponenten für Indoor-Spielplätze.",
      },
      {
        title: "Klare Standards",
        text: "Wir arbeiten auf Grundlage von Normen und Checklisten (u.a. EN 1176), wodurch die Zusammenarbeit planbar ist.",
      },
      {
        title: "Partnerschaftlicher Ansatz",
        text: "Wir suchen branchenweit nach Lösungen. Wenn Ihr Produkt einen echten Mehrwert für den Investor bietet, setzen wir es gerne ein.",
      },
    ] satisfies DostawcyCard[],
  },
  steps: {
    heading: "So läuft die Zusammenarbeit ab",
    items: [
      {
        title: "1) Anmeldung",
        text: "Senden Sie Informationen über Ihr Unternehmen, Ihre Produktionsmöglichkeiten und Zertifikate. Fügen Sie Fotos oder ein Portfolio hinzu.",
      },
      {
        title: "2) Prüfung",
        text: "Wir prüfen die Übereinstimmung mit den Anforderungen (Materialien, Toleranzen, Design, Normen, Lead Time, MOQ).",
      },
      {
        title: "3) Pilotphase",
        text: "Wir starten mit einer kleinen Serie oder Mustern. Wenn Qualität und Termine passen, nehmen wir Sie in unsere Liste fester Lieferanten auf.",
      },
    ] satisfies DostawcyCard[],
  },
  invite: {
    heading: "Einladung für Hersteller und Lieferanten",
    title: "Produzieren Sie Lösungen, die einen Mehrwert schaffen können?",
    text: "Wenn Sie der Meinung sind, dass Ihre Produkte oder Komponenten hohe Qualitäts- und Sicherheitsstandards erfüllen und zudem die Langlebigkeit, Ergonomie oder Ästhetik unserer Umsetzungen verbessern, stellen Sie uns Ihr Angebot vor. Wir interessieren uns unter anderem für:",
    interests: [
      "Konstruktionselemente und Befestigungen,",
      "Schäume, Stoffe, Netze,",
      "Komponenten aus Kunststoff, Gummi, Sperrholz, Stahl und Aluminium,",
      "Beleuchtung, interaktive Module, sensorische Module,",
      "Beschichtungen, Oberflächen, Montagezubehör.",
      "Attraktionen, die wir als wertvoll für unsere Projekte einstufen können.",
    ],
  },
  form: {
    heading: "Lieferantenanmeldung",
    submit: "Anfrage senden",
    success: "Vielen Dank! Die Anmeldung wurde gesendet – wir melden uns nach der Prüfung.",
    textFields: [
      { name: "name", label: "Firmenname", autoComplete: "organization" },
      { name: "email", label: "E-Mail-Adresse", type: "email", autoComplete: "email" },
      { name: "phone", label: "Telefon", type: "tel", autoComplete: "tel" },
      { name: "www", label: "Website / Online-Katalog", autoComplete: "url" },
      { name: "region", label: "Lieferregion (PL/EU/andere)" },
      { name: "categories", label: "Produktkategorien (z.B. Schäume, Metall, Netze)" },
      { name: "moq", label: "MOQ/Preismodell (z.B. Stk./lfm/m2)" },
      { name: "certificates", label: "Zertifikate/Normen (z.B. EN 1176, ISO 9001)" },
      { name: "portfolio", label: "Link zum Portfolio/Fotos (Drive/WeTransfer)", full: true },
    ] satisfies DostawcyTextField[],
    capabilities: {
      label: "Produktionsmöglichkeiten (Materialien, Toleranzen, Abmessungen, Kapazitäten, Lead Time)",
      placeholder: "Produktionsmöglichkeiten (Materialien, Toleranzen, Abmessungen, Kapazitäten, Lead Time)",
    },
    message: {
      label: "Beschreiben Sie kurz die vorgeschlagene Zusammenarbeit: was Sie einbringen, welche Vorteile Sie bieten, Beispielprojekte.",
      placeholder: "Beschreiben Sie kurz die vorgeschlagene Zusammenarbeit: was Sie einbringen, welche Vorteile Sie bieten, Beispielprojekte.",
    },
    consent: "Ich erkläre mich damit einverstanden, im Zusammenhang mit der Anfrage kontaktiert zu werden. Die Daten verwenden wir ausschließlich zur Beantwortung.",
    note: <>Oder schreiben Sie direkt an:&nbsp;hello@indoorplayconcept.com</>,
  },
  faq: {
    heading: "Häufig gestellte Fragen",
    items: [
      {
        title: "Was suchen wir?",
        text: "Qualität, Wiederholbarkeit und Termintreue. Wir bevorzugen Lieferanten, die Verbesserungen vorschlagen können und den gesamten Produktlebenszyklus im Blick haben.",
      },
      {
        title: "Wie bewerten wir?",
        text: "Muster, Referenzen, Normkonformität, Serienflexibilität, transparente Kalkulation sowie Lead Time. Wir beginnen mit einer Pilotphase.",
      },
      {
        title: "Wie geht es weiter?",
        text: "Nach der Prüfung nehmen wir Sie in unsere Liste fester Lieferanten auf und laden Sie bei kommenden Projekten zu Angebotsanfragen ein.",
      },
    ] satisfies DostawcyCard[],
  },
};
