import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść przeniesiona 1:1 z oryginalnej strony nl: https://indoorplayconcept.com/nl/cookiebeleid/

export const cookiesSections: LegalSection[] = [
  {
    title: "1. Wat zijn cookies",
    body: (
      <>
        <p>Datum laatste update: 31-12-2025</p>
        <p>Cookies zijn kleine tekstbestanden die op het apparaat van de gebruiker (computer, telefoon, tablet) worden opgeslagen tijdens het gebruik van een website. Cookies kunnen de werking van de website ondersteunen, de veiligheid en het gebruiksgemak verbeteren en analyse van het verkeer mogelijk maken.</p>
      </>
    ),
  },
  {
    title: "2. Wie plaatst cookies",
    body: (
      <>
        <p>Cookies kunnen worden geplaatst door:</p>
        <ul>
          <li>Indoor Play Concept (eigen cookies),</li>
          <li>derden, als de website gebruikmaakt van hun tools (cookies van derden).</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Waarvoor gebruiken wij cookies",
    body: (
      <>
        <p>Op de website kunnen cookies voor de volgende doeleinden worden gebruikt:</p>
        <ol>
          <li><p>Noodzakelijke cookies: zorgen voor de juiste werking van de website en de basisfuncties.</p></li>
          <li><p>Functionele cookies: onthouden instellingen en keuzes van de gebruiker (bijvoorbeeld voorkeuren).</p></li>
          <li><p>Analytische cookies: helpen te begrijpen hoe gebruikers de website gebruiken (statistieken, verbetering van de werking).</p></li>
          <li><p>Marketingcookies: kunnen worden gebruikt om gepersonaliseerde inhoud te tonen of advertentieactiviteiten uit te voeren, als dergelijke tools worden gebruikt.</p></li>
        </ol>
        <p>Welke categorieën daadwerkelijk worden gebruikt, hangt af van de configuratie van de website en de gegeven toestemmingen.</p>
      </>
    ),
  },
  {
    title: "4. Grondslag voor het gebruik van cookies en toestemming",
    body: (
      <>
        <ul>
          <li><p>Noodzakelijke cookies kunnen zonder toestemming worden gebruikt, omdat ze noodzakelijk zijn voor de werking van de website.</p></li>
          <li>Voor analytische, functionele en marketingcookies gebruiken wij, als de wet dat vereist, cookies op basis van de toestemming van de gebruiker, gegeven via de cookiebanner of de privacy-instellingen.</li>
        </ul>
        <p>Je kunt je toestemming op elk moment intrekken of de cookie-instellingen wijzigen op de website (als er een instellingenpaneel beschikbaar is) of in de instellingen van je browser.</p>
      </>
    ),
  },
  {
    title: "5. Cookies van derden",
    body: (
      <p>Als wij op de website externe tools gebruiken (bijvoorbeeld analytische of marketingtools), kunnen de aanbieders daarvan eigen cookies plaatsen en gegevens verwerken volgens hun eigen regels, onder meer in overeenstemming met hun privacybeleid. Dit geldt in het bijzonder voor tools voor statistieken, verkeersmeting of advertentiecampagnes, als deze op de website zijn geïmplementeerd (Google Search Console, GA4, Microsoft Clarity).</p>
    ),
  },
  {
    title: "6. Cookies beheren in je browser",
    body: (
      <>
        <p>Je kunt cookies zelf beheren via de instellingen van je browser, waaronder het blokkeren of verwijderen ervan. Houd er rekening mee dat het uitschakelen van bepaalde cookies invloed kan hebben op de werking van de website.</p>
        <p>Instructies vind je in de instellingen van browsers, zoals:</p>
        <ul>
          <li>Google Chrome</li>
          <li>Mozilla Firefox</li>
          <li>Microsoft Edge</li>
          <li>Safari</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Serverlogs",
    body: (
      <p>Tijdens het gebruik van de website kunnen onze systemen automatisch logs vastleggen (bijvoorbeeld IP-adres, tijdstip van het verzoek, browserinformatie) voor technische, administratieve en beveiligingsdoeleinden. Deze gegevens worden vooral gebruikt om de juiste werking van de website te waarborgen en misbruik te voorkomen.</p>
    ),
  },
  {
    title: "8. Wijzigingen in het cookiebeleid",
    body: (
      <p>Het cookiebeleid kan worden bijgewerkt bij technologische of wettelijke wijzigingen. De actuele versie wordt op de website gepubliceerd.</p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału nl). */
export const cookiesPage: LegalPageContent = {
  title: "Cookiebeleid",
  subtitle: "Bescherming en verwerking van cookies",
  lead: "Lees hoe wij de bescherming van je persoonsgegevens waarborgen.",
  image: "/images/strony-prawne/hero.avif",
  sections: cookiesSections,
};
