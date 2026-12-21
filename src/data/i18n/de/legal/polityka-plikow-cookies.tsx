import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna – przeniesiona 1:1 z oryginalnej strony (de): /de/cookie-richtlinie/.

export const cookiesSections: LegalSection[] = [
  {
    title: "1. Was sind Cookies",
    body: (
      <>
        <p>Datum der letzten Aktualisierung: 31.12.2025</p>
        <p>
          Cookies (Cookie-Dateien) sind kleine Textdateien, die beim Besuch einer Website auf dem Endgerät des Nutzers (Computer, Telefon,
          Tablet) gespeichert werden. Cookies können den Betrieb der Website unterstützen, deren Sicherheit und Benutzerfreundlichkeit
          verbessern und die Analyse des Datenverkehrs ermöglichen.
        </p>
      </>
    ),
  },
  {
    title: "2. Wer setzt Cookies ein",
    body: (
      <>
        <p>Cookies können gesetzt werden durch:</p>
        <ul>
          <li>Indoor Play Concept (eigene Cookies),</li>
          <li>Dritte, sofern die Website deren Tools nutzt (Cookies von Drittanbietern).</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Wofür verwenden wir Cookies",
    body: (
      <>
        <p>Auf der Website können Cookies für folgende Zwecke verwendet werden:</p>
        <ol>
          <li>
            <p>Notwendige Cookies: gewährleisten den ordnungsgemäßen Betrieb der Website und ihrer Grundfunktionen.</p>
          </li>
          <li>
            <p>Funktionale Cookies: speichern Einstellungen und Auswahlentscheidungen des Nutzers (zum Beispiel Präferenzen).</p>
          </li>
          <li>
            <p>Analyse-Cookies: helfen zu verstehen, wie Nutzer die Website verwenden (Statistiken, Leistungsverbesserung).</p>
          </li>
          <li>
            <p>
              Marketing-Cookies: können dazu dienen, passende Inhalte anzuzeigen oder Werbemaßnahmen durchzuführen, sofern solche Tools
              eingesetzt werden.
            </p>
          </li>
        </ol>
        <p>Der Umfang der tatsächlich verwendeten Kategorien hängt von der Konfiguration der Website und den erteilten Einwilligungen ab.</p>
      </>
    ),
  },
  {
    title: "4. Rechtsgrundlage für Cookies und Einwilligungen",
    body: (
      <>
        <ul>
          <li>
            <p>Notwendige Cookies können ohne Einwilligung eingesetzt werden, da sie für den Betrieb der Website erforderlich sind.</p>
          </li>
          <li>
            Analyse-, funktionale und Marketing-Cookies setzen wir, sofern gesetzlich erforderlich, auf Grundlage der Einwilligung des
            Nutzers ein, die über das Cookie-Banner oder die Datenschutzeinstellungen erteilt wird.
          </li>
        </ul>
        <p>
          Sie können Ihre Einwilligung jederzeit widerrufen oder die Cookie-Einstellungen auf der Website (sofern ein Einstellungsbereich
          verfügbar ist) oder in den Browser-Einstellungen ändern.
        </p>
      </>
    ),
  },
  {
    title: "5. Cookies von Drittanbietern",
    body: (
      <p>
        Wenn wir auf der Website externe Tools (zum Beispiel Analyse- oder Marketing-Tools) verwenden, können deren Anbieter eigene Cookies
        einsetzen und Daten nach ihren eigenen Regeln verarbeiten, einschließlich gemäß ihren Datenschutzrichtlinien. Dies betrifft
        insbesondere Tools für Statistiken, Traffic-Messung oder Werbekampagnen, sofern sie auf der Website implementiert sind (Google Search
        Console, GA4, Microsoft Clarity).
      </p>
    ),
  },
  {
    title: "6. Wie verwaltet man Cookies im Browser",
    body: (
      <>
        <p>
          Sie können Cookies in den Browser-Einstellungen selbst verwalten, einschließlich sie zu blockieren oder zu löschen. Bitte beachten
          Sie, dass das Deaktivieren bestimmter Cookies die Funktionalität der Website beeinträchtigen kann.
        </p>
        <p>Anleitungen finden Sie in den Einstellungen der Browser, zum Beispiel:</p>
        <ul>
          <li>Google Chrome</li>
          <li>Microsoft Edge</li>
          <li>Mozilla Firefox</li>
          <li>Safari</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Server-Logs",
    body: (
      <p>
        Bei der Nutzung der Website können unsere Systeme automatisch Protokolle (zum Beispiel IP-Adresse, Zeitpunkt der Anfrage,
        Browserinformationen) zu technischen, administrativen und Sicherheitszwecken speichern. Diese Daten werden hauptsächlich genutzt, um
        den ordnungsgemäßen Betrieb der Website sicherzustellen und vor Missbrauch zu schützen.
      </p>
    ),
  },
  {
    title: "8. Änderungen der Cookie-Richtlinie",
    body: (
      <p>
        Die Cookie-Richtlinie kann bei technologischen oder rechtlichen Änderungen aktualisiert werden. Die aktuelle Version wird auf der
        Website veröffentlicht.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału de). */
export const cookiesPage: LegalPageContent = {
  title: "Cookie-Richtlinie",
  subtitle: "Schutz und Verarbeitung von Cookies",
  lead: "Erfahren Sie, wie wir den Schutz Ihrer personenbezogenen Daten gewährleisten.",
  image: "/images/strony-prawne/hero.avif",
  sections: cookiesSections,
};
