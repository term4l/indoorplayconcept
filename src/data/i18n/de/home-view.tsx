/**
 * Texte der Startseite (/de/) – 1:1 von indoorplayconcept.com/de/. Struktur und Exportname wie in
 * src/data/content/home-view.tsx (PL). Fehlt im Original ein Text (alt-Attribute der Bilder), ist der Wert "".
 */
import type { ReactNode } from "react";
import type { ArrangementScale } from "@/data/content/home";

export type Arrangement = {
  scale: ArrangementScale;
  eyebrow: string;
  title: string;
  body: ReactNode;
  alt: string;
};

const arrangements: Arrangement[] = [
  {
    scale: "s",
    eyebrow: "kleine Spielbereiche",
    title: "Kleine Flächen (30 bis 100 m²)",
    alt: "",
    body: (
      <>
        <p>
          Eine kompakte Spielzone ist eine dezente Ergänzung, die Familien mit kleinen Kindern ganz natürlich anzieht. Kinder erhalten
          einen sicheren Raum zum Spielen, während Eltern Ihr Angebot in Restaurant, Café oder einem anderen Dienstleistungsbetrieb in Ruhe
          genießen können. Das ist eine einfache, wirksame Strategie: Kinder spielen, Eltern bleiben länger, bestellen mehr und kommen
          häufiger wieder. Als Hersteller von Indoor-Spielplätzen planen wir diese Zonen so, dass sie sich nahtlos in Ihr Konzept
          einfügen.
        </p>
        <p>
          Auf 30 bis 100 m² lässt sich eine modulare, ansprechende Zone schaffen, die wenig Platz beansprucht und Kindern dennoch Bewegung
          und Spaß bietet. Das ist eine Investition, die nahezu von selbst wirkt: Sie verlängert die Verweildauer, steigert den Umsatz und
          zieht Familien mit Kindern an, ohne dass eine Hauptattraktion oder großes Marketing nötig ist. Ein Hersteller von
          Indoor-Spielplätzen kann dabei die passende Modulkombination für Ihre Fläche empfehlen.
        </p>
        <p>
          In dieser Variante ist ein Spielbereich ein Business-Tool: Er ist nicht der Star des Standorts, unterstützt aber den Umsatz
          effektiv, indem er Familien Komfort und Sicherheit bietet und Ihnen einen messbaren Return on Investment liefert. Als Hersteller
          von Indoor-Spielplätzen setzen wir den Fokus auf Funktion, Sicherheit und Rentabilität.
        </p>
      </>
    ),
  },
  {
    scale: "m",
    eyebrow: "mittelgroße Spielbereiche",
    title: "Mittelgroße Standorte (100 bis 700 m²)",
    alt: "",
    body: (
      <>
        <p>
          Anlagen in dieser Größenordnung können erfolgreich als eigenständige Freizeitstandorte betrieben werden. Ebenso gut
          funktionieren sie als Teil eines größeren Komplexes und generieren Einnahmen unabhängig von anderen Elementen der Investition.
          Ein Hersteller von Indoor-Spielplätzen berücksichtigt dabei Betriebsabläufe, Kapazität und Zielgruppen von Anfang an.
        </p>
        <p>
          Bei Projekten dieser Art lohnt es sich, von Beginn an eine Erweiterungsstrategie zu planen, damit der Standort attraktiv bleibt
          und weiterhin Gäste anzieht, statt das Risiko lokaler „Sättigung“ einzugehen. Das regelmäßige Hinzufügen neuer Module oder
          Attraktionen stärkt die Kundenbindung und hält die Besucherzahlen hoch. Als Hersteller von Indoor-Spielplätzen planen wir
          Modularität und spätere Ausbaustufen direkt mit ein.
        </p>
        <p>
          Auf 100 bis 700 m² lässt sich ein breites Spektrum an Sport- und Freizeitattraktionen gestalten, von aktiven Bewegungszonen bis
          zu Themenbereichen. Die endgültige Ausprägung des Projekts hängt vor allem von der Gebäudehöhe ab, in dieser Größenordnung sind
          die Einschränkungen jedoch deutlich geringer als bei kleineren Standorten. Ein Hersteller von Indoor-Spielplätzen kann hier
          verschiedene Szenarien in mehreren Varianten darstellen.
        </p>
        <p>
          Bevor Sie einen Standort wählen, stellen Sie sicher, dass das Gebäude ausreichend Parkplätze bietet, eine gute Anbindung an den
          öffentlichen Nahverkehr hat und über eine Infrastruktur verfügt, die eine große Zahl an Gästen effizient bedienen kann.
        </p>
        <p>
          Das sind zentrale Faktoren, die den Komfort der Besucher beeinflussen und damit einen stabilen, schnelleren Return on Investment
          ermöglichen.
        </p>
      </>
    ),
  },
  {
    scale: "xl",
    eyebrow: "große Spielbereiche",
    title: "Große Hallen (700 bis 2000+ m²)",
    alt: "",
    body: (
      <>
        <p>
          Große Hallen mit 700 bis 2000+ m² sind Investitionen von nationaler Bedeutung, die zu einer Ikone für Unterhaltung und Prestige
          werden können. Sie ziehen Kunden aus einem weiten Einzugsgebiet an und sorgen für konstanten Besucherstrom. Als Hersteller von
          Indoor-Spielplätzen entwickeln wir dafür Konzepte, die Skalierbarkeit und ein klares Nutzungserlebnis vereinen.
        </p>
        <p>
          Bereits in der Planungsphase ist ein Masterplan erforderlich, der einen attraktiven Mix aus Zonen für Kinder, Jugendliche und
          Erwachsene umfasst, Raum für künftige Erweiterungen einplant und moderne Systeme für Management, Warteschlangensteuerung und
          Analytik integriert. Ein Hersteller von Indoor-Spielplätzen liefert dafür eine strukturierte Roadmap und priorisierte Varianten.
        </p>
        <p>
          Solche Anlagen benötigen eine durchdachte Besucherführung, hohe Kapazität, umfangreiche Back-of-House-Infrastruktur und höchste
          Sicherheitsstandards, damit der Betrieb reibungslos läuft und Gäste sich wohlfühlen.
        </p>
        <p>
          In dieser Größenordnung ist es außerdem entscheidend, die Gebäudearchitektur bereits im Design zu berücksichtigen und
          Funktionsflächen wie Garderoben oder Schließfachbereiche einzuplanen. Das hebt den Servicestandard spürbar.
        </p>
        <p>
          Um sich vom Wettbewerb abzuheben, sind auch Premium-Elemente wichtig: interaktive Attraktionen, eine ausgefeilte Szenografie und
          Gestaltung, eine einzigartige Marke sowie ein ganzheitliches Kundenerlebnis, gestützt durch eine Marketingstrategie und eine
          hochwertige Event-Inszenierung. Ein Hersteller von Indoor-Spielplätzen kann diese Bausteine zu einem konsistenten Gesamtkonzept
          verbinden.
        </p>
      </>
    ),
  },
];

