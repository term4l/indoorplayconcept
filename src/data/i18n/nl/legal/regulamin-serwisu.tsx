import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść przeniesiona 1:1 z oryginalnej strony nl: https://indoorplayconcept.com/nl/gebruiksvoorwaarden-van-de-website/

export const termsSections: LegalSection[] = [
  {
    title: "Inleiding",
    body: (
      <>
        <p>Datum van laatste update: 4 oktober 2025</p>
        <p>Deze voorwaarden (“Voorwaarden”) bepalen de regels voor het gebruik van de website <a href="http://www.indoorplayconcept.com">www.indoorplayconcept.com</a>.</p>
      </>
    ),
  },
  {
    title: "1. Algemene bepalingen",
    body: (
      <ul>
        <li>De eigenaar van de website is Indoor Play Concept, Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Polen.</li>
        <li>Door de website te gebruiken, accepteert u deze Voorwaarden.</li>
        <li>Contact: <a href="mailto:hello@indoorplayconcept.com">hello@indoorplayconcept.com</a></li>
      </ul>
    ),
  },
  {
    title: "2. Omvang van diensten en functionaliteiten",
    body: (
      <ul>
        <li>De website is informatief en presentatiegericht en heeft betrekking op het ontwerp, de productie en de montage van indoor speeltuinen.</li>
        <li>Wij stellen formulieren beschikbaar: contact, werving (Carrière) en leveranciers (Leveranciers) voor het indienen van vragen en aanbiedingen.</li>
        <li>De website biedt geen online verkoop of elektronische betalingen aan.</li>
      </ul>
    ),
  },
  {
    title: "3. Regels voor het gebruik van de website",
    body: (
      <ul>
        <li>Gebruik de website in overeenstemming met de wet, de goede zeden en deze Voorwaarden.</li>
        <li>Het is verboden om onrechtmatige, beledigende, reclameachtige (spam) of rechten van derden schendende inhoud te publiceren.</li>
        <li>Handelingen die de werking van de website kunnen verstoren (bijvoorbeeld aanvalspogingen of automatiseringsscripts) zijn verboden.</li>
        <li>Het gebruik van contactgegevens voor marketingdoeleinden vereist voorafgaande toestemming van de eigenaar van de website.</li>
      </ul>
    ),
  },
  {
    title: "4. Aansprakelijkheid",
    body: (
      <ul>
        <li>Wij doen ons best om de informatie op de website actueel en betrouwbaar te houden, maar vergissingen of wijzigingen na publicatie kunnen voorkomen.</li>
        <li>De website kan links naar externe websites bevatten. Wij zijn niet verantwoordelijk voor de inhoud en het privacybeleid van derden.</li>
        <li>De inhoud op de website is uitsluitend informatief en vormt geen aanbod in de zin van het Burgerlijk Wetboek.</li>
      </ul>
    ),
  },
  {
    title: "5. Auteursrechten",
    body: (
      <ul>
        <li>De materialen op de website (teksten, grafieken, foto’s, ontwerpen, video’s) zijn auteursrechtelijk beschermd. Rechthebbende: Indoor Play Concept, IPC Rafał Nowicki, of licentiegevers.</li>
        <li>Het kopiëren en verspreiden van inhoud zonder schriftelijke toestemming is verboden, tenzij uitdrukkelijk anders is aangegeven.</li>
      </ul>
    ),
  },
  {
    title: "6. Persoonsgegevens en contact",
    body: (
      <>
        <p>De regels voor de verwerking van persoonsgegevens en cookies staan beschreven in het Privacybeleid en het Cookiebeleid.</p>
        <p>Voor zaken met betrekking tot de website kunt u contact opnemen via: <a href="mailto:hello@indoorplayconcept.com">hello@indoorplayconcept.com</a>.</p>
      </>
    ),
  },
  {
    title: "7. Wijzigingen van de Voorwaarden en toepasselijk recht",
    body: (
      <ul>
        <li>Indoor Play Concept behoudt zich het recht voor om de Voorwaarden te wijzigen; de nieuwe versie geldt vanaf het moment van publicatie op de website.</li>
        <li>Op aangelegenheden die hierin niet zijn geregeld, is Pools recht van toepassing.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału nl). */
export const termsPage: LegalPageContent = {
  title: "Gebruiksvoorwaarden van de website",
  subtitle: "Regels voor het gebruik van de website",
  lead: "Duidelijke regels, verantwoordelijkheid en rechten van gebruikers.",
  image: "/images/strony-prawne/hero.avif",
  sections: termsSections,
};
