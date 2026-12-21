// Treść FAQ 1:1 z oryginalnej strony nl (/nl/faq-voor-investeerders/, dwie kolumny akordeonów).

export type FaqEntry = { question: string; answer: string };

export const faqIntro = [
  "Elke nieuwe investering in een speelzone begint met vragen – over normen, documentatie, het projectverloop en hoe je je het best voorbereidt op de opening.",
  "In deze FAQ hebben we praktische tips verzameld uit het dagelijkse werk bij soft play-realizaties – van ontwerp en prijsopgave tot keuringen, inspecties en ingebruikname.",
  "Geen marketing, wel ervaring – zodat je elke fase makkelijker kunt plannen en fouten kunt vermijden die de start van de locatie kunnen vertragen.",
];

export const faqColumns: FaqEntry[][] = [
  [
    {
      question: "Waar begin je met het plannen van een nieuwe speelzone?",
      answer: "Bepaal eerst de leeftijd van de gebruikers, de oppervlakte en de hoogte van de ruimte. Op basis daarvan kiezen we een concept, een eerste indeling en een budget.",
    },
    {
      question: "Hoe lang duurt de realisatie van een soft play-project?",
      answer: "Gemiddeld 6 tot 10 weken: conceptontwerp 2 tot 3 weken, productie 3 tot 5 weken, montage 3 tot 14 dagen – afhankelijk van de schaal en de toegang tot de locatie.",
    },
    {
      question: "Moet ik een kant-en-klaar architectenontwerp hebben?",
      answer: "Nee. Een plattegrond met afmetingen en hoogtes is voldoende. Onze ontwerpafdeling maakt het concept en de montagetekeningen.",
    },
    {
      question: "Hoe verloopt het offertetraject?",
      answer: "Op basis van de plattegronden en een gesprek over verwachtingen maken we een kostenraming en een visualisatie.",
    },
    {
      question: "Welke normen gelden bij de bouw van een speelzone?",
      answer: "We ontwerpen en bouwen alle constructies volgens EN 1176 en EN 1177 – de Europese veiligheidsnormen voor speel- en recreatietoestellen.",
    },
    {
      question: "Zijn technische keuringen nodig?",
      answer: "Ja. Na afronding van de montage ondergaat elke locatie een zogeheten initiële keuring, uitgevoerd door een certificerende instantie. Na de controle op conformiteit met EN 1176/EN 1177 ontvang je een compleet pakket documenten voor de verzekeraar en voor je eigen administratie.",
    },
    {
      question: "Welke documenten ontvang ik na de montage?",
      answer: "Het rapport van de initiële keuring, materiaalcertificaten, gebruiksinstructies, een inspectieplan en as-built documentatie in PDF-formaat.",
    },
    {
      question: "Helpen jullie bij de voorbereiding van de ruimte?",
      answer: "Ja. Voor de montage sturen we richtlijnen over de vloer, verlichting, stopcontacten en wandbescherming. Daardoor verloopt de montage zonder stilstand.",
    },
    {
      question: "Wat zijn de minimale hoogtes van de ruimte?",
      answer: "Aanbevolen minimum is 300 cm. Voor lagere ruimtes ontwerpen we een horizontale indeling zonder verdiepingen.",
    },
    {
      question: "Kan soft play worden gecombineerd met een cafe of een ouderzone?",
      answer: "Natuurlijk. We helpen bij het plannen van een ergonomische indeling – zodat de zones visueel bij elkaar passen en veilig zijn voor kinderen.",
    },
  ],
  [
    {
      question: "Hoe zit het met de garantie?",
      answer: "Standaard geven we 24 maanden garantie op de constructie en de gestoffeerde onderdelen.",
    },
    {
      question: "Bieden jullie ondersteuning na de opening?",
      answer: "Ja. We bieden personeelstraining, een plan voor dagelijkse controles en serviceondersteuning gedurende de hele gebruiksperiode.",
    },
    {
      question: "Hoe plan je inspecties na de opening?",
      answer: "We adviseren een inspectie elke 6 of 12 maanden – afhankelijk van de gebruiksintensiteit.",
    },
    {
      question: "Kun je een conceptontwerp zonder verplichtingen bestellen?",
      answer: "Ja. We maken een 2D-concept inclusief prijsopgave – pas na akkoord gaan we verder met het ontwerp.",
    },
    {
      question: "Voeren jullie projecten in het buitenland uit?",
      answer: "Ja, we leveren, monteren en onderhouden constructies in alle landen van de Europese Unie.",
    },
    {
      question: "Wat zijn de indicatieve investeringskosten?",
      answer: "De kosten hangen vooral af van de grootte en complexiteit van het project – het aantal niveaus, het type attracties en de afwerking.",
    },
    {
      question: "Kan ik realisaties in het echt bekijken?",
      answer: "Ja. Je kunt geselecteerde soft play-realisaties bezoeken om te zien hoe onze constructies eruitzien en wat de afwerkingsstandaard is in draaiende locaties.",
    },
    {
      question: "Hoe verlopen transport en montage?",
      answer: "We leveren alle onderdelen klaar voor assemblage. Het IPC-montageteam voert de installatie uit.",
    },
    {
      question: "Helpen jullie bij de promotie van een nieuwe locatie?",
      answer: "Ja, we kunnen foto- en videomateriaal van de montage beschikbaar stellen of helpen bij het voorbereiden van materiaal voor de opening.",
    },
    {
      question: "Wat gebeurt er na de opening?",
      answer: "We ondersteunen je in de eerste maanden – met herinneringen voor inspecties, toegang tot service en de mogelijkheid om te moderniseren wanneer de zone groeit.",
    },
  ],
];
