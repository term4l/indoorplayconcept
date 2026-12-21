import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść przeniesiona 1:1 z oryginalnej strony nl: https://indoorplayconcept.com/nl/toegankelijkheidsverklaring/

export const accessibilitySections: LegalSection[] = [
  {
    title: "Inleiding",
    body: (
      <>
        <p>Deze verklaring geldt voor de website indoorplayconcept.com, beheerd door Indoor Play Concept (IPC Rafał Nowicki). Wij streven naar digitale toegankelijkheid conform de WCAG 2.1-richtlijnen op niveau AA.</p>
        <p>Publicatiedatum van de verklaring: 1 augustus 2024</p>
        <p>Datum van de laatste update: 4 oktober 2025</p>
      </>
    ),
  },
  {
    title: "Nalevingsstatus",
    body: (
      <p>De website voldoet gedeeltelijk aan de WCAG 2.1-richtlijnen op niveau AA. Hieronder noemen we bekende beperkingen die we op korte termijn willen verbeteren.</p>
    ),
  },
  {
    title: "Bekende toegankelijkheidsbeperkingen",
    body: (
      <>
        <ul>
          <li>Voor/na-schuifregelaar: geen volledige ondersteuning via het toetsenbord en ontbrekende ARIA-attributen voor de rol van schuifregelaar.</li>
          <li>Modale vensters: geen focus trap en onvolledige ARIA-beschrijvingen.</li>
          <li>Link „Naar inhoud overslaan”: momenteel ontbreekt een sneltoets om herhaalde navigatie over te slaan.</li>
          <li>Zichtbare focus: bij sommige elementen kan deze minder goed zichtbaar zijn.</li>
          <li>Animaties: een deel van de animaties houdt geen rekening met de instelling „Verminderde beweging”.</li>
          <li>Contrast van kleine tekst: sommige kleine teksten hebben onvoldoende contrast.</li>
        </ul>
        <p>Deze beperkingen hebben geen invloed op de toegang tot kerninhoud. We werken eraan om ze stapsgewijs te verbeteren.</p>
      </>
    ),
  },
  {
    title: "Reikwijdte van de website en technische informatie",
    body: (
      <ul>
        <li>De website is responsive en geoptimaliseerd voor mobiele apparaten.</li>
        <li>De inhoud is semantisch gestructureerd (koppen, aria-labels).</li>
        <li>Afbeeldingen hebben waar mogelijk alternatieve teksten.</li>
        <li>Formulieren hebben duidelijke veldlabels.</li>
        <li>Ondersteunde browsers: Chrome, Edge, Firefox, Safari.</li>
      </ul>
    ),
  },
  {
    title: "Methodologie voor de beoordeling van naleving",
    body: (
      <p>De eerste beoordeling is intern uitgevoerd: controle van de HTML-semantiek, toetsenbordnavigatie, ARIA-markeringen, contrast en het gedrag van modale vensters. Naarmate de website zich ontwikkelt, plannen we periodieke controles en gebruikerstests.</p>
    ),
  },
  {
    title: "Problemen melden en contact",
    body: (
      <>
        <p>Als je problemen ondervindt bij het gebruik van de website, neem dan contact met ons op:</p>
        <ul>
          <li>E-mail:&nbsp;<a href="mailto:hello@indoorplayconcept.com">hello@indoorplayconcept.com</a></li>
          <li>Telefoon: <a href="tel:+48663960969">+48 663 960 969</a></li>
        </ul>
        <p>Vermeld de URL van de subpagina, een beschrijving van het probleem en je contactgegevens. We reageren doorgaans binnen 14 werkdagen.</p>
        <p>Wij zijn een particuliere organisatie – deze verklaring is vrijwillig. We bieden een alternatief contactkanaal (telefoon of e-mail) als bepaalde inhoud niet toegankelijk blijkt te zijn.</p>
      </>
    ),
  },
  {
    title: "Voorzieningen en alternatieve manieren van toegang",
    body: (
      <ul>
        <li>Op verzoek kunnen we de inhoud in een eenvoudiger e-mailvorm aanleveren.</li>
        <li>We beschrijven grafisch materiaal tekstueel in ons antwoordbericht.</li>
        <li>Voor video’s stellen we op verzoek een transcript beschikbaar.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału nl). */
export const accessibilityPage: LegalPageContent = {
  title: "Toegankelijkheidsverklaring",
  subtitle: (
    <>
      Toegankelijkheid van de website<br />indoorplayconcept.com
    </>
  ),
  lead: "We willen dat iedereen – inclusief mensen met een beperking – onze website gemakkelijk kan gebruiken. Hieronder beschrijven we de mate van naleving en hoe je problemen kunt melden.",
  image: "/images/play-magazine/marketing-sali-zabaw.avif",
  sections: accessibilitySections,
};
