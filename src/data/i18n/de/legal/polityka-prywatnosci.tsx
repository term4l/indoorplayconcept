import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna – przeniesiona 1:1 z oryginalnej strony (de): /de/datenschutzrichtlinie/.
// W oryginale de adresy e-mail w sekcjach 2 i 8 to <a> bez atrybutu href (tekst = adres).

const EMAIL = "hello@indoorplayconcept.com";

export const privacySections: LegalSection[] = [
  {
    title: "1. Allgemeine Informationen",
    body: (
      <>
        <p>Datum der letzten Aktualisierung: 31.12.2025</p>
        <p>
          Diese Datenschutzrichtlinie beschreibt die Grundsätze der Verarbeitung personenbezogener Daten durch Indoor Play Concept im
          Zusammenhang mit der Geschäftstätigkeit, die die Umsetzung, Montage und den Service von Indoor-Spielplätzen in Europa umfasst, sowie
          im Zusammenhang mit der Nutzung der Website, dem telefonischen und E-Mail-Kontakt und der geschäftlichen Zusammenarbeit.
        </p>
      </>
    ),
  },
  {
    title: "2. Verantwortlicher",
    body: (
      <>
        <p>Verantwortlicher für die Verarbeitung personenbezogener Daten ist:</p>
        <p>
          <strong>Indoor Play Concept</strong>
          <br />
          Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Polska
          <br />
          USt-IdNr.: PL8672111678
          <br />
          tel.: +48 663 960 969
          <br />
          e-mail: <a>{EMAIL}</a>
          <br />
          Kontaktzeiten: Mo–Fr 8:00–16:00
        </p>
      </>
    ),
  },
  {
    title: "3. Welche Daten wir verarbeiten können",
    body: (
      <>
        <p>Je nach Beziehung und Zweck können wir insbesondere folgende Daten verarbeiten:</p>
        <ul>
          <li>
            <p>Identifikations- und Kontaktdaten (z.B. Vorname, Nachname, Position, Firmenname, E-Mail, Telefonnummer),</p>
          </li>
          <li>
            <p>Abrechnungsdaten (z.B. Adresse, Steuer-/USt-Nummer, Rechnungsdaten),</p>
          </li>
          <li>
            <p>Daten zur Leistungserbringung (z.B. Montageort, Projekt- und Serviceabsprachen, Korrespondenz),</p>
          </li>
          <li>
            <p>Daten aus Korrespondenz und Gesprächen (Inhalt von Anfragen, Vereinbarungen),</p>
          </li>
          <li>
            <p>
              Technische Daten im Zusammenhang mit der Nutzung der Website (z.B. IP-Adresse, Cookie-Identifikatoren, Server-Logs), sofern
              Sie die Website nutzen.
            </p>
          </li>
        </ul>
        <p>
          Die Angabe der Daten ist freiwillig, kann jedoch erforderlich sein, um einen Vertrag abzuschließen oder zu erfüllen, ein Angebot zu
          erstellen, eine Anfrage zu bearbeiten oder gesetzlichen Pflichten nachzukommen.
        </p>
      </>
    ),
  },
  {
    title: "4. Zwecke und Rechtsgrundlagen der Verarbeitung",
    body: (
      <>
        <p>Wir verarbeiten Daten zu folgenden Zwecken und auf folgenden Rechtsgrundlagen:</p>
        <ol>
          <li>
            <p>
              Kontakt und Bearbeitung von Anfragen (Telefon, E-Mail, Formular, Korrespondenz)
              <br />
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse des Verantwortlichen an Kommunikation und Bearbeitung von
              Anfragen) oder Art. 6 Abs. 1 lit. b DSGVO, wenn die Verarbeitung zur Anbahnung eines Vertrags erfolgt.
            </p>
          </li>
          <li>
            <p>
              Erstellung eines Angebots, Abschluss und Durchführung eines Vertrags (Umsetzung, Montage, Service)
              <br />
              Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertrag oder vorvertragliche Maßnahmen).
            </p>
          </li>
          <li>
            <p>
              Abrechnung, Buchhaltung, Steuern (Rechnungsstellung, Dokumentation)
              <br />
              Rechtsgrundlage: Art. 6 Abs. 1 lit. c DSGVO (rechtliche Verpflichtung).
            </p>
          </li>
          <li>
            <p>
              Geltendmachung von Ansprüchen und Verteidigung gegen Ansprüche (z.B. Streitigkeiten, Reklamationen)
              <br />
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse des Verantwortlichen).
            </p>
          </li>
          <li>
            <p>
              Marketing eigener Dienstleistungen (z.B. Versand von Informationen an Kunden, die ihre Daten im Rahmen der Zusammenarbeit
              angegeben haben)
              <br />
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse) oder Art. 6 Abs. 1 lit. a DSGVO (Einwilligung), sofern
              erforderlich, sowie Vorschriften zur elektronischen Kommunikation (sofern anwendbar).
            </p>
          </li>
          <li>
            <p>
              Betrieb und Absicherung der Website (Statistiken, Sicherheit, Verhinderung von Missbrauch)
              <br />
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
            </p>
          </li>
        </ol>
      </>
    ),
  },
  {
    title: "5. Empfänger der Daten",
    body: (
      <>
        <p>
          Daten können an Stellen übermittelt werden, die uns bei der Durchführung unserer Geschäftstätigkeit unterstützen, ausschließlich im
          erforderlichen Umfang, insbesondere an:
        </p>
        <ul>
          <li>
            <p>IT- und Hosting-Anbieter,</p>
          </li>
          <li>
            <p>Anbieter von E-Mail-Diensten und Kommunikationstools,</p>
          </li>
          <li>
            <p>Buchhaltungsbüro und Berater,</p>
          </li>
          <li>
            <p>
              Subunternehmer und Partner, die Leistungen erbringen (z.B. Montage, Service, Transport), sofern dies zur Vertragserfüllung
              erforderlich ist,
            </p>
          </li>
          <li>
            <p>Kurier- und Transportunternehmen,</p>
          </li>
          <li>
            <p>zuständige öffentliche Stellen, sofern dies gesetzlich vorgeschrieben ist.</p>
          </li>
        </ul>
        <p>Mit Auftragsverarbeitern schließen wir, sofern erforderlich, Auftragsverarbeitungsverträge ab.</p>
      </>
    ),
  },
  {
    title: "6. Übermittlung von Daten außerhalb des Europäischen Wirtschaftsraums",
    body: (
      <p>
        Grundsätzlich verarbeiten wir Daten innerhalb des EWR. Sollte es im Zusammenhang mit den von uns genutzten Tools (z.B. E-Mail,
        Hosting, Analytik) zu einer Übermittlung von Daten außerhalb des EWR kommen, stellen wir die nach der DSGVO erforderlichen
        geeigneten Garantien sicher, insbesondere Standardvertragsklauseln.
      </p>
    ),
  },
  {
    title: "7. Speicherdauer",
    body: (
      <>
        <p>Wir speichern Daten für einen zweckabhängigen Zeitraum:</p>
        <ul>
          <li>
            <p>Daten zu Verträgen und Leistungserbringung: für die Dauer des Vertrags und anschließend für die Verjährungsfrist von Ansprüchen,</p>
          </li>
          <li>
            <p>Buchhaltungs- und Steuerunterlagen: für den gesetzlich vorgeschriebenen Zeitraum,</p>
          </li>
          <li>
            <p>
              Daten aus Korrespondenz: so lange, wie es für Kommunikation und Archivierung von Vereinbarungen erforderlich ist, jedoch nicht
              länger als bis zum Ablauf der Verjährungsfrist von Ansprüchen,
            </p>
          </li>
          <li>
            <p>Daten, die auf Grundlage einer Einwilligung verarbeitet werden: bis zum Widerruf oder bis zur Zweckerreichung.</p>
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "8. Rechte der betroffenen Personen",
    body: (
      <>
        <p>Sie haben das Recht auf:</p>
        <ul>
          <li>Auskunft,</li>
          <li>Berichtigung,</li>
          <li>Löschung,</li>
          <li>Einschränkung der Verarbeitung,</li>
          <li>Datenübertragbarkeit,</li>
          <li>Widerspruch gegen die Verarbeitung (wenn die Rechtsgrundlage ein berechtigtes Interesse ist),</li>
          <li>
            Widerruf der Einwilligung jederzeit (wenn die Verarbeitung auf Einwilligung beruht), ohne dass die Rechtmäßigkeit der Verarbeitung
            bis zum Widerruf berührt wird.
          </li>
        </ul>
        <p>
          Zur Ausübung Ihrer Rechte kontaktieren Sie uns unter: <a>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "9. Recht auf Beschwerde",
    body: (
      <p>
        Wenn Sie der Ansicht sind, dass wir Daten rechtswidrig verarbeiten, haben Sie das Recht, bei einer Aufsichtsbehörde Beschwerde
        einzulegen. In Polen ist dies der Präsident des Amtes für den Schutz personenbezogener Daten (UODO).
      </p>
    ),
  },
  {
    title: "10. Automatisierte Entscheidungsfindung und Profiling",
    body: (
      <p>
        Wir treffen Ihnen gegenüber keine Entscheidungen, die ausschließlich auf einer automatisierten Verarbeitung, einschließlich
        Profiling, beruhen und die rechtliche Wirkungen entfalten oder Sie in ähnlicher Weise erheblich beeinträchtigen würden.
      </p>
    ),
  },
  {
    title: "11. Sicherheit",
    body: (
      <p>
        Wir setzen geeignete technische und organisatorische Maßnahmen ein, um Daten vor Verlust, unbefugtem Zugriff, Veränderung oder
        Offenlegung zu schützen.
      </p>
    ),
  },
  {
    title: "12. Änderungen der Datenschutzrichtlinie",
    body: (
      <p>
        Wir können diese Datenschutzrichtlinie bei Änderungen der Rechtsvorschriften, der Technologie oder unserer Vorgehensweise
        aktualisieren. Die aktuelle Version wird auf der Website veröffentlicht.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału de). */
export const privacyPage: LegalPageContent = {
  title: "Datenschutzrichtlinie",
  subtitle: "Schutz und Verarbeitung Ihrer Daten",
  lead: "Erfahren Sie, wie wir Ihre personenbezogenen Daten schützen.",
  image: "/images/strony-prawne/hero.avif",
  sections: privacySections,
};
