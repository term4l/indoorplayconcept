import type { ServicePageContent } from "@/components/pages/services/types";

const GREEN = "#34d399";
const AMBER = "#fbbf24";
const ROSE = "#fb7185";
const SKY = "#38bdf8";

const U = "Umbau der Spielhalle";

export const przebudowaContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/przebudowa/hero.webp",
    kicker: "UMBAU",
    h1: "title",
    kickerStyle: "plain",
    title: "Umbau und Modernisierung Ihrer Spielhalle",
    titleSize: 40,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    // Pogrubiona fraza jak w oryginale de.
    lead: ["Modernisieren Sie Ihre Spielzone: Mit dem ", { strong: "Umbau der Spielhalle" }, " integrieren wir moderne Module, erhöhen die Sicherheit und steigern die Attraktivität Ihrer Investition."],
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Warum einen Umbau der Spielhalle durchführen?" },
        {
          type: "prose",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            [
              "Jede Spielzone nutzt sich mit der Zeit ab: Verkleidungen verlieren Farbe, Polstermaterialien scheuern durch und die Attraktivität einzelner Module sinkt, sobald neue, fortschrittlichere Lösungen auf den Markt kommen. Deshalb lohnt es sich, alle paar Jahre über eine Modernisierung nachzudenken. Ein ",
              { strong: U },
              " muss nicht zwangsläufig eine komplette Veränderung bedeuten: Manchmal reicht der Austausch einiger Schlüsselkomponenten, damit der Ort frischer wirkt und neue Gäste anzieht. In der Kinderfreizeit ändern sich Trends sehr dynamisch: interaktive Technologien, Hindernisparcours nach dem Vorbild von TV Shows oder Tunnelrutschen mit ungewöhnlichen Formen. Solche Elemente im Rahmen des ",
              { strong: U },
              " einzuführen, hilft, sich vom Wettbewerb abzuheben und den Lebenszyklus bestehender Anlagen zu verlängern.",
            ],
            [
              "Ein ",
              { strong: U },
              " ist auch eine Chance, die Fläche zu optimieren. Spielzonen entstehen oft in bestehenden Gebäuden mit begrenztem Platz. Mit der Zeit, wenn Sie die Vorlieben Ihrer Gäste kennen und das Verhalten der Kinder beobachten, können Sie Bereiche erkennen, die Gedränge verursachen oder nicht vollständig genutzt werden. Durch die Modernisierung des Layouts und das Kombinieren der Module zu neuen Konfigurationen erhöht der ",
              { strong: U },
              " die Kapazität, verbessert den Bewegungsfluss und schafft Themenbereiche für unterschiedliche Altersgruppen. So können Eltern leichter den Überblick behalten, und Kinder verbringen ihre Zeit aktiv und sicher.",
            ],
            [
              "Ebenso wichtig sind Sicherheit und die Einhaltung aktueller Normen. Die Normen EN 1176/1177 werden regelmäßig aktualisiert, und neue Vorgaben können Anpassungen bestehender Konstruktionen erfordern. Der ",
              { strong: U },
              " ist der beste Zeitpunkt, um Änderungen gemäß den neuesten Vorschriften und Vorgaben der Zertifizierungsstelle umzusetzen. Die Modernisierung umfasst unter anderem die Anpassung der Höhe von Schutzbarrieren, die Verstärkung der Konstruktion, den Austausch abgenutzter Seile und Netze sowie den Einsatz neuer dämpfender Materialien mit besseren Energieabsorptionswerten. So gewinnen Sie durch den ",
              { strong: U },
              " die Sicherheit, dass Ihre Spielzone höchste Standards erfüllt und Kinder jeden Alters bedenkenlos willkommen sind.",
            ],
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Vorteile der Modernisierung" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "sparkles" },
              title: "Neue Erlebnisse für Gäste",
              text: "durch neue Attraktionen überrascht der Umbau der Spielhalle Stammgäste und motiviert neue Besucher. Studien zeigen, dass aufgefrischte Spielzonen im ersten Jahr nach der Modernisierung bis zu 35 % mehr Frequenz erzielen können.",
            },
            {
              icon: { name: "trendingUp", color: GREEN },
              title: "Umsatzsteigerung",
              text: "Neuerungen im Angebot schaffen eine Grundlage, Ticketpreise anzuheben und zusätzliche Events zu organisieren, etwa Ninja Parcours Turniere oder Workshops für Kinder. Außerdem wird der Standort durch den Umbau der Spielhalle attraktiver für Geburtstage und Gruppenveranstaltungen.",
            },
            {
              icon: { name: "cpu", color: SKY },
              title: "Anpassung an Trends",
              text: "interaktive Technologien, sensorische Module oder VR Bereiche ziehen heute Kinder und Jugendliche an. Mit dem Umbau der Spielhalle können Sie diese Elemente integrieren, ohne die Kosten für einen kompletten Neubau von Grund auf.",
            },
            {
              icon: { name: "shieldCheck", color: GREEN },
              title: "Einsparungen beim Service",
              text: "der Austausch verschlissener Komponenten und der Einsatz neuer Konstruktionsmaterialien machen die Zone widerstandsfähiger. Das senkt Wartungskosten und reduziert die Zahl der Störungen, die einen Serviceeinsatz erfordern.",
            },
            {
              icon: { name: "layoutGrid", color: AMBER },
              title: "Bessere Raumnutzung",
              text: "durch die Anpassung des Layouts und die Neuorganisation der Module können Sie mehr freie Fläche für einen Ruhebereich der Eltern gewinnen oder einen separaten Bereich für die Kleinsten schaffen.",
            },
            {
              icon: { name: "gift", color: ROSE },
              title: "Eröffnungspaket inklusive",
              text: "Sie erhalten fertige Werbematerialien (Grafiken, kurze Videos, Post Vorlagen), einen Kampagnenplan sowie eine Checkliste für das Re Opening Event. Ergebnis: schneller Start und sofortiger Besucherzuwachs ohne zusätzliche Kosten.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Leistungsumfang beim Umbau" },
        {
          type: "cards",
          cols: 2,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "lightbulb", color: AMBER },
              title: "Analyse und Beratung",
              text: "wir führen eine erste Bestandsaufnahme der aktuellen Zone durch, identifizieren austauschbedürftige Elemente und schlagen Lösungen zur Steigerung der Attraktivität vor. Im Rahmen des Umbau der Spielhalle umfasst die Beratung auch die voraussichtlichen Investitionskosten und Marketingvorschläge.",
            },
            {
              icon: { name: "ruler", color: SKY },
              title: "Konzeptdesign",
              text: "wir erstellen 3D Visualisierungen und Grundrisse, die neue Konfigurationen zeigen. Dabei berücksichtigen wir Ergonomie, Sicherheit, Kapazität und die Vorlieben Ihrer Zielgruppe, sodass der Umbau der Spielhalle optimal passt.",
            },
            {
              icon: { name: "rotateCcw" },
              title: "Demontage und Wiederverwendung",
              text: "wir demontieren alte Module so, dass gut erhaltene Teile erneut genutzt werden können. Dadurch senken wir Kosten und reduzieren Abfall.",
            },
            {
              icon: { name: "hammer" },
              title: "Austausch und Montage",
              text: "wir installieren neue Module, ergänzen sie um moderne interaktive Elemente und tauschen Verkleidungen, Seile und Netze aus. Alle Arbeiten erfolgen gemäß EN 1176/1177, passend zum Umbau der Spielhalle.",
            },
            {
              icon: { name: "boxes", color: GREEN },
              title: "Modernisierung des Bodens",
              text: "bei Bedarf verlegen wir neue Fallschutzmatten oder rutschhemmende Materialien auf Plattformen, um Sicherheit und Optik zu verbessern.",
            },
            {
              icon: { name: "layers", color: ROSE },
              title: "Auffrischung des Designs",
              text: "wir ändern die Farbgestaltung, führen Themenmotive ein (Piraten, Weltraum, Wilder Westen), montieren Dekoelemente und LED Beleuchtung für eine besondere Atmosphäre im Zuge des Umbau der Spielhalle.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Modernisierung Schritt für Schritt" },
        {
          type: "numbered",
          items: [
            [
              "Kontakt und erste Kostenschätzung. Kontaktieren Sie uns, um über Ihre Anforderungen zu sprechen. Auf Basis eines kurzen Gesprächs erstellen wir eine erste Schätzung und schlagen einen Termin für die Besichtigung vor, als Start des ",
              { strong: U },
              ".",
            ],
            [
              "Vor Ort Termin und Detailanalyse. Unsere Spezialisten besuchen Ihr Objekt, nehmen genaue Maße, bewerten den technischen Zustand und identifizieren das Potenzial der Fläche. In dieser Phase besprechen wir Erwartungen, Inspirationen und Rahmenbedingungen für den ",
              { strong: U },
              ".",
            ],
            "Projekt und Zeitplan. Wir erarbeiten mehrere Varianten mit detaillierter Kalkulation und Ablaufplan. Dabei berücksichtigen wir die Reihenfolge der Etappen sowie Zeiten für Demontage, Montage und Finish Arbeiten.",
            [
              "Umsetzung. Wir demontieren alte Elemente, führen bei Bedarf strukturelle Reparaturen durch und montieren neue Module sowie Installationen. Wir achten auf Ausführungsqualität und arbeiten täglich länger, um die Ausfallzeit zu verkürzen, während des ",
              { strong: U },
              ".",
            ],
            "Tests und Abnahme. Nach Abschluss führen wir Sicherheitstests durch, schulen das Personal im Umgang mit den neuen Geräten und übergeben die vollständige Abnahmedokumentation. Nach der Inbetriebnahme stehen wir für Service und weitere Verbesserungen zur Verfügung.",
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Modernisierungspakete" },
        {
          type: "prose",
          sizeMobile: 13,
          paragraphs: [
            [
              "Jedes Projekt ist anders, daher bieten wir drei Pakete, die sich an Budget und Erwartungen anpassen lassen. Alle Pakete beinhalten technische Aufsicht und Normkonformität, auch beim ",
              { strong: U },
              ".",
            ],
          ],
        },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          titleSize: 19,
          titleSizeMobile: 15,
          descSizeMobile: 13,
          items: [
            {
              title: "Paket Auffrischung",
              text: "fokussiert auf den Austausch verschlissener Verkleidungen, Seile und Dämpfungselemente, eine leichte Umgestaltung sowie neue Farben und Dekormotive. Ideal für Zonen, die frischen Wind brauchen ohne große Revolution.",
            },
            {
              title: "Paket Upgrade",
              text: "umfasst neue Module (z.B. Ninja Parcours, Trampoline), eine Änderung der Konfiguration, die Modernisierung des Bodens sowie den Austausch zentraler Konstruktionselemente. Es steigert Attraktivität und Kapazität deutlich, als Teil eines erweiterten Umbau der Spielhalle.",
            },
            {
              title: "Paket Total",
              text: "kompletter Umbau mit vollständiger Demontage und Aufbau einer neuen Zone nach neuesten Trends. Enthält Konzeptdesign, vollständige Demontage und Montage sowie Multimedia Installationen. Ideal für Standorte, die den regionalen Markt dominieren wollen, mit einem umfassenden Umbau der Spielhalle.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Häufig gestellte Fragen", sizeMobile: 20 },
        {
          type: "faq",
          questionSize: 16,
          questionColor: "#e5e7eb",
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "Wie lange dauert der Umbau der Spielhalle?",
                answer:
                  "Die Dauer hängt vom Umfang ab. Eine kleine Auffrischung ist in wenigen Tagen möglich, ein kompletter Umbau mit neuen Modulen und geänderter Anordnung dauert meist etwa zwei Wochen. Den Zeitplan stimmen wir individuell ab, um Ausfallzeiten zu minimieren.",
              },
              {
                question: "Muss der Betrieb während der Modernisierung schließen?",
                answer: [
                  "Nicht immer. In vielen Fällen können wir nur einen Teilbereich sperren und die Arbeiten in Etappen durchführen. Bei größeren Modernisierungen schlagen wir Montage nachts oder außerhalb der Stoßzeiten vor, damit der Betrieb weiterlaufen kann, auch während des ",
                  { strong: U },
                  ".",
                ],
              },
              {
                question: "Was kostet das und ist die Kalkulation kostenlos?",
                answer: [
                  "Die erste Schätzung ist kostenlos. Nach einem kurzen Gespräch und Sichtung von Material (Fotos oder Video) erstellen wir eine Kalkulation vom Refresh bis zum vollständigen Upgrade. So wählen Sie den Umfang mit dem besten Verhältnis von Wirkung zu Budget für Ihren ",
                  { strong: U },
                  ".",
                ],
              },
              {
                question: "Kann ich die Modernisierung in Etappen aufteilen, um keine Einnahmen zu verlieren?",
                answer:
                  "Ja. Ein Etappenplan ist die häufigste Wahl: Wir sperren nur einen Teilbereich und arbeiten außerhalb der Spitzenzeiten, um Unterbrechungen zu minimieren. Wir legen die Reihenfolge so fest, dass jede Etappe sichtbare Ergebnisse und eine schnelle Rendite bringt",
              },
              {
                question: "Bieten Sie Finanzierung (Raten oder Leasing) oder den Rückkauf der alten Konstruktion an?",
                answer:
                  "Wir unterstützen bei Leasing oder Ratenzahlung und können auch den Weiterverkauf der bestehenden Konstruktion begleiten (Bewertung, Anzeige, Demontage). Das senkt die Einstiegskosten in eine neue, attraktivere Zone spürbar",
              },
            ],
            [
              {
                question: "Welche Unterlagen erhalte ich nach dem Umbau?",
                answer:
                  "Nach Abschluss übergeben wir die vollständige Dokumentation: Abnahmeprotokoll, Zertifikate der verwendeten Materialien, Betriebs und Wartungsanleitungen für neue Module sowie die Projektdokumentation für zukünftigen Service und mögliche Erweiterungen.",
              },
              {
                question: "Sehe ich ein 3D Projekt vor der Entscheidung?",
                answer: [
                  "Ja. Wir erstellen 3D Visualisierungen und Layout Varianten. Sie sehen, wie sich Besucherfluss, Alterszonen und wichtigste Module verändern. Das erleichtert die Entscheidung und den Vergleich der Optionen für den ",
                  { strong: U },
                  ".",
                ],
              },
              {
                question: "Wie schnell können Sie starten und wie lange dauert die Umsetzung?",
                answer:
                  "Nach Freigabe von Projekt und Kalkulation reservieren wir den nächstmöglichen Team Termin. Kleine Modernisierungen schließen wir meist in wenigen Tagen ab, größere in 2 bis 4 Wochen (im Etappenmodus, mit minimalem Einfluss auf den Verkauf).",
              },
              {
                question: "Welche Absicherung habe ich nach der Modernisierung (Garantie und Service)?",
                answer:
                  "Sie erhalten Garantie auf ausgeführte Arbeiten und Komponenten, vollständige Dokumentation sowie die Möglichkeit eines Servicepakets (Inspektionen, Prioritätsreaktion, Rabatte auf Teile). Das sichert hohe Qualität und stabile Einnahmen.",
              },
              {
                question: "Unterstützen Sie beim Marketing nach der Modernisierung?",
                answer:
                  "Ja. Wir stellen Fotos und Videos der Umsetzung bereit, liefern Social Media Materialien und geben Promotion Tipps, um zum Start die Besucherfrequenz zu erhöhen und den Verkauf schneller anzukurbeln.",
              },
            ],
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Kontaktieren Sie uns", align: "center", sizeMobile: 21 },
        {
          type: "prose",
          align: "center",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            [
              "Braucht Ihre Spielzone eine Auffrischung? Ob kleine Änderungen oder eine komplette Metamorphose: Wir beraten Sie gern und erstellen eine individuelle Kalkulation. Vertrauen Sie unserer Erfahrung und erleben Sie, wie Modernisierung die Attraktivität Ihres Objekts steigern kann, auch durch den ",
              { strong: U },
              ".",
            ],
            [
              "Noch nicht entschieden? Erwägen Sie den Verkauf der bestehenden Konstruktion: Wir helfen bei Bewertung, Angebotserstellung, Demontage und der Suche nach einem Käufer. Alternativ tauschen wir Ihre Konstruktion gegen eine völlig neue aus, und Sie wählen eine Lösung aus unserer Datenbank fertiger 3D Projekte, passend zu Ihrem ",
              { strong: U },
              ".",
            ],
            "Wenn Sie die Konstruktion bei uns gekauft haben, erhalten Sie einen Rabatt auf Modernisierung oder Austausch.",
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "3D Projekte ansehen", href: "/de/3d-designs-fur-spielzimmer/" },
            { label: "Selbst gestalten", href: "https://planner3d.indoorplayconcept.com/" },
            { label: "Kontakt", href: "/de/kontakt-2/" },
          ],
        },
      ],
    },
  ],
};
