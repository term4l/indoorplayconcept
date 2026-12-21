import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść deklaracji – przeniesiona 1:1 z oryginalnej strony (de): /de/erklarung-zur-barrierefreiheit/.

export const accessibilitySections: LegalSection[] = [
  {
    title: "Einleitung",
    body: (
      <>
        <p>
          Diese Erklärung gilt für die Website indoorplayconcept.com, die von Indoor Play Concept (IPC Rafał Nowicki) betrieben wird. Wir
          streben digitale Barrierefreiheit gemäß den WCAG 2.1-Richtlinien auf Konformitätsstufe AA an.
        </p>
        <p>Datum der Veröffentlichung der Erklärung: 1. August 2024</p>
        <p>Datum der letzten Aktualisierung: 4. Oktober 2025</p>
      </>
    ),
  },
  {
    title: "Konformitätsstatus",
    body: (
      <p>
        Die Website ist teilweise mit den WCAG 2.1-Richtlinien auf Konformitätsstufe AA vereinbar. Nachfolgend nennen wir bekannte
        Einschränkungen, die wir in naher Zukunft beheben möchten.
      </p>
    ),
  },
  {
    title: "Bekannte Einschränkungen der Barrierefreiheit",
    body: (
      <>
        <ul>
          <li>Vorher/Nachher-Schieberegler: keine vollständige Tastaturbedienung sowie fehlende ARIA-Attribute für die Rolle des Schiebereglers.</li>
          <li>Modale Dialogfenster: fehlende Fokusfalle (focus trap) und unvollständige ARIA-Beschreibungen.</li>
          <li>Link „Zum Inhalt springen”: derzeit fehlt eine Funktion, mit der wiederkehrende Navigation übersprungen werden kann.</li>
          <li>Sichtbarer Fokus: bei einigen Elementen kann er weniger gut erkennbar sein.</li>
          <li>Animationen: ein Teil der Animationen berücksichtigt die Einstellung „Bewegungen reduzieren“ nicht.</li>
          <li>Kontrast von kleinem Text: einige kleine Beschriftungen haben einen zu geringen Kontrast.</li>
        </ul>
        <p>Diese Einschränkungen beeinträchtigen den Zugang zu den wichtigsten Inhalten nicht. Wir arbeiten daran, sie schrittweise zu verbessern.</p>
      </>
    ),
  },
  {
    title: "Umfang der Website und technische Informationen",
    body: (
      <ul>
        <li>Die Website ist responsiv und für mobile Geräte optimiert.</li>
        <li>Die Inhalte sind semantisch strukturiert (Überschriften, aria-labels).</li>
        <li>Bilder verfügen, soweit möglich, über Alternativtexte.</li>
        <li>Formulare haben eindeutige Feldbeschriftungen.</li>
        <li>Unterstützte Browser: Chrome, Edge, Firefox, Safari.</li>
      </ul>
    ),
  },
  {
    title: "Methodik zur Bewertung der Konformität",
    body: (
      <p>
        Die erste Bewertung wurde intern durchgeführt: Prüfung der HTML-Semantik, der Tastaturnavigation, der ARIA-Kennzeichnungen, des
        Kontrasts sowie des Verhaltens modaler Dialogfenster. Mit der Weiterentwicklung der Website planen wir regelmäßige Überprüfungen und
        Tests mit Nutzenden.
      </p>
    ),
  },
  {
    title: "Probleme melden und Kontakt",
    body: (
      <>
        <p>Wenn du Schwierigkeiten bei der Nutzung der Website feststellst, kontaktiere uns bitte:</p>
        <ul>
          <li>
            <a href="mailto:hello@indoorplayconcept.com">&nbsp;E-Mail: </a>
            <a href="mailto:hello@indoorplayconcept.com">hello@indoorplayconcept.com</a>
          </li>
          <li>
            <a href="tel:+48663960969">Telefon: +48 663 960 969</a>
          </li>
        </ul>
        <p>
          Bitte gib die Adresse der Unterseite, eine Beschreibung des Problems und deine Kontaktdaten an. Wir antworten in der Regel innerhalb
          von 14 Werktagen.
        </p>
        <p>
          Wir sind ein privates Unternehmen – diese Erklärung ist freiwillig. Wir bieten einen alternativen Kontaktkanal (Telefon oder E-Mail),
          falls bestimmte Inhalte nicht zugänglich sein sollten.
        </p>
      </>
    ),
  },
  {
    title: "Unterstützende Maßnahmen und alternative Zugangswege",
    body: (
      <ul>
        <li>Auf Wunsch stellen wir Inhalte in einer einfacheren Form per E-Mail zur Verfügung.</li>
        <li>Grafische Materialien beschreiben wir in unserer Antwort in Textform.</li>
        <li>&nbsp;Bei Videos stellen wir auf Wunsch ein Transkript zur Verfügung.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału de). */
export const accessibilityPage: LegalPageContent = {
  title: "Erklärung zur Barrierefreiheit",
  subtitle: (
    <>
      Barrierefreiheit der Website
      <br />
      indoorplayconcept.com
    </>
  ),
  lead: "Wir möchten, dass jede Person – einschließlich Menschen mit Behinderungen – unsere Website komfortabel nutzen kann. Im Folgenden beschreiben wir den Stand der Konformität und wie Probleme gemeldet werden können.",
  image: "/images/play-magazine/marketing-sali-zabaw.avif",
  sections: accessibilitySections,
};
