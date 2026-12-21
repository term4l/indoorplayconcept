import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna – przeniesiona 1:1 z oryginalnej strony (de): /de/nutzungsbedingungen-der-website/.

const EMAIL = "hello@indoorplayconcept.com";

export const termsSections: LegalSection[] = [
  {
    title: "Einleitung",
    body: (
      <>
        <p>Datum der letzten Aktualisierung: 4. Oktober 2025</p>
        <p>
          Diese Nutzungsbedingungen („Nutzungsbedingungen“) regeln die Nutzung der Website{" "}
          <a href="http://www.indoorplayconcept.com">www.indoorplayconcept.com</a>.
        </p>
      </>
    ),
  },
  {
    title: "1. Allgemeine Bestimmungen",
    body: (
      <ul>
        <li>Betreiber der Website ist Indoor Play Concept, Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Polen.</li>
        <li>Die Nutzung der Website bedeutet die Annahme dieser Nutzungsbedingungen.</li>
        <li>
          Kontakt:&nbsp;<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </li>
      </ul>
    ),
  },
  {
    title: "2. Leistungsumfang und Funktionen",
    body: (
      <ul>
        <li>Die Website dient Informations- und Präsentationszwecken und betrifft die Planung, Produktion und Montage von Indoor-Spielplätzen.</li>
        <li>
          Wir stellen Formulare bereit: Kontaktformular, Bewerbungsformular (Karriere) sowie ein Formular für Lieferanten (Lieferanten) zur
          Übermittlung von Anfragen und Angeboten.
        </li>
        <li>Die Website bietet keinen Online-Verkauf und keine elektronischen Zahlungen an.</li>
      </ul>
    ),
  },
  {
    title: "3. Regeln für die Nutzung der Website",
    body: (
      <ul>
        <li>Nutzen Sie die Website im Einklang mit dem Gesetz, den guten Sitten und diesen Nutzungsbedingungen.</li>
        <li>Es ist untersagt, rechtswidrige, beleidigende, werbliche (Spam) oder die Rechte Dritter verletzende Inhalte zu veröffentlichen.</li>
        <li>Handlungen, die den Betrieb der Website stören können (z.B. Angriffsversuche, Automatisierungsskripte), sind untersagt.</li>
        <li>Die Nutzung von Kontaktdaten zu Marketingzwecken erfordert die vorherige Zustimmung des Betreibers der Website.</li>
      </ul>
    ),
  },
  {
    title: "4. Haftung",
    body: (
      <ul>
        <li>
          Wir bemühen uns, die Informationen auf der Website aktuell und zuverlässig zu halten, dennoch können Auslassungen oder Änderungen
          nach der Veröffentlichung auftreten.
        </li>
        <li>
          Die Website kann Links zu externen Websites enthalten. Für Inhalte und Datenschutzrichtlinien Dritter übernehmen wir keine
          Verantwortung.
        </li>
        <li>Die Inhalte der Website dienen ausschließlich Informationszwecken und stellen kein Angebot im Sinne des Zivilgesetzbuches dar.</li>
      </ul>
    ),
  },
  {
    title: "5. Urheberrechte",
    body: (
      <ul>
        <li>
          Die Materialien auf der Website (Texte, Grafiken, Fotos, Projekte, Videos) sind urheberrechtlich geschützt. Rechteinhaber: Indoor
          Play Concept, IPC Rafał Nowicki, oder Lizenzgeber.
        </li>
        <li>Das Kopieren und Verbreiten von Inhalten ohne schriftliche Zustimmung ist untersagt, sofern nicht ausdrücklich etwas anderes angegeben ist.</li>
      </ul>
    ),
  },
  {
    title: "6. Personenbezogene Daten und Kontakt",
    body: (
      <>
        <p>
          Die Regeln zur Verarbeitung personenbezogener Daten sowie zu Cookies sind in der Datenschutzrichtlinie und der Cookie-Richtlinie
          beschrieben.
        </p>
        <p>
          {/* W oryginale de to <a> bez atrybutu href (tekst = adres e-mail). */}
          Bei Fragen zur Website kontaktieren Sie bitte: <a>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "7. Änderungen der Nutzungsbedingungen und anwendbares Recht",
    body: (
      <ul>
        <li>
          Indoor Play Concept behält sich das Recht vor, diese Nutzungsbedingungen zu ändern; die neue Fassung gilt ab dem Zeitpunkt der
          Veröffentlichung auf der Website.
        </li>
        <li>In nicht geregelten Angelegenheiten findet polnisches Recht Anwendung.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału de). */
export const termsPage: LegalPageContent = {
  title: "Nutzungsbedingungen der Website",
  subtitle: "Regeln für die Nutzung der Website",
  lead: "Klare Regeln, Verantwortung und Nutzerrechte.",
  image: "/images/strony-prawne/hero.avif",
  sections: termsSections,
};
