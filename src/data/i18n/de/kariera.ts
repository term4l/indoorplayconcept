// Inhalte der Seite /de/karriere/ – 1:1 aus indoorplayconcept.com/de/karriere/.
import { pages } from "./pages";

export type CareerTile = { title: string; text: string };

export type JobOffer = {
  title: string;
  type: string;
  columns: { title: string; items: string[] }[];
  note: string;
};

export const careerHero = {
  kicker: "Karriere",
  title: "Werde Teil von Indoor Play Concept",
  lead: "Wir entwerfen und bauen Indoor-Spielplätze. Wir suchen Menschen, die Ästhetik mit Sicherheit und echtem Einfluss auf das Endprodukt verbinden möchten.",
  image: "/images/kariera/hero.webp",
};

export const whyUs: CareerTile[] = [
  {
    title: "Echter Einfluss",
    text: "Jede Abteilung - von der Planung über den Kundenservice bis zur Montage - trägt zum finalen Ergebnis beim Investor bei.",
  },
  {
    title: "Teamarbeit",
    text: "Wir setzen auf Zusammenarbeit und einen schnellen Informationsfluss - Entscheidungen treffen wir gemeinsam, und jede Stimme zählt.",
  },
  {
    title: "Entwicklung und Stabilität",
    text: "Wir bieten Schulungen, klare Standards und stabile Rahmenbedingungen, damit du dich in deiner Spezialisierung weiterentwickeln kannst.",
  },
];

export const recruitmentSteps: CareerTile[] = [
  { title: "1) Bewerbung", text: "Sende deinen Lebenslauf bzw. dein Portfolio und ein paar Sätze über dich." },
  { title: "2) Kurzes Gespräch", text: "30 Minuten online über Erfahrung und Arbeitsweise." },
  { title: "3) Mini-Aufgabe", text: "Ein kleiner technischer und kreativer Case." },
];

const CLOSING_NOTE = "Wenn du in einem Team arbeiten möchtest, das kreative und sichere Räume für Kinder schafft - sende deine Bewerbung.";

const customerServiceRequirements = (language: string) => [
  `Sehr gute ${language}kenntnisse (mündlich und schriftlich).`,
  "Englisch auf kommunikationsfähigem Niveau - von Vorteil.",
  "Fähigkeit, klar und professionell zu kommunizieren.",
  "Gute Arbeitsorganisation und Sorgfalt.",
  "Erfahrung im Kundenservice ist ein zusätzlicher Vorteil.",
];

const customerServiceOffer = [
  "Stabile Anstellung und Entwicklung im B2B-Bereich.",
  "Onboarding-Schulung und Teamunterstützung.",
  "Möglichkeit zum hybriden Arbeiten.",
  "Attraktive Bedingungen und Projektprämien.",
  "Täglicher Kontakt mit internationalen Kunden.",
];

