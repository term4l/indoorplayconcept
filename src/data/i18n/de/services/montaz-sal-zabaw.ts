import type { ServicePageContent } from "@/components/pages/services/types";

const BLUE = "#0ea5e9";
const WHITE = "#ffffff";

export const montazContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/montaz-sal-zabaw/hero.webp",
    imagePosition: "0 0",
    kicker: "Montage von Indoor-Spielplätzen",
    h1: "kicker",
    kickerStyle: "label",
    title: "Montage von Indoor-Spielplätzen für ein Indoor-Spielplatzsystem",
    titleSize: 45,
    leadColor: "#e5e7eb",
    leadSizeMobile: 14,
    lead: "Die Montage von Indoor-Spielplätzen ist die Phase, in der aus einem Konzept Realität wird. Wir liefern eine präzise Montage von Indoor-Spielplätzen, vollständige Dokumentation und eine stressfreie Abnahme. Wir kümmern uns um alles.",
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Unsere Stärken bei der Montage von Indoor-Spielplätzen", sizeMobile: 23 },
        {
          type: "stats",
          items: [
            { label: "Installationen", value: 150, suffix: "+" },
            { label: "Service-Reaktionszeit während der Garantiezeit", value: 72, suffix: "h" },
            { label: "Garantie", value: 24, suffix: "Monate" },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Warum IPC für die Montage von Indoor-Spielplätzen wählen?", sizeMobile: 23 },
        {
          type: "cards",
          titleSizeMobile: 15,
          descSizeMobile: 14,
          cols: 3,
          tone: "solid",
          descColor: "var(--c-soft)",
          items: [
            {
              icon: { name: "star" },
              title: "Premiumqualität",
              text: "Komponenten mit erhöhter Widerstandsfähigkeit, passgenaue Ausführung und ein ästhetisches Finish, als Standard bei der Montage von Indoor-Spielplätzen.",
            },
            {
              icon: { name: "clock" },
              title: "Schnelle Umsetzung",
              text: "Die Montage von Indoor-Spielplätzen wird im Voraus geplant und in Etappen durchgeführt, so verkürzt sich die Ausführungszeit ohne Abstriche bei der Qualität.",
            },
            {
              icon: { name: "users", color: WHITE },
              title: "Diskretes Team",
              text: "Bei der Montage von Indoor-Spielplätzen respektieren wir den Betrieb vor Ort, wir arbeiten leise, sauber und in enger Abstimmung mit dem Personal.",
            },
          ],
        },
        {
          type: "cards",
          cols: [3, 2],
          tone: "solid",
          iconSize: 24,
          titleSize: 21,
          titleSizeMobile: 20,
          descSizeMobile: 14,
          items: [
            {
              icon: { name: "compass" },
              title: "Reibungsloser Start",
              text: "Ein Zeitplan, der zu jedem Projekt passt, laufende Updates und 1:1-Kontakt. Montage von Indoor-Spielplätzen gemäß EN 1176/1177 und vollständige Bestandsdokumentation.",
              tone: "fade",
              stats: [
                { value: "Optimal", label: "Zeitplan" },
                { value: "1:1", label: "nach dem Projekt" },
                { value: "Vollständige", label: "Dokumentation" },
              ],
            },
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Weniger Risiko",
              text: "Montage von Indoor-Spielplätzen gemäß Projekt und EN 1176/1177. Alle Elemente sind auf Haltbarkeit und sichere Nutzung geprüft.",
            },
          ],
        },
        {
          type: "cards",
          cols: 2,
          tone: "solid",
          iconSize: 24,
          titleSize: 21,
          titleSizeMobile: 20,
          descSizeMobile: 14,
          items: [
            {
              icon: { name: "fileCheckSolid", color: WHITE },
              title: "Dokumentation und Abnahme",
              text: "Nach der Montage von Indoor-Spielplätzen übergeben wir ein vollständiges Paket aus Dokumenten, Zertifikaten und Produktdatenblättern, fertig für Audit oder Inspektion.",
            },
            {
              icon: { name: "clock" },
              title: "Montage außerhalb der Öffnungszeiten",
              text: "Wenn es der Ablauf im Objekt erfordert, führen wir die Montage von Indoor-Spielplätzen nachts oder in rotierenden Schichten durch, bei voller Sicherheit.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: "heading",
          title: "Prozess der Montage von Indoor-Spielplätzen",
          size: 45,
          subtitle: "Fünf Schritte, von der Logistik bis zur Übergabe der Zertifikate für die Montage von Indoor-Spielplätzen.",
        },
        {
          type: "cards",
          cols: 5,
          tone: "plain",
          iconSize: 24,
          titleSize: 21,
          titleSizeMobile: 18,
          descSizeMobile: 12,
          items: [
            {
              icon: { name: "clipboardList", color: BLUE },
              title: "Logistik und Lieferung",
              text: "Wir analysieren mögliche Logistiklösungen und koordinieren Lieferungen mit anderen Teams im Objekt, um Überschneidungen zu vermeiden. Für die Montage von Indoor-Spielplätzen werden Materialien an Orten gelagert, die mit dem Investor oder der verantwortlichen Person abgestimmt sind.",
            },
            {
              icon: { name: "wrenchSmall", color: BLUE },
              title: "Hauptmontage",
              text: "Wir montieren die komplette Konstruktion und verankern sie am Boden sowie an wichtigen tragenden Punkten, damit die Montage von Indoor-Spielplätzen maximale Stabilität und Sicherheit gewährleistet.",
            },
            {
              icon: { name: "circleCheck", color: BLUE },
              title: "Finish und Details",
              text: "Wir arbeiten schnell, jedoch mit voller Präzision, und achten bei der Montage von Indoor-Spielplätzen auf jedes Detail des Projekts sowie auf die Vereinbarungen im Vertrag.",
            },
            {
              icon: { name: "shield", color: BLUE },
              title: "Tests und Abnahme",
              text: "In den meisten Fällen schließen wir die Montage von Indoor-Spielplätzen einen Tag vor der geplanten Abnahme ab, damit die Inspektion reibungslos und ohne Stress verläuft.",
            },
            {
              icon: { name: "fileCheck", color: BLUE },
              title: "Dokumentation und Übergabe",
              text: "Die Dokumentation wird bei der Abnahme direkt an den Investor übergeben. Nach Erhalt des Zertifikats reichen wir es dem Kunden umgehend weiter, und auf Wunsch unterstützen wir auch bei der Risikoanalyse, als Teil der Montage von Indoor-Spielplätzen.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          title: "Montage von Indoor-Spielplätzen in der Praxis",
          subtitle:
            "Aus der Praxis wissen wir, dass eine gut organisierte Montage von Indoor-Spielplätzen nicht nur Geschwindigkeit bedeutet. Es geht um Präzision, Kommunikation und Sicherheit, damit der Investor ruhig schlafen kann.",
          subtitleColor: "#bababa",
        },
        {
          type: "listCards",
          items: [
            {
              title: "Unsere Arbeitsstandards",
              list: [
                "Wir arbeiten bei der Montage von Indoor-Spielplätzen immer nach dem freigegebenen Projekt, ohne Improvisation.",
                "Jeden Schritt der Montage von Indoor-Spielplätzen dokumentieren wir auf Wunsch des Kunden fotografisch.",
                "Unser Montageteam ist fest, ohne zufällige Subunternehmer, für gleichbleibende Qualität bei der Montage von Indoor-Spielplätzen.",
                "Nach der Montage von Indoor-Spielplätzen hinterlassen wir das Objekt sauber und abnahmebereit.",
              ],
            },
            {
              title: "Warum Investoren uns vertrauen",
              list: [
                "Durchgehender Kontakt mit dem Montagekoordinator ab dem ersten Tag der Montage von Indoor-Spielplätzen.",
                "Transparenter Zeitplan und tägliche Zusammenfassungen der Arbeiten während der Montage von Indoor-Spielplätzen.",
                "Anpassung der Arbeitszeiten an den Rhythmus des Objekts, damit die Montage von Indoor-Spielplätzen den Betrieb nicht stört.",
                "Sicherheit und Konformität mit EN 1176/1177, durch Dokumentation bestätigt, nach der Montage von Indoor-Spielplätzen.",
              ],
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "So schaffen wir Sicherheit für den Investor" },
        {
          type: "prose",
          as: "h2",
          size: 17,
          sizeMobile: 15,
          paragraphs: [
            "Jede Montage von Indoor-Spielplätzen führen wir unter Einhaltung der Sicherheitsregeln und bewährten Praktiken des jeweiligen Landes aus. Unabhängig vom Standort handeln wir verantwortungsvoll gegenüber Menschen, Raum und Zeit.",
            "Wir achten auf Komfort und Erholung unseres Teams, weil wir wissen, dass ein ausgeruhtes Team bei der Montage von Indoor-Spielplätzen präziser arbeitet, aufmerksamer ist und weniger Unfälle verursacht. Jeder Arbeitstag wird so geplant, dass das Tempo ohne Druck und ohne Qualitätskompromisse gehalten wird.",
            "Nach der Montage von Indoor-Spielplätzen hinterlassen wir das Objekt sauber. Abfälle, Verpackungen und Schutzmaterialien werden gemäß Recyclinggrundsätzen und lokalen Umweltvorschriften entsorgt.",
            "Noch vor Beginn der Montage von Indoor-Spielplätzen geben wir dem Investor klare Vorgaben, Umfang der Vorbereitung, Anschlusspunkte und Sicherheitszonen. So verläuft die Installation ohne Überraschungen.",
          ],
        },
        {
          type: "prose",
          sizeMobile: 15,
          color: "var(--c-soft)",
          paragraphs: [
            "Wir glauben, dass professionelle Montage von Indoor-Spielplätzen nicht nur der Aufbau der Konstruktion ist, sondern eine Arbeitskultur, in der jedes Detail und jeder Mensch zählt.",
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Häufige Fragen zur Montage von Indoor-Spielplätzen", sizeMobile: 23 },
        {
          type: "faq",
          plain: true,
          questionSize: 19,
          questionColor: "#e5e7eb",
          questionSizeMobile: 13,
          columns: [
            [
              {
                question: "Wie lange dauert die Montage von Indoor-Spielplätzen für ein Softplay-System?",
                answer:
                  "Das hängt von Umfang und Komplexität des Projekts ab, in der Regel von einigen bis zu mehreren Tagen, nachdem der Zeitplan für die Montage von Indoor-Spielplätzen vorab abgestimmt wurde.",
              },
              {
                question: "Führt ihr die Montage von Indoor-Spielplätzen in einem laufenden Betrieb durch?",
                answer:
                  "Ja. Wir arbeiten in Etappen und in Abstimmung mit dem Personal des Objekts; falls nötig erfolgt die Montage von Indoor-Spielplätzen außerhalb der Stoßzeiten.",
              },
              {
                question: "Welche Unterlagen erhalte ich nach der Montage von Indoor-Spielplätzen?",
                answer:
                  "Das komplette Paket: Anleitungen, Produktdatenblätter, Abnahmeprotokolle sowie Konformitätsunterlagen für Audit oder Inspektion nach der Montage von Indoor-Spielplätzen.",
              },
              {
                question: "Ist die Montage von Indoor-Spielplätzen mit EN 1176/1177 konform?",
                answer: "Ja. Die Montage von Indoor-Spielplätzen erfolgt gemäß EN 1176/1177, und die verwendeten Elemente sind auf Festigkeit geprüft.",
              },
              {
                question: "Wie bereite ich das Objekt für die Montage von Indoor-Spielplätzen vor?",
                answer:
                  "Für freie Zufahrt sorgen, einen Lagerbereich festlegen, Stromzugang bereitstellen und eine Kontaktperson für die Dauer der Montage von Indoor-Spielplätzen benennen.",
              },
            ],
            [
              {
                question: "Unterstützt ihr bei der Risikoanalyse zur Montage von Indoor-Spielplätzen?",
                answer:
                  "Ja, auf Wunsch unterstützen wir die Erstellung der Risikoanalyse und der Unterlagen für Zertifizierungsstellen im Rahmen der Montage von Indoor-Spielplätzen.",
              },
              {
                question: "Wie sieht es mit der Sauberkeit nach der Montage von Indoor-Spielplätzen aus?",
                answer:
                  "Ja. Wir arbeiten in Etappen und in Abstimmung mit dem Personal des Objekts; falls nötig führen wir Arbeiten außerhalb der Stoßzeiten aus, damit die Montage von Indoor-Spielplätzen geordnet abläuft.",
              },
              {
                question: "Wie sind Garantie und Service-Reaktionszeit nach der Montage von Indoor-Spielplätzen?",
                answer:
                  "Standardmäßig 24 Monate, abhängig vom Vertrag; die Service-Reaktionszeit beträgt bis zu 72 h nach Meldung, vorbehaltlich der Verfügbarkeit von Ersatzteilen nach der Montage von Indoor-Spielplätzen.",
              },
              {
                question: "Wovon hängt der Preis der Montage von Indoor-Spielplätzen ab?",
                answer:
                  "Von Größe und Komplexität des Projekts, den Logistikbedingungen sowie dem Termin. Nach einem kurzen Briefing erstellen wir ein Angebot für die Montage von Indoor-Spielplätzen.",
              },
              {
                question: "Wer koordiniert die Arbeiten vor Ort bei der Montage von Indoor-Spielplätzen?",
                answer:
                  "Ein dedizierter Montagekoordinator sorgt für постоянный 1:1-Kontakt, tägliche Zusammenfassungen und Zeitplan-Updates während der Montage von Indoor-Spielplätzen. Bei größeren Projekten überwacht der Inhaber von Indoor Play Concept den Ablauf der Montage von Indoor-Spielplätzen persönlich vor Ort.",
              },
            ],
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Keine Antwort zu deiner Montage von Indoor-Spielplätzen gefunden?", align: "center" },
        {
          type: "prose",
          sizeMobile: 14,
          align: "center",
          narrow: true,
          paragraphs: [
            "Kontaktiere uns, wir beraten gerne zu Zeitplan, Logistik der Montage von Indoor-Spielplätzen oder zu Unterlagen, die für die Abnahme benötigt werden. Wenn dich After-Sales-Betreuung und technische Prüfungen interessieren, besuche unseren Servicebereich.",
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "Zum Kontakt", href: "/de/kontakt-2/", arrow: true },
            { label: "Servicebereich ansehen", href: "/de/soft-play-service-und-inspektionen/", arrow: true },
          ],
        },
      ],
    },
  ],
};
