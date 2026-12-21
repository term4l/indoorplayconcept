import type { Inline, Rich, ServicePageContent } from "@/components/pages/services/types";

const GREEN = "#34d399";
const AMBER = "#fbbf24";
const ROSE = "#fb7185";
const SKY = "#38bdf8";

/** Tekst z **pogrubieniem** → Rich (jak w oryginale). */
function r(text: string): Rich {
  if (!text.includes("**")) return text;
  return text
    .split("**")
    .map<Inline>((part, i) => (i % 2 === 1 ? { strong: part } : part))
    .filter((p) => p !== "");
}

export const przebudowaContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/przebudowa/hero.webp",
    kicker: "VERBOUWING",
    h1: "title",
    kickerStyle: "plain",
    title: "Verbouwing en modernisering van jouw speelzaal",
    titleSize: 40,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    // Pogrubiona fraza jak w oryginale nl.
    lead: ["Moderniseer je speelzone: met de ", { strong: "verbouwing van de speelzaal" }, " introduceren we moderne modules, verhogen we de veiligheid en maken we je investering aantrekkelijker."],
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Waarom een verbouwing van de speelzaal uitvoeren?" },
        {
          type: "prose",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            r(
              "Elke speelzone slijt na verloop van tijd: bekleding verliest kleur, stoffering slijt door wrijving en de aantrekkelijkheid van afzonderlijke modules neemt af wanneer er nieuwe, geavanceerdere oplossingen op de markt komen. Daarom loont het om elke paar jaar een modernisering te overwegen. Een **verbouwing van de speelzaal** hoeft geen totale verandering te betekenen: soms volstaat het vervangen van enkele sleutelonderdelen om de plek weer fris te maken en nieuwe bezoekers aan te trekken. In kinderentertainment veranderen trends snel: interactieve technologie, hindernisbanen geïnspireerd op tv shows en tunneltobogans met opvallende vormen. Door zulke elementen toe te voegen via de **verbouwing van de speelzaal**, onderscheid je je van de concurrentie en verleng je de levenscyclus van bestaande installaties.",
            ),
            r(
              "Een **verbouwing van de speelzaal** is ook een kans om de ruimte te optimaliseren. Speelzones worden vaak gebouwd in bestaande panden met beperkte oppervlakte. Na verloop van tijd, wanneer je de voorkeuren van je gasten leert kennen en het gedrag van kinderen observeert, kun je plekken aanwijzen waar het druk wordt of die niet volledig worden benut. Door de indeling te moderniseren en modules in nieuwe configuraties te combineren, vergroot de **verbouwing van de speelzaal** de capaciteit, verbetert ze de doorstroming en creëert ze themagebieden voor verschillende leeftijden. Zo kunnen ouders hun kinderen makkelijker in het oog houden en spelen kinderen actief en veilig.",
            ),
            r(
              "Ook veiligheid en naleving van de huidige normen zijn essentieel. De EN 1176/1177 normen worden regelmatig bijgewerkt en nieuwe richtlijnen kunnen aanpassingen aan bestaande constructies vereisen. Een **verbouwing van de speelzaal** is het beste moment om wijzigingen door te voeren volgens de nieuwste voorschriften en aanwijzingen van de certificerende instantie. De modernisering omvat onder meer het aanpassen van de hoogte van veiligheidshekken, het versterken van de constructie, het vervangen van versleten touwen en netten en het toepassen van nieuwe schokabsorberende materialen met betere energieabsorptie. Zo geeft de **verbouwing van de speelzaal** je de zekerheid dat je speelzone aan de hoogste standaarden voldoet en kinderen van alle leeftijden veilig kan ontvangen.",
            ),
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Voordelen van modernisering" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "sparkles" },
              title: "Nieuwe beleving voor bezoekers",
              text: "door nieuwe attracties te introduceren, verrast de verbouwing van de speelzaal vaste gasten en stimuleert ze nieuwe bezoekers. Onderzoek toont aan dat opgefriste speelzones in het eerste jaar na modernisering tot 35 % meer bezoekers kunnen opleveren.",
            },
            {
              icon: { name: "trendingUp", color: GREEN },
              title: "Hogere inkomsten",
              text: "nieuwe elementen in het aanbod vormen een basis om ticketprijzen te verhogen en extra evenementen te organiseren, zoals toernooien op een ninja parcours of kinderworkshops. Bovendien wordt de locatie dankzij de verbouwing van de speelzaal aantrekkelijker voor verjaardagen en groepsactiviteiten.",
            },
            {
              icon: { name: "cpu", color: SKY },
              title: "Meegroeien met trends",
              text: "interactieve technologie, sensorische modules en VR zones trekken vandaag kinderen en jongeren aan. Met de verbouwing van de speelzaal kun je ze toevoegen zonder de kosten van een volledig nieuwe bouw vanaf nul.",
            },
            {
              icon: { name: "shieldCheck", color: GREEN },
              title: "Besparing op service",
              text: "het vervangen van versleten onderdelen en het gebruik van nieuwe constructiematerialen maken de zone beter bestand tegen beschadiging. Dat verlaagt onderhoudskosten en vermindert het aantal storingen dat service vereist.",
            },
            {
              icon: { name: "layoutGrid", color: AMBER },
              title: "Betere benutting van de ruimte",
              text: "door de indeling te herzien en modules te reorganiseren, kun je meer vrije ruimte creëren voor een rustplek voor ouders of een aparte zone voor de allerkleinsten.",
            },
            {
              icon: { name: "gift", color: ROSE },
              title: "Heropeningspakket inbegrepen",
              text: "je krijgt kant en klare promotiematerialen (visuals, korte video’s, post templates), een campagneplanning en een checklist voor het heropeningsevent. Resultaat: snelle start en directe groei van bezoeken zonder extra kosten.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Omvang van de verbouwingsdiensten" },
        {
          type: "cards",
          cols: 2,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "lightbulb", color: AMBER },
              title: "Analyse en consultatie",
              text: "we voeren een eerste diagnose van de huidige zone uit, identificeren onderdelen die vervangen moeten worden en stellen oplossingen voor om de aantrekkelijkheid te verhogen. Bij de verbouwing van de speelzaal omvat het advies ook een kosteninschatting en marketingvoorstellen.",
            },
            {
              icon: { name: "ruler", color: SKY },
              title: "Conceptontwerp",
              text: "we maken 3D visualisaties en plattegronden die nieuwe configuraties tonen. We houden rekening met ergonomie, veiligheid, capaciteit en de voorkeuren van je doelgroep, zodat de verbouwing van de speelzaal maximaal rendeert.",
            },
            {
              icon: { name: "rotateCcw" },
              title: "Demontage en hergebruik",
              text: "we demonteren oude modules op een manier die hergebruik van onderdelen in goede staat mogelijk maakt. Zo verlagen we kosten en verminderen we afval.",
            },
            {
              icon: { name: "hammer" },
              title: "Vervanging en montage",
              text: "we installeren nieuwe modules, vullen ze aan met moderne interactieve elementen en vervangen bekleding, touwen en netten. Alle werken gebeuren volgens EN 1176/1177 normen, passend bij de verbouwing van de speelzaal.",
            },
            {
              icon: { name: "boxes", color: GREEN },
              title: "Modernisering van de ondergrond",
              text: "indien nodig plaatsen we nieuwe valmatten of antislipmaterialen op platforms om veiligheid en uitstraling te verbeteren.",
            },
            {
              icon: { name: "layers", color: ROSE },
              title: "Opfrissing van het uiterlijk",
              text: "we vernieuwen het kleurenschema, voegen thema’s toe (piraten, ruimte, wilde westen), plaatsen decoratieve elementen en LED verlichting voor een unieke sfeer tijdens de verbouwing van de speelzaal.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Moderniseringsproces stap voor stap" },
        {
          type: "numbered",
          items: [
            r(
              "Contact en eerste prijsindicatie. Neem contact met ons op om je behoeften te bespreken. Op basis van een kort gesprek maken we een eerste raming en plannen we een plaatsbezoek, als start van de **verbouwing van de speelzaal**.",
            ),
            r(
              "Plaatsbezoek en gedetailleerde analyse. Onze specialisten komen langs voor nauwkeurige metingen, beoordeling van de technische staat en het vaststellen van het ruimtepotentieel. In deze fase bespreken we verwachtingen, inspiratie en beperkingen voor de **verbouwing van de speelzaal**.",
            ),
            "Ontwerp en planning. We werken meerdere varianten uit met een gedetailleerde begroting en planning. We nemen de volgorde van stappen mee en de tijd voor demontage, montage en afwerking.",
            r(
              "Uitvoering. We demonteren oude elementen, voeren indien nodig structurele herstellingen uit en monteren nieuwe modules en installaties. We bewaken de kwaliteit en werken langer per dag om de sluitingstijd te verkorten tijdens de **verbouwing van de speelzaal**.",
            ),
            "Testen en oplevering. Na afronding voeren we veiligheidstesten uit, trainen we je team in het gebruik van de nieuwe toestellen en leveren we volledige opleverdocumentatie. Na opening blijven we beschikbaar voor service en verdere optimalisaties.",
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Moderniseringspakketten" },
        {
          type: "prose",
          sizeMobile: 13,
          paragraphs: [
            r(
              "Elk project is anders, daarom bieden we drie moderniseringspakketten die je kunt afstemmen op budget en verwachtingen. Alle pakketten bevatten technisch toezicht en naleving van de normen, ook bij de **verbouwing van de speelzaal**.",
            ),
          ],
        },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          titleSize: 19,
          titleSizeMobile: 15,
          descSizeMobile: 13,
          items: [
            {
              title: "Pakket Opfrissing",
              text: "gericht op vervanging van versleten bekleding, touwen en dempende onderdelen, een lichte herindeling en het toevoegen van nieuwe kleuren en decoratieve thema’s. Ideaal voor zones die vernieuwing nodig hebben zonder ingrijpende veranderingen.",
            },
            {
              title: "Pakket Upgrade",
              text: "omvat nieuwe modules (zoals een ninja parcours, trampolines), wijziging van de configuratie, modernisering van de ondergrond en vervanging van belangrijke structurele onderdelen. Het levert een duidelijke groei in aantrekkelijkheid en capaciteit op, met een sterkere verbouwing van de speelzaal.",
            },
            {
              title: "Pakket Total",
              text: "volledige verbouwing met totale demontage en opbouw van een nieuwe zone volgens de nieuwste trends. Inclusief conceptontwerp, volledige demontage en montage en multimediale installaties. Ideaal voor locaties die de regionale markt willen domineren met een complete verbouwing van de speelzaal.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Veelgestelde vragen", sizeMobile: 20 },
        {
          type: "faq",
          questionSize: 16,
          questionColor: "#e5e7eb",
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "Hoe lang duurt de verbouwing van de speelzaal?",
                answer:
                  "De duur hangt af van de omvang. Een kleine opfrissing kan in enkele dagen, terwijl een volledige verbouwing met nieuwe modules en aangepaste indeling doorgaans ongeveer twee weken duurt. We stemmen de planning individueel af om stilstand te beperken.",
              },
              {
                question: "Moet het tijdens de werken gesloten zijn?",
                answer: r(
                  "Niet altijd. Vaak kunnen we slechts een deel van de zone afsluiten en in fases werken. Bij grotere modernisaties stellen we montage ’s nachts of buiten piekuren voor, zodat de werking kan doorgaan, ook tijdens de **verbouwing van de speelzaal**.",
                ),
              },
              {
                question: "Wat kost het en is de offerte gratis?",
                answer: r(
                  "De eerste raming is gratis. Na een kort gesprek en het bekijken van materiaal (foto’s of video) maken we een begroting van opfrissing tot volledige upgrade. Zo kies je de scope met de beste verhouding tussen effect en budget voor jouw **verbouwing van de speelzaal**.",
                ),
              },
              {
                question: "Kan ik de modernisering in fases doen om inkomsten te behouden?",
                answer:
                  "Ja. Een gefaseerd plan is het meest gekozen: we sluiten slechts een deel af en werken buiten piekuren om onderbrekingen te minimaliseren. We bepalen de volgorde zodat elke fase snel zichtbaar resultaat en rendement oplevert.",
              },
              {
                question: "Bieden jullie financiering (termijnen of leasing) of overname van de oude constructie?",
                answer:
                  "We helpen bij leasing of betaling in termijnen en kunnen ook de doorverkoop van de huidige constructie ondersteunen (waardebepaling, advertentie, demontage). Dat verlaagt de instapkosten naar een nieuwe, aantrekkelijkere zone.",
              },
            ],
            [
              {
                question: "Welke documenten krijg ik na de verbouwing?",
                answer:
                  "Na afloop leveren we volledige documentatie: opleveringsrapport, certificaten van gebruikte materialen, gebruiks en onderhoudsinstructies voor nieuwe modules en projectdocumentatie die toekomstig onderhoud en uitbreidingen vergemakkelijkt.",
              },
              {
                question: "Zie ik een 3D ontwerp vóór de beslissing?",
                answer: r(
                  "Ja, we maken 3D visualisaties en indelingsvarianten. Je ziet hoe bezoekersstromen, leeftijdszones en belangrijkste modules veranderen. Dat maakt beslissen makkelijker en helpt opties vergelijken voor de **verbouwing van de speelzaal**.",
                ),
              },
              {
                question: "Hoe snel kunnen jullie starten en hoe lang duurt de uitvoering?",
                answer:
                  "Na goedkeuring van ontwerp en begroting plannen we het eerstvolgende team in. Kleine modernisaties ronden we meestal in enkele dagen af, grotere in 2 tot 4 weken (gefaseerd, met minimale impact op de omzet).",
              },
              {
                question: "Welke zekerheden heb ik na modernisering (garantie en service)?",
                answer:
                  "Je krijgt garantie op uitgevoerde werken en onderdelen, volledige documentatie en de optie om een servicepakket te nemen (inspecties, prioritaire reactie, korting op onderdelen). Dat ondersteunt kwaliteit en stabiele inkomsten.",
              },
              {
                question: "Helpen jullie met marketing na modernisering?",
                answer:
                  "Ja, we leveren foto’s en video’s van de realisatie, materialen voor social media en promotietips om vanaf de start het bezoekersaantal te verhogen en de verkoop sneller te activeren.",
              },
            ],
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Neem contact met ons op", align: "center", sizeMobile: 21 },
        {
          type: "prose",
          align: "center",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            r(
              "Heeft je speelzone een opfrissing nodig? Of je nu kleine veranderingen plant of een volledige make over, we adviseren je graag en maken een offerte op maat. Vertrouw op onze ervaring en ontdek hoe modernisering de aantrekkelijkheid van je locatie kan verhogen, onder meer via de **verbouwing van de speelzaal**.",
            ),
            r(
              "Nog niet beslist over modernisering? Overweeg de verkoop van je huidige constructie: we kunnen helpen met waardebepaling, aanbod, demontage en het vinden van een koper. Als alternatief vervangen we je constructie door een volledig nieuwe, en kies je een oplossing uit onze databank met kant en klare 3D projecten, passend bij jouw **verbouwing van de speelzaal**.",
            ),
            "Als je de constructie bij ons hebt gekocht, krijg je korting op modernisering of vervanging.",
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "Bekijk 3D projecten", href: "/nl/indoor-speeltuinen-3d-projecten/" },
            { label: "Ontwerp het zelf", href: "https://planner3d.indoorplayconcept.com/" },
            { label: "Contact", href: "/nl/contact-2/" },
          ],
        },
      ],
    },
  ],
};
