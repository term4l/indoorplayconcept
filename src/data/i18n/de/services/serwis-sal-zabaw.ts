import type { ServicePageContent } from "@/components/pages/services/types";

const WHITE = "#ffffff";
const ROSE = "#f43f5e";
const ASK: { label: string; href: string } = { label: "Fragen Sie nach dem Paket", href: "/de/kontakt-2/" };

export const serwisContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/serwis-sal-zabaw/hero.webp",
    kicker: "Soft Play Service und Inspektionen",
    h1: "kicker",
    kickerStyle: "labelBold",
    title: "Wartung von soft play Spielbereichen",
    titleSize: 32,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    // Pogrubiona fraza jak w oryginale de.
    lead: ["Die Wartung Ihrer Anlage sichert den kontinuierlichen Betrieb Ihres soft play Bereichs: schnelle Reaktion, Konformität mit EN 1176/1177 und vollständige Servicedokumentation im Rahmen von ", { strong: "Soft Play Service und Inspektionen" }, "."],
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Service ist der Schutz Ihrer Investition" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Sicherheit und Konformität",
              text: "Prüfungen nach EN 1176/1177, Protokolle und Empfehlungen, bereit für Audits und Versicherungen.",
            },
            {
              icon: { name: "fileCheckSolid", color: WHITE },
              title: "Kostentransparenz",
              text: "Frühes Erkennen von Verschleiß und Austauschbedarf reduziert teure Ausfälle und Notfallreparaturen in Ihrem soft play Bereich.",
            },
            {
              icon: { name: "clock" },
              title: "Image und Einnahmen",
              text: "Eine gepflegte Zone bedeutet Vertrauen der Eltern und konstanten Besucherstrom. Wir arbeiten schnell, damit der Verkauf nicht ausgebremst wird.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Umfang unserer Serviceleistungen" },
        {
          type: "cards",
          titleColor: "#d4d4d4",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 2,
          tone: "glass",
          items: [
            {
              icon: { name: "clipboardList", color: WHITE },
              title: "Regelmäßige Inspektionen",
              text: "Kontrolle von Konstruktion, Befestigungen, Netzen, Schaumstoffelementen, Bezügen sowie dem Verschleiß weiterer Materialien. PDF-Bericht plus Empfehlungen und Reparaturprioritäten.",
              list: ["Funktions- und Sicherheitsprüfungen", "Teileliste und Reparaturkalkulation", "Konformität mit EN 1176/1177"],
            },
            {
              icon: { name: "wrench", color: WHITE },
              title: "Wartung und Reparaturen",
              text: "Austausch verschlissener Teile, Ergänzen und Erneuern von Bezügen, Nachspannen von Netzen, Nachziehen von Verbindern sowie mechanische und optische Reparaturen am soft play System.",
              list: ["Standardteile auf Lager", "Arbeiten außerhalb der Öffnungszeiten", "Dokumentation nach Abschluss der Arbeiten"],
            },
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Hygiene und Desinfektion",
              text: "Reinigung von Polsterelementen, Paneelen und Netzen mit professionellen Reinigungsmitteln, geeignet für soft play Anlagen.",
              list: ["Objektbezogener Hygieneplan", "Zertifizierte, geprüfte Mittel", "Reinigung von Bällebädern oder Schaumstoffgruben"],
            },
            {
              icon: { name: "message", color: WHITE },
              title: "Modernisierung und Erweiterung",
              text: "Beratung und Installation neuer Module (zum Beispiel interaktive Paneele), Austausch gegen neuere Generationen sowie Anpassung des Layouts an den Besucherfluss.",
              list: ["Attraktivitätsaudit der Zone", "Verschiedene Preisvarianten", "Umsetzung schlüsselfertig"],
            },
            {
              icon: { name: "clock", color: "var(--c-blue)" },
              title: "Notfallservice",
              text: "Wir reagieren in der Regel innerhalb von ≤ 120 Stunden, in kritischen Fällen ist eine Intervention bis 24 Stunden möglich. Wir minimieren Ausfallzeiten und sind in der gesamten Europäischen Union tätig.",
              tone: "info",
              wide: true,
              titleColor: "#e5e7eb",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Servicestandard" },
        {
          type: "prose",
          sizeMobile: 14,
          paragraphs: [
            "Jede Meldung stufen wir nach Priorität ein, damit Sie mit planbaren Reaktions- und Reparaturzeiten rechnen können.",
          ],
        },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "alert", color: ROSE },
              title: "Sicherheit und Konformität",
              text: "Sofortige Reaktion bei Sicherheitsrisiko oder Betriebsunterbrechung der Zone",
              rows: [
                ["Reaktion", "≤ 24h"],
                ["Reparatur", "bis 48 Std."],
                ["Verfügbarkeit", "7 Tage die Woche"],
              ],
            },
            {
              icon: { name: "clock", color: "#d1a81e" },
              title: "Standardmeldung",
              text: "Typische Meldungen zu Reparaturen und Instandhaltung ohne Sicherheitsrisiko.",
              rows: [
                ["Reaktion", "≤ 120 Std."],
                ["Reparatur", "bis 72 Std."],
                ["Verfügbarkeit", "Mo-Fr"],
              ],
            },
            {
              icon: { name: "clipboardList", color: "#0ea5e9" },
              title: "Regelmäßige Inspektion",
              text: "Geplante technische Prüfungen gemäß EN 1176/1177 und nach Zeitplan des Kunden.",
              rows: [
                ["Terminvereinbarung", "im Voraus"],
                ["Vor-Ort-Zeit", "5 bis 10 Tage (typisch)"],
                ["Dokumente", "PDF-Bericht plus Empfehlungen"],
              ],
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Warum Betreiber den IPC Service wählen" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              title: "Spezialisierung auf soft play Systeme und Trampolinparks",
              text: "Wir arbeiten ausschließlich in unserer Branche: soft play, Trampolinparks, Ninja-Parcours und modulare Konstruktionen. Dadurch kennen wir jedes Detail, jede Norm und typische technische Risiken, bevor sie entstehen.",
            },
            {
              title: "Originale oder gleichwertige Komponenten",
              text: "Wir verwenden bevorzugt Originalteile aus eigener Produktion. Wenn wir eine Anlage eines anderen Herstellers betreuen, wählen wir zertifizierte Ersatzteile mit vergleichbaren Parametern, damit Sicherheit und Optik erhalten bleiben.",
            },
            {
              title: "Dokumentation und Zertifikate",
              text: "Nach jedem Einsatz erhalten Sie ein vollständiges Paket: Serviceprotokoll, Fotodokumentation und Bestätigung der Konformität mit EN 1176/1177, bereit für Audit und Versicherung.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Servicepakete für soft play Anlagen" },
        {
          type: "cards",
          cols: 3,
          tone: "blue",
          titleSize: 22,
          titleSizeMobile: 17,
          items: [
            {
              title: "Basic",
              list: ["1 Inspektion pro Jahr", "Rabatt auf Teile", "Standardreaktion (≤ 96 Std.)"],
              button: ASK,
            },
            {
              title: "Business",
              tone: "amber",
              list: ["2 Inspektionen pro Jahr", "Personalschulung", "Priorität im Kalender"],
              button: ASK,
            },
            {
              title: "Premium",
              tone: "green",
              list: ["4 Inspektionen pro Jahr", "Priorisierte Serviceabwicklung", "Erweiterte Servicebetreuung"],
              button: ASK,
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Wann lohnt sich ein Serviceauftrag?" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          titleSize: 16,
          titleWeight: 400,
          titleSizeMobile: 13,
          items: [
            { icon: { name: "wrenchSmall", color: "#0ea5e9" }, title: "Sie sehen lockere Befestigungen, Abrieb oder abgenutzte Netze." },
            { icon: { name: "shield", color: "#34d399" }, title: "Elemente verlieren Farbe, Spannung oder Elastizität." },
            { icon: { name: "clock", color: "#cabd1c" }, title: "Die letzte Inspektion liegt über 12 Monate zurück." },
            { icon: { name: "alert", color: ROSE }, title: "Kinder meiden bestimmte Bereiche." },
            { icon: { name: "clipboardList", color: WHITE }, title: "Ein Audit oder eine Kontrolle durch eine Zertifizierungsstelle steht bevor." },
            {
              icon: { name: "fileCheck", color: ROSE },
              title: "Ihre Kunden achten zunehmend auf den Zustand der Ausstattung oder die Sauberkeit der Zone.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "FAQ: häufige Fragen" },
        {
          type: "prose",
          sizeMobile: 13,
          color: "var(--c-soft)",
          paragraphs: [
            "Wir haben die wichtigsten Informationen zur Wartung von soft play Anlagen zusammengestellt, damit Sie Inspektionen und Service besser planen können. Unser Team sorgt für Sicherheit, Komfort und die Ruhe des Betreibers.",
          ],
        },
        {
          type: "faq",
          questionSize: 18,
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "Wie oft sollte man eine Inspektion beauftragen?",
                answer: "Mindestens 1 Mal pro Jahr. Bei hohem Besucheraufkommen empfehlen wir 2 Inspektionen pro Jahr.",
              },
              {
                question: "Muss ich die Zone während des Services schließen?",
                answer: "Nicht immer. In den meisten Fällen reicht es, einen Teilbereich vorübergehend zu sperren.",
              },
              {
                question: "Wie schnell können Sie starten?",
                answer: "Im Standardmodus innerhalb von ≤ 120 Stunden, in dringenden Fällen bieten wir eine Expressintervention an.",
              },
              {
                question: "Bieten Sie eine laufende Servicebetreuung an?",
                answer: "Ja. Wir bieten Jahrespakete mit regelmäßigen Inspektionen und Online-Reporting.",
              },
              {
                question: "Umfasst der Service auch Reinigung?",
                answer: "Ja. Wir bieten auch die umfassende Reinigung der Konstruktion und der Spielzonen an.",
              },
            ],
            [
              {
                question: "Was erhalte ich nach Abschluss der Arbeiten?",
                answer: "PDF-Bericht, Protokoll, Teileliste und Empfehlungen, alles digital und auditbereit.",
              },
              {
                question: "Kann ich Reparaturen direkt nach der Inspektion beauftragen?",
                answer: "Ja. Wenn möglich, können unsere Techniker Reparaturen unmittelbar nach der Inspektion durchführen.",
              },
              {
                question: "Wie läuft eine Servicemeldung ab?",
                answer: "Füllen Sie einfach ein kurzes Online-Formular aus. Wir melden uns, um den Termin zu vereinbaren.",
              },
              {
                question: "Kann ich Hilfe außerhalb der Arbeitszeiten erhalten?",
                answer: "Ja. Für Kunden mit Servicepaket bieten wir eine 24-Stunden-Notfallhotline.",
              },
              {
                question: "Kann ich eine Erinnerung an die nächste Inspektion erhalten?",
                answer: "Ja. Unser System erinnert automatisch an anstehende Termine.",
              },
            ],
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Servicemeldung für eine soft play Anlage: Schritt für Schritt" },
        {
          type: "steps",
          items: [
            {
              title: "Anfrage senden oder anrufen",
              subtitle: "Online-Formular, Telefon oder WhatsApp.",
              body: [
                "Auch das beste Gespräch ersetzt keine Fotos. Sie helfen uns, nicht nur das beschädigte Teil, sondern auch das Umfeld des Problems zu beurteilen. Fügen Sie daher einige Bilder oder ein kurzes Video mit Beschreibung und Standort hinzu.",
                "Je mehr Details Sie liefern, desto schneller und genauer können wir die Maßnahmen planen. Wir empfehlen WhatsApp, weil es der schnellste und kostenlose Kommunikationsweg ist.",
                "Wenn Sie möchten, können Sie die Anfrage auch per E-Mail senden. Dann wird sie in unserem System als Priorität markiert und zu Beginn des Arbeitstages früh geprüft.",
              ],
            },
            {
              title: "Diagnose und Plan",
              subtitle: "Analyse der Unterlagen, Angebot und Besuchstermin.",
              body: [
                "Wir prüfen alle zugesandten Fotos und Materialien, um den Umfang der Störung genau zu verstehen. Danach erstellen wir eine Kalkulation für Teile und Arbeitszeit und senden Ihnen den Kostenvoranschlag mit einem vorgeschlagenen Umsetzungstermin.",
                "Nach Freigabe des Kostenvoranschlags senden wir eine Proforma-Rechnung zur Zahlung, wenn Sie kein Servicepaket nutzen.",
                "Alles erfolgt digital, um die Reaktionszeit maximal zu verkürzen.",
              ],
            },
            {
              title: "Serviceeinsatz vor Ort",
              subtitle: "Ablauf der Arbeiten und Kommunikation mit dem Kunden.",
              body: [
                "Den Einsatzplan erhalten Sie im Voraus per E-Mail. So wissen Sie genau, welcher Bereich zuerst gesperrt wird und worauf wir uns zunächst konzentrieren.",
                "Unsere Techniker arbeiten in Etappen, damit nicht die gesamte Zone blockiert wird und Ausfallzeiten minimal bleiben. Alle benötigten Teile bereiten wir vor der Anreise vor, basierend auf der vorherigen Analyse von Fotos und Unterlagen.",
                "So erledigen wir die meisten Reparaturen direkt vor Ort, ohne zweite Anfahrt und ohne unnötige Verzögerungen.",
              ],
            },
            {
              title: "Bericht, Empfehlungen und Schlussrechnung",
              subtitle: "Vollständige Dokumentation plus Empfehlungen.",
              body: [
                [
                  "Nach Abschluss erhalten Sie einen vollständigen PDF-Bericht mit der Liste der ausgeführten Tätigkeiten, Empfehlungen und einem Plan für die nächsten Schritte im Rahmen von ",
                  { strong: "Soft Play Service und Inspektionen" },
                  ".",
                ],
                "Dem Bericht fügen wir außerdem die Schlussrechnung und eine Fotodokumentation hinzu, damit Sie alles an einem Ort haben, bereit für Audit oder Versicherung.",
                "Im Bericht finden Sie auch einen Vorschlag für den Zeitplan weiterer Inspektionen, um Sicherheit und Betriebsfähigkeit dauerhaft zu sichern.",
              ],
            },
          ],
          contacts: [
            { label: "Anrufen", href: "tel:+48663960969", icon: "phone" },
            {
              label: "WhatsApp",
              href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0",
              icon: "whatsapp",
            },
            { label: "Service melden", href: "/de/serviceanfrage/", icon: "arrowRight" },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Keine Antwort auf Ihre Fragen gefunden?", align: "center" },
        {
          type: "prose",
          align: "center",
          narrow: true,
          color: "var(--c-text)",
          paragraphs: [
            [
              "Kontaktieren Sie uns. Wir beraten zu Inspektionen, Reparaturen und Modernisierung der Konstruktion. Wenn der Zustand Ihrer Zone eine größere Maßnahme erfordert, ist das möglicherweise der richtige Zeitpunkt, um Standard und Attraktivität durch eine umfassende Modernisierung zu erhöhen. Wir helfen Ihnen zu beurteilen, welche Lösung für Ihr Objekt am besten ist, inklusive ",
              { strong: "Soft Play Service und Inspektionen" },
              " als Basis für die weitere Planung.",
            ],
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "Kontaktieren Sie uns", href: "/de/kontakt-2/", arrow: true },
            { label: "Sehen Sie, wie eine Modernisierung aussieht", href: "/de/umbau/", arrow: true },
          ],
        },
      ],
    },
  ],
};
