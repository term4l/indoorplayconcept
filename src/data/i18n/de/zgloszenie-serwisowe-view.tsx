/**
 * Texte der Seite „Serviceanfrage“ (/de/serviceanfrage/) – 1:1 von indoorplayconcept.com/de/serviceanfrage/.
 * Struktur und Exportname wie in src/data/content/zgloszenie-serwisowe-view.tsx (PL). Texte ohne Gegenstück im Original
 * sind einfache Übersetzungen (siehe uwagi/braki/de-widoki.md, Abschnitt PROPOZYCJE).
 * Anrede: „du“ des Originals → einheitlich „Sie“ (Entscheidung 21.12.2026, uwagi/braki/de-poprawki-2026-12-21.md).
 */
import type { ServiceFormLabels } from "@/data/content/zgloszenie-serwisowe-view";

export const zgloszenieSerwisoweView = {
  hero: {
    image: "/images/zgloszenie-serwisowe/hero.webp",
    kicker: "Serviceanfrage",
    title: "Soft Play Service melden",
    lead: "Senden Sie uns Informationen und Fotos. Auf Basis der Unterlagen erstellen wir eine erste Diagnose, einen Kostenvoranschlag und den nächstmöglichen Termin.",
  },
  accordion: {
    title: "Warum Indoor Play Concept für den Service von Indoor Spielplätzen?",
    body: (
      <>
        <p>
          Wir sind ein Team von Spezialisten für den Service von Indoor Spielplätzen (Soft Play). Wir verbinden Fertigungspraxis mit
          Montageerfahrung, daher diagnostizieren wir Störungen schnell, reparieren dauerhaft und dokumentieren alles gemäß den Normen EN
          1176 / EN 1177. Unser Ziel ist einfach: Sicherheit, Betriebskontinuität und minimale Ausfallzeiten Ihrer Anlage.
        </p>
        <h3>Was wir reparieren und warten</h3>
        <ul>
          <li>
            <strong>Austausch von Netzen, Bezügen, Schaumstoffen und Seilen</strong> – Farbabgleich und Materialgewicht, Maßanfertigung und
            Zuschnitt.
          </li>
          <li>
            <strong>Instandsetzung der Konstruktion</strong> – Verbindungen, Anker, Profile, Schalldämmung und Ergänzung von
            Schutzelementen.
          </li>
          <li>
            <strong>Service der Attraktionen</strong> – Rutschen, Hindernisse, Brücken, Parcours und Kleinkindbereiche.
          </li>
          <li>
            <strong>Regelmäßige Inspektionen und Sicherheitsaudit</strong> mit Bericht und Maßnahmenliste.
          </li>
          <li>
            <strong>Ersatzteile</strong> – schnelle Lieferung, auch für ältere Anlagen (Cross Brand Service).
          </li>
        </ul>
        <h3>So arbeiten wir</h3>
        <p>
          Wir bieten Soft Play Service in der Garantie und nach der Garantie, Eilmodi sowie Einsätze außerhalb der Öffnungszeiten. Für B2B
          Kunden erstellen wir ein SLA mit garantierter Reaktionszeit, und nach dem Besuch erhalten Sie einen Servicebericht mit
          Fotodokumentation sowie einer Bewertung möglicher Ersatzteile. Vor der Anfahrt bitten wir um Fotos oder Video – das beschleunigt
          die Diagnose und senkt die Kosten.
        </p>
        <h3>Warum es sich lohnt</h3>
        <p>
          Regelmäßige Wartung reduziert das Ausfallrisiko, verbessert das Gästeerlebnis und schützt die Einnahmen in Spitzenzeiten. Als
          Hersteller und Ausführer wissen wir, wie man Soft Play Service plant, um Farbkonstanz, Ästhetik und Sicherheit zu erhalten – ohne
          unnötige Stillstandszeiten.
        </p>
        <h3>Für wen</h3>
        <p>
          Wir unterstützen Spielhallen, Einkaufszentren, Hotels, Freizeitparks und Filialbetreiber. Unabhängig vom Umfang – vom schnellen
          Austausch eines Bezugs bis zur umfassenden EN 1176/1177 Prüfung – liefern wir eine Lösung, die die Funktionalität und Sicherheit
          wirklich wiederherstellt.
        </p>
      </>
    ),
  },
  buttons: {
    whatsappHref: "https://wa.me/48663960969",
    whatsapp: "Fragen Sie per WhatsApp",
    toForm: "Zum Formular",
  },
  formSection: {
    heading: "Service-Anfrageformular",
    intro: "Füllen Sie die Felder unten aus…",
  },
  contact: {
    heading: "Haben Sie Fragen oder möchten Sie lieber sprechen?",
    contact: "Kontakt",
    projects: "Sehen Sie sich unsere 3D Projekte an",
  },
  links: {
    whatsapp: "https://wa.me/48663960969",
    mail: "mailto:biuro@indoorplayconcept.com?subject=Unterlagen%20zur%20Serviceanfrage",
    phone: "tel:+48663960969",
  },
  form: {
    submit: "Anfrage senden",
    success: "Anfrage gesendet. Danke! Wir melden uns so schnell wie möglich.",
    contact: {
      heading: "Kontaktdaten",
      name: { label: "Vor- und Nachname*", placeholder: "Max Mustermann" },
      phone: { label: "Telefon*", placeholder: "+48 ..." },
      email: { label: "E‑Mail*", placeholder: "ihre@mail.de" },
    },
    venue: {
      heading: "Anlage & Standort",
      venue: { label: "Name der Anlage*", placeholder: "z. B. FunPark Zielona" },
      city: { label: "Stadt*", placeholder: "Stadt" },
      postalCode: { label: "PLZ", placeholder: "PLZ" },
      country: { label: "Land", placeholder: "z. B. Polen / Deutschland / USA" },
      address: { label: "Adresse (Straße, Nr.)", placeholder: "Straße, Nr." },
    },
    map: {
      heading: "Anfahrt & Parken — auf der Karte markieren",
      help: "Klicken Sie auf die Karte, um Markierungen hinzuzufügen:",
      hint: (
        <>
          Tipp: Nach dem Hinzufügen können Sie den Pin per <strong>Drag & Drop</strong> an die genaue Stelle ziehen.
        </>
      ),
      parking: "Service-Parkplatz",
      entrance: "Technischer Eingang",
      clearParking: "Parkplatz entfernen",
      clearEntrance: "Eingang entfernen",
      current: "Aktuell: {mode}",
      parkingStatus: "Parken: {value}",
      entranceStatus: "Eingang: {value}",
      aria: "Karte: Klicken, um eine Markierung hinzuzufügen",
      zoomIn: "Vergrößern",
      zoomOut: "Verkleinern",
    },
    issue: {
      heading: "Problembeschreibung",
      issue: { label: "Was ist passiert?*", placeholder: "Fehler kurz beschreiben…" },
      priority: {
        label: "Priorität*",
        options: [
          { value: "standard", label: "Standard (≤120h)" },
          { value: "high", label: "Hoch" },
          { value: "critical", label: "Kritisch (Sicherheit)" },
        ],
      },
      date: "Wunschtermin (Datum)",
      time: "Uhrzeit",
    },
    files: {
      heading: "Fotos / Video (max. 12 Dateien)",
      add: "Dateien hinzufügen",
      whatsapp: "Per WhatsApp senden",
      mail: "Per E‑Mail nachsenden",
      remove: "entfernen",
      skipped: "{skipped} Datei(en) übersprungen: insgesamt max. 4 MB und {max} Dateien. Größere Materialien senden Sie bitte per E-Mail oder WhatsApp.",
      note: "Am besten hinzufügen: Foto aus der Entfernung (Kontext), Nahaufnahme des Problems und ein kurzes Video (falls zutreffend). Insgesamt bis zu 4 MB.",
    },
    consent: "Ich stimme der Kontaktaufnahme zur Bearbeitung der Serviceanfrage sowie der Datenverarbeitung gemäß Datenschutzerklärung zu.",
    call: "Anrufen",
    aside: {
      heading: "Was beschleunigt die Bearbeitung?",
      checklist: [
        "Fotos/Videos mit Beschreibung der Fehlerstelle",
        "Modulnamen, Ebene, nächste Orientierungspunkte",
        "Hinweis zur letzten Inspektion oder früheren Reparaturen",
        "Bevorzugte Zeitfenster (Nacht, früher Morgen, nach Schließung)",
        "Info zum technischen Zugang (Zufahrt, Aufzug usw.)",
      ],
      note: (
        <>
          Meldung über <strong>WhatsApp</strong> ist kostenlos und meist am schnellsten…
        </>
      ),
    },
  } satisfies ServiceFormLabels,
};
