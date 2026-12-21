/**
 * Treść strony Samenwerking / dostawcy (nl) – oryginał: https://indoorplayconcept.com/nl/samenwerking/
 * Struktura 1:1 z src/data/content/dostawcy-view.tsx.
 */
import type { DostawcyCard, DostawcyTextField } from "@/data/content/dostawcy-view";

export const dostawcyView = {
  intro: {
    kicker: "Samenwerking",
    title: "Word onze leverancier",
    lead: "We zoeken productiepartners die kwaliteit, veiligheid en tijdige levering net zo serieus nemen als wij.",
    image: "/images/dostawcy/hero.webp",
  },
  why: {
    heading: "Waarom met ons samenwerken",
    items: [
      {
        title: "Constante vraag",
        text: "We realiseren projecten voor investeerders in Polen en in de EU. We zoeken betrouwbare leveranciers van onderdelen voor indoor speeltuinen.",
      },
      {
        title: "Duidelijke standaarden",
        text: "We werken op basis van normen en checklists (onder andere EN 1176), waardoor de samenwerking voorspelbaar is.",
      },
      {
        title: "Partnerschapsgerichte aanpak",
        text: "We zoeken oplossingen in de hele sector. Als jouw product echte waarde toevoegt voor de investeerder, implementeren we het graag.",
      },
    ] satisfies DostawcyCard[],
  },
  steps: {
    heading: "Hoe de samenwerking verloopt",
    items: [
      {
        title: "1) Aanmelding",
        text: "Stuur informatie over je bedrijf, productiecapaciteiten en certificeringen. Voeg foto's of een portfolio toe.",
      },
      {
        title: "2) Verificatie",
        text: "We controleren de naleving van de eisen (materialen, toleranties, ontwerp, normen, lead time, MOQ).",
      },
      {
        title: "3) Pilotfase",
        text: "We starten met een kleine serie of samples. Als kwaliteit en levertijden in orde zijn, voegen we je toe aan onze lijst van vaste leveranciers.",
      },
    ] satisfies DostawcyCard[],
  },
  invite: {
    heading: "Uitnodiging voor producenten en leveranciers",
    title: "Produceer je oplossingen die waarde kunnen toevoegen?",
    text: "Als je van mening bent dat jouw producten of componenten voldoen aan hoge kwaliteits- en veiligheidsnormen en daarnaast helpen om de duurzaamheid, ergonomie of esthetiek van onze realisaties te verbeteren, presenteer ons dan je aanbod. We zijn onder andere geïnteresseerd in:",
    interests: [
      "constructieonderdelen en bevestigingen,",
      "schuimen, stoffen, netten,",
      "onderdelen van kunststof, rubber, multiplex, staal en aluminium,",
      "verlichting, interactieve modules, sensorische modules,",
      "coatings, afwerkingen, montageaccessoires.",
      "attracties die we als waardevol voor onze projecten kunnen beschouwen.",
    ],
  },
  form: {
    heading: "Leveranciersaanmelding",
    submit: "Stuur aanvraag",
    success: "Bedankt! Je aanmelding is verzonden – we nemen contact met je op na verificatie.",
    textFields: [
      { name: "name", label: "Bedrijfsnaam", autoComplete: "organization" },
      { name: "email", label: "E-mailadres", type: "email", autoComplete: "email" },
      { name: "phone", label: "Telefoon", type: "tel", autoComplete: "tel" },
      { name: "www", label: "Website / online catalogus", autoComplete: "url" },
      { name: "region", label: "Leveringsregio (PL/EU/overig)" },
      { name: "categories", label: "Productcategorieën (bijv. schuim, metaal, netten)" },
      { name: "moq", label: "MOQ/prijsmodel (bijv. stuks/lopende meter/m2)" },
      { name: "certificates", label: "Certificaten/normen (bijv. EN 1176, ISO 9001)" },
      { name: "portfolio", label: "Link naar portfolio/foto's (Drive/WeTransfer)", full: true },
    ] satisfies DostawcyTextField[],
    capabilities: {
      label: "Productiemogelijkheden (materialen, toleranties, afmetingen, capaciteit, lead time)",
      placeholder: "Productiemogelijkheden (materialen, toleranties, afmetingen, capaciteit, lead time)",
    },
    message: {
      label: "Beschrijf kort de voorgestelde samenwerking: wat je meebrengt, wat je voordelen zijn, voorbeeldrealisaties.",
      placeholder: "Beschrijf kort de voorgestelde samenwerking: wat je meebrengt, wat je voordelen zijn, voorbeeldrealisaties.",
    },
    consent: "Ik ga akkoord dat er contact met mij wordt opgenomen over de aanvraag. We gebruiken de gegevens uitsluitend om te reageren.",
    note: <>Of schrijf rechtstreeks naar: hello@indoorplayconcept.com</>,
  },
  faq: {
    heading: "Veelgestelde vragen",
    items: [
      {
        title: "Waar zijn we naar op zoek?",
        text: "Kwaliteit, herhaalbaarheid en tijdige levering. We geven de voorkeur aan leveranciers die verbeteringen kunnen voorstellen en aan de volledige levenscyclus van het product denken.",
      },
      {
        title: "Hoe beoordelen we?",
        text: "Samples, referenties, naleving van normen, flexibiliteit van series, transparante prijsstelling en lead time. We starten met een pilotfase.",
      },
      {
        title: "Wat nu?",
        text: "Na verificatie voegen we je toe aan onze lijst van vaste leveranciers en nodigen we je uit voor offerteaanvragen bij volgende projecten.",
      },
    ] satisfies DostawcyCard[],
  },
};
