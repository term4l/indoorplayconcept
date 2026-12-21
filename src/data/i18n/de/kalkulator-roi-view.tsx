/**
 * Texte der Seite „ROI-Rechner“ (/de/roi-kalkulator/) – 1:1 von indoorplayconcept.com/de/roi-kalkulator/.
 * Struktur und Exportname wie in src/data/content/kalkulator-roi-view.tsx (PL). Texte ohne Gegenstück im Original
 * (E-Mail-Zustimmung, Statusmeldungen, Bereichstitel) sind einfache Übersetzungen – siehe uwagi/braki/de-widoki.md.
 */
import type { RoiCalculatorLabels } from "@/data/content/kalkulator-roi-view";

export const kalkulatorRoiView = {
  hero: {
    image: "/images/kalkulator-roi/hero.webp",
    kicker: "ROI-KALKULATOR",
    title: "ROI-Rechner",
    lead: "Gib deine eigenen Annahmen ein. Sieh dir geschätzte Einnahmen, Kosten und die ungefähre Amortisationszeit an.",
  },
  intro: {
    heading: "Wie hoch ist die Investitionsrendite (ROI) für einen Indoor-Spielplatz?",
    readMore: { more: "mehr lesen", less: "weniger anzeigen" },
    description: (
      <>
        <p>
          Die Investitionsrendite (ROI, Return on Investment) ist eines der wichtigsten Themen für jeden Investor, der die Eröffnung eines
          Indoor-Spielplatzes plant. In der Praxis zeigt der ROI, wie schnell sich die Mittel, die für Bau und Ausstattung des Standorts
          vorgesehen sind, durch die von den Besuchern generierten Einnahmen amortisieren. Bei Indoor Play Concept unterstützen wir seit
          Jahren Unternehmer und Investoren dabei, das Potenzial solcher Investitionen zu bewerten, indem wir Spielzonen entwerfen, die
          Funktionalität, Sicherheit und Rentabilität verbinden.
        </p>
        <p>
          Der ROI-Rechner von Indoor Play Concept ist ein einfaches Tool, mit dem sich abschätzen lässt, wie lange die Amortisation deiner
          Investition in deinen Spielplatz dauert. Anhand von Daten wie der Bevölkerung im Einzugsgebiet, dem Besucheranteil, dem
          Ticketpreis oder den Fixkosten lässt sich schnell prüfen, ob die geplante Umsetzung rentabel ist und wann sie beginnt, Gewinn zu
          erwirtschaften.
        </p>
        <div role="heading" aria-level={2}>
          Was beeinflusst den ROI
        </div>
        <p>Das ROI-Ergebnis wird von vielen Faktoren beeinflusst:</p>
        <ul>
          <li>Standort des Objekts und Anzahl potenzieller Besucher,</li>
          <li>Ticketpreis sowie zusätzliche Einnahmequellen (Geburtstage, Gastronomie, Automaten),</li>
          <li>Mietkosten, Löhne der Mitarbeiter und Betriebskosten,</li>
          <li>Saisonalität sowie die Art der Marketingmaßnahmen,</li>
          <li>Haltbarkeit und Qualität der in Soft-Play-Konstruktionen verwendeten Materialien.</li>
        </ul>
        <p>
          Als Hersteller von Indoor-Spielplätzen liefert Indoor Play Concept nicht nur professionelle Konstruktionen, sondern auch Know-how
          dazu, wie sich die Rentabilität der Investition steigern lässt. Dank Erfahrung in Design, Produktion und Montage von
          Spielplätzen können wir beraten, wie man die Fläche optimiert, passende Attraktionen auswählt und Betriebskosten mit Einnahmen
          in Balance bringt.
        </p>
        <div role="heading" aria-level={2}>
          Wie schnell amortisiert sich die Investition
        </div>
        <p>
          Eine gut geplante Investition in einen Spielplatz kann sich innerhalb weniger Jahre amortisieren, und die passende Gestaltung
          von Geburtstagsbereichen, einem Cafe oder thematischen Zonen kann diese Zeit deutlich verkürzen. ROI sind nicht nur Zahlen,
          sondern ein realistisches Bild davon, wie sich ein durchdachtes Projekt in ein stabiles Familienbereich-Business übersetzt.
        </p>
        <p>
          Statistiken zeigen, dass bis zu 34 % der Unternehmen ihren ROI nicht regelmäßig messen und nur etwa 30 % der Marketer den Return
          aus Maßnahmen verlässlich bewerten können. Unternehmen, die den ROI überwachen, erzielen hingegen eine höhere Wirksamkeit und
          treffen schneller die richtigen Entscheidungen.
        </p>
        <div role="heading" aria-level={2}>
          Warum sich die Nutzung des Rechners lohnt
        </div>
        <p>
          Genau deshalb lohnt es sich, sich kurz Zeit zu nehmen und den Rechner auszufüllen. Er hilft dir, das Potenzial deines Parks zu
          erkennen, falsche Annahmen zu vermeiden und Entscheidungen auf Basis von Fakten zu treffen. Euer Erfolg ist unser Erfolg, je
          besser du die Zahlen kennst, desto sicherer gestaltest du die Zukunft.
        </p>
        <p>Starte mit der Analyse. Prüfe, welche Ergebnisse deine Idee in unserem ROI-Rechner liefert, und dann sprechen wir über das Konzept.</p>
      </>
    ),
  },
  interpret: {
    heading: "Wie die Ergebnisse zu interpretieren sind",
    text: "Der Rechner zeigt ein ориентierendes Ergebnis auf Basis deiner Angaben. Betrachte es als Ausgangspunkt für ein Gespräch über Budget und Betriebsmodell. Die Ergebnisse hängen vom lokalen Markt und der Organisation der Abläufe ab.",
    notes: (
      <>
        <p>Bevölkerung und Besucher: bei einem neuen Standort in der Regel 2-5 % der Bevölkerung pro Monat. Lokal verifizieren.</p>
        <p>Umsatz pro Kind: Eintritt plus Zusatzumsätze (Gastronomie, Automaten, Geburtstage).</p>
        <p>Personalkosten: abhängig von Einsatzplanung und Fläche. Berücksichtige Pausen, Schulungen und Saisonabhängigkeit.</p>
        <p>Leasing: meist 5-7 Jahre; die Kosten beeinflussen die Amortisationszeit.</p>
      </>
    ),
    tips: {
      heading: "Praxistipps",
      items: [
        "Analysiere Wochenend- und Wochentagsverkehr – passe die Öffnungszeiten an.",
        "Plane technische Prüfungen im Voraus (EN 1176/1177).",
        "Beobachte Kundenfeedback – kleine Anpassungen haben oft große Wirkung.",
        "Kombiniere Geburtstagspakete mit Gastronomie – das erleichtert Eltern die Entscheidung.",
      ],
    },
  },
  assumptions: {
    heading: "Grundannahmen",
    text: "Gib deine Daten ein und beobachte, wie sich das Ergebnis verändert. Der Rechner berechnet alles automatisch neu.",
  },
  results: {
    heading: "Berechnungsergebnisse",
    cta: "Lass uns über deine Annahmen sprechen",
    note: "Die Ergebnisse sind Richtwerte. Gemeinsam prüfen wir das lokale Potenzial und das optimale Betriebsmodell.",
  },
  calculator: {
    format: { locale: "de-DE", paybackUnavailable: "Nicht verfügbar (negatives Ergebnis)", monthsSuffix: "Monate" },
    rangeTitle: "Von {min} bis {max}",
    investment: {
      heading: "Investition",
      city: { label: "Investitionsstandort", placeholder: "z. B. Warschau" },
      cityHelp: "Die Stadt wird dem per E-Mail gesendeten Ergebnis hinzugefügt.",
    },
    revenue: { heading: "Einnahmen" },
    birthdays: {
      heading: "Geburtstage (zusätzlicher Umsatz)",
      help: (
        <>
          Geben Sie die Anzahl der Feiern pro <strong>Monat</strong> an.
        </>
      ),
    },
    costs: { heading: "Kosten" },
    fields: {
      population: { label: "Bevölkerung (Personen im Einzugsgebiet)", placeholder: "z. B. 100000" },
      visitors_percent: { label: "Besucherquote / Monat (%)", placeholder: "z. B. 3" },
      ticket_price: { label: "Ticketpreis", placeholder: "z. B. 30" },
      additional_revenue: { label: "Zusätzlicher Umsatz pro Kind", placeholder: "z. B. 10" },
      parties_per_month: { label: "Geburtstagsfeiern / Monat", placeholder: "z. B. 26" },
      kids_per_party: { label: "Kinder pro Feier (Ø)", placeholder: "z. B. 12" },
      birthday_ticket: { label: "Geburtstagsticket / Kind", placeholder: "z. B. 49" },
      birthday_upsell: { label: "Zusätzliche Ausgaben / Kind", placeholder: "z. B. 15" },
      area: { label: "Fläche / m²", placeholder: "z. B. 200" },
      rent_per_m2: { label: "Miete / m²", placeholder: "z. B. 10" },
      staff_hourly: { label: "Personalkosten / Std.", placeholder: "z. B. 25" },
      daily_hours: { label: "Öffnungszeiten / Tag", placeholder: "z. B. 10" },
      employees: { label: "Anzahl der Mitarbeitenden", placeholder: "z. B. 3" },
      working_days: { label: "Arbeitstage / Monat", placeholder: "z. B. 26" },
      utilities: { label: "Nebenkosten / Monat", placeholder: "z. B. 2000" },
      equipment_cost: { label: "Kosten für Bau und Ausstattung", placeholder: "z. B. 400000" },
      lease_months: { label: "Leasingdauer (Monate)", placeholder: "z. B. 60" },
      annual_interest: { label: "Jahreszinssatz (%)", placeholder: "z. B. 6" },
    },
    results: {
      visitors: "Besucher / Monat",
      revenue: "Monatlicher Umsatz (gesamt)",
      birthdays: "davon Geburtstage: {value}",
      costs: "Gesamte monatliche Kosten",
      profit: "Monatliches Ergebnis",
      payback: "Geschätzte Amortisationsdauer",
    },
    email: {
      heading: "Ergebnis per E-Mail senden",
      placeholder: "Ihre E-Mail",
      aria: "Ihre E-Mail",
      send: "Ergebnis senden",
      consent: {
        text: "Ich willige in die Verarbeitung meiner personenbezogenen Daten zur Bearbeitung der Anfrage ein gemäß der",
        linkLabel: "Datenschutzerklärung",
        suffix: ".",
      },
      invalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      noConsent: "Bitte stimmen Sie der Datenverarbeitung zu.",
      sending: "Wird gesendet…",
      sent: "Gesendet! Bitte prüfen Sie Ihr E-Mail-Postfach.",
      failed: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
    },
  } satisfies RoiCalculatorLabels,
};