export const jobOffers: JobOffer[] = [
  {
    title: "3D-Designer/in (Spielplätze)",
    type: "Vollzeit",
    columns: [
      {
        title: "Aufgabenbereich",
        items: [
          "3D-Modellierung von Konzepten und Layouts von Spielzonen.",
          "Erstellung technischer Zeichnungen und Stücklisten.",
          "Auswahl von Materialien und Farben gemäß der Firmenbibliothek.",
          "Zusammenarbeit mit Produktion und Montage bei der Umsetzung.",
          "Prüfung der Lösungen unter Sicherheitsaspekten.",
        ],
      },
      {
        title: "Anforderungen",
        items: [
          "Erfahrung in der 3D-Modellierung.",
          "Fähigkeit, 2D-Dokumentationen zu lesen und zu erstellen.",
          "Gespür für Ästhetik und Raum.",
          "Englisch, Französisch, Niederländisch oder Deutsch auf kommunikationsfähigem Niveau (eine Sprache reicht aus).",
          "Von Vorteil: Kenntnis von Branchenstandards (z.B. EN 1176), Arbeiten mit Farben ohne Fototexturen.",
          "Genauigkeit, Termintreue, Teamfähigkeit.",
        ],
      },
      {
        title: "Wir bieten",
        items: [
          "Eine stabile Zusammenarbeit und echten Einfluss auf das Produkt.",
          "Arbeitsausrüstung und Software.",
          "Unterstützung durch ein erfahrenes Team und schnelles Feedback.",
          "Budget für Weiterentwicklung und Schulungen.",
          "Flexible Arbeitszeiten im hybriden Modell.",
        ],
      },
    ],
    note: "Bewirb dich, wenn dein Portfolio räumliche Layouts zeigt (nicht nur Produkte) - ein Link zu Behance, Drive oder GitLab ist willkommen.",
  },
  {
    title: "Customer Support Specialist (Niederländisch)",
    type: "Vollzeit",
    columns: [
      {
        title: "Aufgabenbereich",
        items: [
          "E-Mail- und Telefonkontakt mit Kunden aus Belgien und den Niederlanden.",
          "Unterstützung von Investoren in den Phasen Anfragen, Briefings und Angebote.",
          "Koordination einfacher administrativer Aufgaben und Dokumentation.",
          "Enge Zusammenarbeit mit dem Designteam und der Montage.",
          "Aufbau positiver, langfristiger Kundenbeziehungen.",
        ],
      },
      { title: "Anforderungen", items: customerServiceRequirements("Niederländisch") },
      { title: "Wir bieten", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Customer Support Specialist (Deutsch)",
    type: "Vollzeit",
    columns: [
      {
        title: "Aufgabenbereich",
        items: [
          "E-Mail- und Telefonkontakt mit Kunden aus Deutschland und Österreich.",
          "Unterstützung von Investoren bei Anfragen und der Angebotserstellung.",
          "Koordination einfacher administrativer Aufgaben und Dokumentation.",
          "Enge Zusammenarbeit mit dem Designteam und der Logistik.",
          "Aufbau positiver, langfristiger Kundenbeziehungen.",
        ],
      },
      { title: "Anforderungen", items: customerServiceRequirements("Deutsch") },
      { title: "Wir bieten", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Customer Support Specialist (Französisch)",
    type: "Vollzeit",
    columns: [
      {
        title: "Aufgabenbereich",
        items: [
          "E-Mail- und Telefonkontakt mit Kunden aus Frankreich und Belgien.",
          "Unterstützung von Investoren bei der Vorbereitung von Anfragen und Angeboten.",
          "Koordination laufender administrativer Aufgaben.",
          "Enge Zusammenarbeit mit dem Design- und Montageteam.",
          "Beziehungsaufbau und Betreuung französischsprachiger Kunden.",
        ],
      },
      {
        title: "Anforderungen",
        items: [
          "Sehr gute Französischkenntnisse (mündlich und schriftlich).",
          "Englisch oder Polnisch auf kommunikationsfähigem Niveau - von Vorteil.",
          "Hohes Maß an Professionalität und Leichtigkeit im Kontaktaufbau.",
          "Gute Arbeitsorganisation und Selbstständigkeit.",
          "Erfahrung im Kundenservice ist ein zusätzlicher Vorteil.",
        ],
      },
      {
        title: "Wir bieten",
        items: [
          "Eine stabile Anstellung in einem wachsenden Unternehmen.",
          "Onboarding-Schulung und kontinuierliche Teamunterstützung.",
          "Möglichkeit zur Remote- oder Hybridarbeit.",
          "Attraktive Vergütung und leistungsabhängige Prämien.",
          "Arbeit in einem internationalen Umfeld.",
        ],
      },
    ],
    note: CLOSING_NOTE,
  },
];

/** Die Schaltflächen „Jetzt bewerben“ führen im Original zu /de/kontakt-2/. */
export const APPLY_HREF = pages.kontakt!.path;
