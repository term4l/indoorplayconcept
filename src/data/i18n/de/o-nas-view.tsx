/**
 * Texte der Seite „Über uns“ (/de/uber-uns/) – 1:1 von indoorplayconcept.com/de/uber-uns/. Struktur und Exportname wie in
 * src/data/content/o-nas-view.tsx (PL).
 */
import type { ReactNode } from "react";
import type { IconBoxIcon } from "@/data/content/o-nas-view";

const boxes: { icon: IconBoxIcon; body: ReactNode }[] = [
  {
    icon: "puzzle",
    body: (
      <>
        <b>Indoor Play Concept </b>ist ein Familienunternehmen, das von Anfang an von einer einfachen Überzeugung getragen wird: Jeder
        Raum kann einzigartig sein, wenn man ihn mit Herz und Aufmerksamkeit gestaltet. Jedes Projekt behandeln wir individuell und hören
        auf die Vision des Investors, denn wir glauben, dass Gespräch und Verständnis der Bedürfnisse der Schlüssel zu einem guten
        Projekt sind. Wir versprechen niemals Unmögliches. Wir sprechen lieber ehrlich, auch wenn das einen schwierigeren Weg bedeutet.
        Für uns zählen Worttreue, Qualität und Termintreue: drei Werte, die wir niemals opfern.
      </>
    ),
  },
  {
    icon: "cog",
    body: (
      <>
        <b>Wir planen, produzieren und montieren Indoor Soft Play Bereiche.</b> Alles, was wir schaffen, entsteht bei uns in Polen, von
        der Idee bis zum fertigen Modul. Wir machen keine halben Sachen und greifen nicht zu Materialien unbekannter Herkunft. Wir
        glauben, dass Sicherheit und Solidität kein Extra sind, sondern die Grundlage. Wir haben an vielen unterschiedlichen Projekten
        gearbeitet, von kleinen Ecken bis zu großen Zonen, doch für uns hat jedes Projekt den gleichen Wert. Unabhängig von der
        Größenordnung steht jeder Kunde für uns auf derselben Ebene, denn Respekt in der Zusammenarbeit hängt nicht von der Projektgröße
        ab.
      </>
    ),
  },
  {
    icon: "users",
    body: (
      <>
        Im Laufe der Jahre haben wir gelernt, dass man in dieser Branche nicht stehen bleiben kann. Deshalb entwickeln wir uns ständig
        weiter: Wir lernen, testen neue Lösungen, optimieren Prozesse und suchen nach noch besseren Wegen, Sicherheit, Ästhetik und
        Funktionalität zu verbinden. Unser Motto ist es, stets einen guten Eindruck zu hinterlassen. Einen, der keine Erklärungen
        braucht, sondern Ruhe und Zufriedenheit über eine gut gemachte Arbeit hinterlässt. Wir betrachten ein Projekt erst dann als
        abgeschlossen, wenn der Kunde die vollständige Dokumentation, Zertifizierung und die Gewissheit hat, dass er sich auf uns
        verlassen kann. Obwohl wir wissen, dass Zusammenarbeit in Wahrheit nie endet, denn gute Beziehungen führen immer zu weiteren
        gemeinsamen Geschichten.
      </>
    ),
  },
];

export const oNasView = {
  intro: {
    kicker: "Über uns",
    title: "Lernen Sie Indoor Play Concept kennen",
    lead: "Wir schaffen sichere, innovative und zuverlässige Spielbereiche. Erfahren Sie mehr über unsere Mission, Werte und unser Team.",
  },
  whoWeAre: {
    heading: "Wer sind wir?",
    boxes,
  },
  mission: { heading: "Unsere Mission" },
  why: { heading: "Warum IPC wählen?" },
  offer: { heading: "Was wir anbieten" },
  safety: { heading: "Sicherheit und Qualität" },
  team: {
    eyebrow: "TEAM",
    heading: "Menschen, die Indoor Play Concept ausmachen",
    imageTitle: "Indoor Play Concept Team (1)",
  },
  founder: {
    eyebrow: "GRÜNDER",
    heading: "Rafał Nowicki",
    imageTitle: "Rafał Nowicki",
  },
  cta: {
    heading: "Sprechen wir über Ihre Idee",
    text: "Wenn Sie über die Erstellung oder Modernisierung eines Spielbereichs nachdenken, melden Sie sich einfach. Wir sprechen gerne über die Möglichkeiten, empfehlen, womit man beginnen sollte, und überlegen gemeinsam, was in Ihrem Objekt am sinnvollsten ist. Unverbindlich, dafür mit vollem Engagement und konkretem Know how.",
    button: "Gespräch vereinbaren",
  },
};