export const homeView = {
  hero: {
    title: "Hersteller von Indoor-Spielplätzen",
    kicker: "Realistische Kosten • Gemeinsame Entscheidungen • Erreichbare Ergebnisse",
    heading: (
      <>
        Hersteller von Indoor-Spielplätzen
        <br /> Maßgeschneiderte Lösungen für Ihr Unternehmen
      </>
    ),
    sub: "Von Cafés bis zu großen FEC Parks",
    lead: (
      <>
        In unserer Bibliothek finden Sie Entwürfe für Indoor Softplay Spielplätze in verschiedenen Größen. Als Hersteller von
        Indoor-Spielplätzen entwickeln wir außerdem ein Spielbereichskonzept, das zu Ihrem Budget und Ihrer Fläche passt, und wir legen
        alle Kosten transparent offen, Variante für Variante.
      </>
    ),
    cta: "Entdecken Sie Beispielprojekte und deren Umsetzungskosten",
  },
  projects: {
    eyebrow: "IPC Hersteller von Indoor-Spielplätzen, unsere Projekte",
    title: "Produkte und Module, wir verbinden sie zu einem stimmigen Indoor-Spielplatz-System",
    aside: "Entscheiden Sie, was Sie brauchen",
    cta: "Entdecken Sie Projekte, die unsere Designer entwickelt haben",
  },
  arrangements: {
    title: "Beispielhafte Umsetzungen, Hersteller von Indoor-Spielplätzen von Mikroflächen bis zu großen FECs",
    aside: "Sehen Sie, wie Sie das Potenzial Ihres Standorts nutzen können",
    carouselLabel: "Carousel",
    cta: "PROJEKTE FÜR DIESE GRÖSSENORDNUNG",
    mediaLabel: "3D-Konzept",
    items: arrangements,
  },
  process: {
    title: "Zusammenarbeitsprozess",
    aside: "Ein klarer Weg vom Audit bis zur Standortentwicklung, gemeinsame Entscheidungen und Kostenkontrolle in jeder Phase",
    carouselLabel: "Carousel",
    ctaText: <>Starten wir mit einem kurzen Gespräch, danach erhalten Sie innerhalb von 48 Stunden eine erste Variante inklusive Kosten.</>,
    cta: "Zum Zusammenarbeitsprozess",
  },
  faq: {
    title: "Zuerst Diagnose und Varianten, danach eine gemeinsame Entscheidung",
    aside: "Keine Kostenüberraschungen. Klare Antworten auf die häufigsten Bedenken",
    carouselLabel: "Carousel",
    cta: "Finden Sie Antworten auf Ihre Fragen",
  },
  caseStudies: {
    eyebrow: "Hersteller von Indoor-Spielplätzen, unsere umgesetzten Projekte, Case Studies",
    title: "Softplay Hersteller, Case Studies",
    before: {
      src: "/images/home/przed.webp",
      alt: "FEC Belgien — Modernisierung eines Trampolinparks — vorher",
    },
    after: {
      src: "/images/home/po.webp",
      alt: "FEC Belgien — Modernisierung eines Trampolinparks — nachher",
    },
    cardTitle: "FEC Belgien, Modernisierung eines Trampolinparks",
    tags: "Sicherheit • neue Zonen • vielfältigeres Angebot",
    body: (
      <>
        <p>
          <strong>Ziel des Investors</strong>: die Sicherheit verbessern und die Attraktivität des Trampolinpark-Angebots erhöhen, das
          teilweise falsch organisiert war. Fehlende sichere Böden und eine begrenzte Zahl an Attraktionen senkten die Zufriedenheit der
          Besucher und erschwerten es, einen Wettbewerbsvorteil zu halten.
        </p>
        <p>
          <strong>Unsere Lösung</strong>: Wir demontierten einen Teil der bestehenden Trampoline und schufen zwei Zonen, eine für die
          jüngsten Kinder und eine für ältere Kinder. Für die älteren Kinder integrierten wir Rugged Interactive Spiele und ergänzten im
          Trampolinbereich ein Sportfeld mit interaktiven Add-ons sowie einen AirCourt von AirTrack Factory.
        </p>
        <p>
          <strong>Geschäftliches Ergebnis</strong>: Der Standort erhielt ein umfassendes, vielfältiges Angebot für verschiedene
          Altersgruppen, die Verweildauer stieg und die Gästefrequenz verbesserte sich. Die Modernisierung stärkte das FEC-Image als
          sicheren und innovativen Ort.
        </p>
      </>
    ),
    cta: "Sprechen wir über ein Projekt in diesem Stil mit einem Hersteller von Indoor-Spielplätzen",
  },
  testimonials: {
    title: "Kundenstimmen",
    aside: "Ergebnisse sind wichtiger als Versprechen",
    carouselLabel: "Carousel",
  },
  magazine: {
    title: "Play Magazine / Inspiration / Wissen / Tipps",
    aside: "Informiert bleiben, eine praktische Wissensquelle rund um Spielbereiche vom Hersteller von Indoor-Spielplätzen",
    cta: "Sehen Sie, wie Sie sich auf die Investition vorbereiten",
  },
  about: {
    title: "Über uns",
    aside:
      "Hersteller von Indoor-Spielplätzen und Anbieter von Softplay-Zonen. Wir planen, produzieren und montieren Lösungen, die spürbar Einfluss auf Besucherzahlen, Geburtstagsbuchungen und Umsatz haben",
    eyebrow: "Marktführer im Bereich Indoor-Spielplätze und Softplay",
    cardTitle: "Indoor Play Concept",
    body: (
      <>
        <p>
          Wir gestalten Räume, die für Ihren Erfolg arbeiten. Wir verbinden ansprechendes Design mit sicherer Konstruktion und messbarem
          ROI. Wir starten mit einem detaillierten Audit und einem 3D-Konzept inklusive Kostenplan und übernehmen danach die volle
          Verantwortung für jede Phase, von der Produktion über die Montage bis zur Eröffnung des Standorts. Als Hersteller von
          Indoor-Spielplätzen halten wir den Prozess klar, transparent und verbindlich.
        </p>
        <p>
          Unsere Zusammenarbeit endet nicht am Tag der Montage. Wir unterstützen Sie auch nach dem Start mit Service, Beratung und
          laufender technischer Betreuung. So bleibt Ihr Spielbereich über Jahre modern und profitabel.
        </p>
        <p>
          Sie investieren nicht nur in ein Projekt, sondern in eine Partnerschaft, in der wir auf derselben Seite stehen, vom ersten
          Entwurf bis zur täglichen Unterstützung.
        </p>
      </>
    ),
    cta: "Erfahren Sie, wer wir sind und wie wir arbeiten",
  },
  contact: {
    eyebrow: "Haben Sie eine Frage zu Spielbereichen?",
    title: "Haben Sie freie Fläche? Machen Sie daraus eine Investition mit gewünschten Ergebnissen",
    lead: "Buchen Sie ein 30-Minuten-Gespräch. Wir definieren Prioritäten und empfehlen, welche Schritte sich zuerst lohnen, gemeinsam mit einem Hersteller von Indoor-Spielplätzen.",
  },
};
