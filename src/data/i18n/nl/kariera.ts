// Treści strony /nl/carriere-2/ – 1:1 z oryginału nl.
import { pages } from "./pages";

export type CareerTile = { title: string; text: string };

export type JobOffer = {
  title: string;
  type: string;
  columns: { title: string; items: string[] }[];
  note: string;
};

export const careerHero = {
  kicker: "Carrière",
  title: "Kom werken bij Indoor Play Concept",
  lead: "Wij ontwerpen en bouwen indoor speeltuinen. We zoeken mensen die esthetiek willen combineren met veiligheid en echte invloed op het eindproduct.",
  image: "/images/kariera/hero.webp",
};

export const whyUs: CareerTile[] = [
  {
    title: "Echte impact",
    text: "Elke afdeling - van ontwerp, via klantenservice, tot montage - draagt bij aan het eindresultaat bij de investeerder.",
  },
  {
    title: "Teamwork",
    text: "We zetten in op samenwerking en een snelle informatieflow - we nemen beslissingen samen en elke stem telt.",
  },
  {
    title: "Groei en stabiliteit",
    text: "We bieden trainingen, duidelijke standaarden en stabiele samenwerkingsvoorwaarden, zodat je je kunt ontwikkelen binnen je specialisatie.",
  },
];

export const recruitmentSteps: CareerTile[] = [
  { title: "1) Sollicitatie", text: "Stuur je cv of portfolio en een paar zinnen over jezelf." },
  { title: "2) Kort gesprek", text: "30 minuten online over je ervaring en manier van werken." },
  { title: "3) Mini-opdracht", text: "Een kleine technisch-creatieve case." },
];

const CLOSING_NOTE = "Als je wilt werken in een team dat creatieve en veilige ruimtes voor kinderen bouwt - stuur je sollicitatie.";

const customerServiceRequirements = (language: string) => [
  `Vloeiende beheersing van het ${language} (spreken en schrijven).`,
  "Communicatief Engels is een plus.",
  "In staat om duidelijk en professioneel te communiceren.",
  "Goede organisatie en nauwkeurigheid.",
  "Ervaring in klantenservice is een extra troef.",
];

const customerServiceOffer = [
  "Stabiele tewerkstelling en groei in de B2B-sector.",
  "Onboarding en ondersteuning van het team.",
  "Mogelijkheid tot hybride werken.",
  "Aantrekkelijke samenwerkingsvoorwaarden en projectbonussen.",
  "Dagelijks contact met internationale klanten.",
];

export const jobOffers: JobOffer[] = [
  {
    title: "3D designer (speeltuinen)",
    type: "Fulltime",
    columns: [
      {
        title: "Takenpakket",
        items: [
          "3D-modelleren van concepten en indelingen van speelzones.",
          "Opstellen van technische tekeningen en overzichten.",
          "Selectie van materialen en kleuren volgens de bedrijfsbibliotheek.",
          "Samenwerken met productie en montage bij de implementatie.",
          "Oplossingen toetsen op veiligheid.",
        ],
      },
      {
        title: "Vereisten",
        items: [
          "Ervaring met 3D-modelleren.",
          "Vaardigheid in het lezen en opstellen van 2D-documentatie.",
          "Gevoel voor esthetiek en ruimte.",
          "Engels, Frans, Nederlands of Duits op communicatief niveau (één van deze talen is voldoende).",
          "Pre: kennis van branchenormen (bijv. EN 1176), werken met kleuren zonder fototexturen.",
          "Nauwkeurigheid, punctualiteit, samenwerken in teamverband.",
        ],
      },
      {
        title: "Wij bieden",
        items: [
          "Een stabiele samenwerking en echte invloed op het product.",
          "Apparatuur en software om mee te werken.",
          "Ondersteuning van een ervaren team en snelle feedback.",
          "Budget voor ontwikkeling en trainingen.",
          "Flexibele uren in een hybride model.",
        ],
      },
    ],
    note: "Solliciteer als je een portfolio hebt dat ruimtelijke indelingen toont (niet alleen producten) - een link naar Behance, Drive of GitLab is welkom.",
  },
  {
    title: "Klantenservicemedewerker (Nederlands)",
    type: "Fulltime",
    columns: [
      {
        title: "Takenpakket",
        items: [
          "E-mail en telefonisch contact met klanten uit België en Nederland.",
          "Ondersteuning van investeerders tijdens aanvragen, briefs en offertes.",
          "Coördinatie van eenvoudige administratieve taken en documentatie.",
          "Nauw samenwerken met de ontwerpafdeling en montage.",
          "Opbouwen van positieve, langdurige klantrelaties.",
        ],
      },
      { title: "Vereisten", items: customerServiceRequirements("Nederlands") },
      { title: "Wij bieden", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Klantenservicemedewerker (Duits)",
    type: "Fulltime",
    columns: [
      {
        title: "Takenpakket",
        items: [
          "E-mail en telefonisch contact met klanten uit Duitsland en Oostenrijk.",
          "Ondersteuning van investeerders tijdens aanvragen en het voorbereiden van offertes.",
          "Coördinatie van eenvoudige administratieve taken en documentatie.",
          "Nauw samenwerken met de ontwerpafdeling en logistiek.",
          "Opbouwen van positieve, langdurige klantrelaties.",
        ],
      },
      { title: "Vereisten", items: customerServiceRequirements("Duits") },
      { title: "Wij bieden", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Klantenservicemedewerker (Frans)",
    type: "Fulltime",
    columns: [
      {
        title: "Takenpakket",
        items: [
          "E-mail en telefonisch contact met klanten uit Frankrijk en België.",
          "Ondersteuning van investeerders bij het voorbereiden van aanvragen en offertes.",
          "Coördinatie van lopende administratieve zaken.",
          "Nauw samenwerken met de ontwerpafdeling en montage.",
          "Relaties opbouwen en het beheer van Franstalige klanten.",
        ],
      },
      {
        title: "Vereisten",
        items: [
          "Vloeiende beheersing van het Frans (spreken en schrijven).",
          "Communicatief Engels of Pools is een plus.",
          "Professionele houding en vlot in contact leggen.",
          "Goede organisatie en zelfstandigheid.",
          "Ervaring in klantenservice is een extra troef.",
        ],
      },
      {
        title: "Wij bieden",
        items: [
          "Stabiele tewerkstelling in een groeiend bedrijf.",
          "Onboarding en voortdurende ondersteuning van het team.",
          "Mogelijkheid om op afstand of hybride te werken.",
          "Aantrekkelijke verloning en prestatiegebonden bonussen.",
          "Werken in een internationale omgeving.",
        ],
      },
    ],
    note: CLOSING_NOTE,
  },
];

/** Przyciski „Solliciteer nu” prowadzą w oryginale nl do /nl/contact-2/. */
export const APPLY_HREF = pages.kontakt!.path;
