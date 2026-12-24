/** Proces współpracy (nl, forma „je”) – tłumaczenie z PL (src/data/content/proces-wspolpracy.tsx), 24.12.2026; strony nie było w oryginale. */
import { localizeCooperation } from "@/data/content/proces-wspolpracy";
import { pages } from "./pages";

export const procesWspolpracyView = localizeCooperation({
  contactUrl: pages.kontakt!.path,
  ui: {
    heroKicker: "Indoor Play Concept • De eerste stap",
    heroTitle: "Jouw weg naar",
    heroTitleAccent: "een eigen project",
    heroLead:
      "Elke investeerder begint op een ander punt. Kies het antwoord dat jouw situatie het best beschrijft. Ontdek de verdere mogelijkheden en bepaal zelf hoe je de samenwerking met IPC wilt beginnen.",
    mapLabel: "Samenwerkingskaart • kies jouw route",
    reset: "Opnieuw",
    startTitle: "Ik ben investeerder",
    startHint: "Klik om te beginnen",
    startHintActive: "Kies hieronder een van de routes",
    step: "Stap",
    stepStage: "In welke fase zit je?",
    stepBudget: "Weet je al hoeveel je wilt investeren?",
    stepNeeds: "Wat past het best bij jouw behoeften?",
    stepExpressPlanner: "Begin met IPC Planner 3D",
    stepExpressKit: "Kies nu het pakket voor de uitvoering",
    openPlanner: "Open IPC Planner 3D",
    chosenPath: "Jouw gekozen route",
    whatNext: "Wat nu?",
    downloadPdf: "PDF-document downloaden",
    downloadingPdf: "PDF wordt gedownload...",
    docReadyPlanner: "Het downloaden van het document is gestart. Je kunt nu IPC Planner 3D openen en beginnen met ontwerpen.",
    docReadyContact:
      "Het downloaden van het document is gestart. Vul de velden in de PDF in, sla het bestand op en stuur het naar IPC, zodat we samen de volgende stappen kunnen bespreken.",
    startDesigning: "Begin met ontwerpen",
    talkAboutProject: "Laten we over jouw project praten",
    pdfError: "Het PDF-document kon niet worden gedownload. Probeer het straks opnieuw of schrijf ons.",
    chooseAnother: "Kies een andere mogelijkheid",
    startOver: "Begin opnieuw",
  },
  budget: {
    defined: { title: "Ik heb een vast bedrag", teaser: "Ik weet welk bedrag ik aan de uitvoering wil besteden." },
    estimate: { title: "Ik wil de kosten weten", teaser: "Ik wil bepalen hoeveel mijn investering kan kosten." },
  },
  paths: {
    building: {
      title: "Ik heb een gebouw",
      intro:
        "Je hebt een gebouw of ruimte waarover je juridisch kunt beschikken en een eerste visie op een indoor speeltuin, trampolinepark of Ninja-zone. De beslissing om te investeren is al genomen — nu zoek je een betrouwbare uitvoerder aan wie je de realisatie kunt toevertrouwen.",
      needs: (
        <>
          <p>
            Nu is het goed om na te gaan hoe je de ruimte het best kunt benutten: stem de indeling van de zones en de attracties af op de
            afmetingen, de hoogte en de technische beperkingen van het gebouw.
          </p>
          <p>
            <strong>Zorg voor de technische documentatie van het gebouw</strong> — plattegronden, doorsneden, afmetingen en informatie over
            installaties. Daarmee werk je makkelijker een realistisch concept uit en voorkom je dat je oplossingen plant die op deze plek niet
            uitvoerbaar zijn.
          </p>
        </>
      ),
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ik wil zelf een eerste concept uitwerken.",
          lead: "Je hebt de ruimte en een eigen visie, maar voordat je de details gaat afstemmen, wil je zien hoe de attracties in het gebouw passen.",
          body: "Je hebt een tool nodig waarin je de afmetingen van de hal instelt, elementen plaatst en verschillende ideeën vergelijkt zonder op de eerste visualisaties te wachten. Met IPC Planner 3D maak je een eerste 2D/3D-indeling en bekijk je de plaatsing van de attracties en de geschatte kosten van de elementen. Het is een vertrekpunt voor het verdere gesprek met ons team, geen kant-en-klaar uitvoeringsontwerp.",
          tasks: [
            "Zorg voor de afmetingen en de hoogte van de ruimte.",
            "Markeer de belangrijkste beperkingen van het gebouw.",
            "Probeer een paar indelingen van attracties uit en sla de gekozen variant op.",
          ],
          cta: "Ga naar IPC Planner 3D",
        },
        "paid-design": {
          title: "Ontwerp in opdracht",
          teaser: "Ik wil het ontwerp door specialisten laten maken.",
          lead: "Je hebt een gebouw, maar je wilt niet zelf de attracties kiezen en de hele indeling van de ruimte analyseren.",
          body: "Je hebt een professioneel uitgewerkt concept nodig dat rekening houdt met het karakter van de locatie, de verwachtingen van de bezoekers, de beschikbare ruimte en het budget. Bij betaald ontwerpwerk kunnen we de omvang, het aantal varianten, de termijnen en de regels voor wijzigingen vastleggen. De details en de prijs spreken we individueel af voordat het werk begint.",
          tasks: [
            "Stuur ons de plattegrond en de afmetingen van het gebouw.",
            "Bepaal de leeftijdsgroepen, de soorten attracties en het budget.",
            "Spreek met IPC de omvang en de voorwaarden van het ontwerp af.",
          ],
          cta: "Vraag naar een ontwerp",
        },
        "design-agreement": {
          title: "Ontwerpovereenkomst",
          teaser: "Ik ben klaar om de formele voorwaarden van het ontwerp af te spreken.",
          lead: "De ruimte staat al vast en je hebt besloten om van gesprekken over te stappen op een formele opdracht voor het ontwerpwerk.",
          body: "Je hebt duidelijk omschreven fasen van de samenwerking nodig: de omvang van het ontwerp, termijnen, vergoeding, uitgangsmateriaal, de manier waarop het concept wordt goedgekeurd en de regels voor wijzigingen. De ontwerpovereenkomst regelt de wederzijdse verplichtingen en geeft aan wat het resultaat van het werk is. Voor de ondertekening werken we deze voorwaarden samen verder uit.",
          tasks: [
            "Zorg voor de gegevens van de investeerder en de locatie van het gebouw.",
            "Spreek de omvang en de planning van de documentatie af.",
            "Bespreek de voorwaarden van de overeenkomst met IPC.",
          ],
          cta: "Praat over de overeenkomst",
        },
        video: {
          title: "Videogesprek",
          teaser: "Ik wil de mogelijkheden van het gebouw online bespreken.",
          lead: "Je hebt een gebouw en vragen die je het best kunt beantwoorden door de ruimte samen door te nemen.",
          body: "Je hebt behoefte aan een kort gesprek over afmetingen, hoogte, mogelijke attracties, budget en de volgende fasen. Een online gesprek helpt om te bepalen welke informatie nog nodig is, welke varianten het overwegen waard zijn en of een locatiebezoek of verder ontwerpwerk nodig is.",
          tasks: ["Zorg voor een plattegrond of foto’s van het gebouw.", "Schrijf je belangrijkste vragen op.", "Geef aan wanneer je het gesprek bij voorkeur wilt voeren."],
          cta: "Plan een videogesprek",
        },
        "site-paid": {
          title: "Locatiebezoek in opdracht",
          teaser: "Ik wil het gebouw ter plaatse laten bekijken.",
          lead: "Je hebt een gebouw, maar de plattegrond en foto’s alleen zijn niet genoeg om de mogelijkheden betrouwbaar te beoordelen.",
          body: "Je hebt een bezoek ter plaatse nodig om samen de afmetingen, de toegang, constructieve obstakels en de omstandigheden van de geplande montage te bespreken. Een locatiebezoek in opdracht is een aparte dienst; de omvang, kosten en datum spreken we af voordat we vertrekken. Het vervangt geen verplichte keuringen of bouwkundige onderzoeken.",
          tasks: ["Geef het adres en de basisinformatie over het gebouw door.", "Geef aan welke punten gecontroleerd moeten worden.", "Spreek de datum en de voorwaarden van het bezoek af."],
          cta: "Vraag naar een locatiebezoek",
        },
      },
    },
    "no-building": {
      title: "Ik zoek een locatie",
      intro:
        "Je hebt al een ruimte of gebouw gekozen en staat op het punt een huur- of koopovereenkomst te tekenen. De beslissing om te investeren is bijna genomen. Je weet dat een ontwerp tijd kost en dat latere wijzigingen extra kosten kunnen meebrengen — daarom wil je op tijd met plannen beginnen.",
      needs:
        "Dit is het juiste moment om de documentatie van de gekozen locatie te controleren: plattegronden, hoogtes, installaties en technische beperkingen. Zo kun je beoordelen hoe de attracties geplaatst kunnen worden en een concept maken op basis van de werkelijke gegevens van het gebouw. Vroege afspraken maken verdere beslissingen makkelijker en verkleinen het risico op dure correcties na het tekenen van de overeenkomst.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ik wil de indeling van de attracties op de gekozen locatie bekijken.",
          lead: "Je hebt een concrete locatie op het oog en wilt mogelijke indelingen van attracties bekijken voordat je de huur of koop afrondt.",
          body: "Je wilt nagaan hoe jouw uitgangspunten bij de gekozen locatie passen. In IPC Planner 3D kun je de afmetingen van de ruimte nabouwen, attracties plaatsen, varianten vergelijken en de geschatte kosten van de elementen bekijken. Zo bepaal je je prioriteiten makkelijker nog voordat je de overeenkomst tekent. Daarna moet het concept worden getoetst aan de documentatie en de technische omstandigheden van het gebouw.",
          tasks: [
            "Bedenk welke attracties het belangrijkst zijn.",
            "Voer de afmetingen van de gekozen locatie in en test de indeling van de attracties.",
            "Sla de gekozen variant op voor verdere afspraken.",
          ],
          cta: "Begin met IPC Planner 3D",
        },
        "paid-design": {
          title: "Ontwerp in opdracht",
          teaser: "Ik wil een ontwerp laten maken voor een locatie die ik wil huren of kopen.",
          lead: "Je hebt een locatie gekozen en wilt een concept laten uitwerken voordat je definitieve verplichtingen aangaat.",
          body: "Met een betaald concept leggen we de indeling van de zones, de keuze van de attracties en de omvang van de geplande werkzaamheden voor de specifieke locatie vast. Het loont om op tijd te beginnen: het ontwerp en eventuele correcties kosten tijd, en wijzigingen kunnen extra kosten meebrengen. De omvang, het resultaat en de prijs spreken we individueel af; voor de definitieve oplossingen moeten de technische gegevens van het gebouw worden gecontroleerd.",
          tasks: ["Beschrijf de beoogde klantengroep.", "Geef aan welke attracties je verwacht en wat je belangrijkste prioriteiten zijn.", "Spreek de omvang van het eerste concept af."],
          cta: "Vraag naar een concept",
        },
        video: {
          title: "Videogesprek",
          teaser: "Ik wil de gekozen locatie bespreken voordat ik de overeenkomst teken.",
          lead: "Je staat op het punt een locatie te huren of te kopen en wilt de mogelijkheden bespreken voordat je definitief beslist.",
          body: "Tijdens het videogesprek kunnen we de plattegrond van de gekozen locatie, de hoogte, technische beperkingen, geplande attracties en de planning van het ontwerp bespreken. We bepalen welke informatie je nog het best kunt controleren voordat je de huur- of koopovereenkomst tekent. Het gesprek vervangt geen technische beoordeling van het gebouw.",
          tasks: [
            "Maak een korte beschrijving van je idee.",
            "Geef de locatie en het geplande investeringsbedrag door.",
            "Zorg voor de plattegrond, foto’s en beschikbare technische gegevens van de locatie.",
          ],
          cta: "Plan een kennismakingsgesprek",
        },
      },
    },
    modernization: {
      title: "Modernisering",
      intro: "Je runt al een recreatielocatie of hebt een bestaande constructie en wilt die verbouwen, opfrissen of uitbreiden met nieuwe attracties.",
      needs: "Je moet de staat van de huidige inrichting, de beschikbare ruimte, de invloed van de wijzigingen op de werking van de locatie en de omvang van eventuele montagewerkzaamheden beoordelen.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ik wil zelf nieuwe attracties inplannen.",
          lead: "Je kent je locatie en hebt ideeën voor wijzigingen, maar wilt die eerst visualiseren.",
          body: "Je hebt een eenvoudige manier nodig om een eerste indeling van nieuwe elementen te maken en je team te laten zien wat je wilt veranderen. Met IPC Planner 3D maak je een 2D/3D-concept en een globaal overzicht van de elementen. Voordat de modernisering wordt uitgevoerd, moeten de compatibiliteit, de bevestigingen en de veiligheid van de bestaande constructie apart worden gecontroleerd.",
          tasks: ["Verzamel de afmetingen van de bestaande zone.", "Kies welke elementen blijven en welke worden vervangen.", "Bereid een concept van de wijzigingen voor om te bespreken."],
          cta: "Open IPC Planner 3D",
        },
        "paid-design": {
          title: "Ontwerp in opdracht",
          teaser: "Ik wil IPC het ontwerp voor de modernisering laten maken.",
          lead: "Je wilt een bestaande constructie verbouwen of uitbreiden en laat het concept liever over aan specialisten.",
          body: "Je hebt een ontwerp van de wijzigingen nodig dat rekening houdt met de huidige indeling van de locatie, de elementen die blijven, nieuwe attracties en de beoogde omvang van het werk. Op basis van de beschikbare documentatie en jouw verwachtingen spreken we de omvang, de prijs en de planning van het betaalde werk af. Vóór de uitvoering kan een extra controle van de staat, de bevestigingen en de veiligheid van de bestaande constructie nodig zijn — het concept alleen vervangt zo’n beoordeling niet.",
          tasks: [
            "Zorg voor foto’s, afmetingen en beschikbare documentatie van de bestaande constructie.",
            "Geef aan welke elementen je wilt behouden, vervangen of toevoegen.",
            "Beschrijf het gewenste resultaat, de omvang van de wijzigingen en het geschatte budget, als je dat weet.",
          ],
          cta: "Vraag naar een moderniseringsontwerp",
        },
        video: {
          title: "Videogesprek",
          teaser: "Ik wil de verbouwing online met IPC bespreken.",
          lead: "Je weet wat je wilt veranderen, maar wilt praten over de omvang en de technische mogelijkheden van de modernisering.",
          body: "Tijdens het videogesprek kunnen we samen foto’s, beschikbare tekeningen en de beschrijving van de problemen doornemen. We bepalen of de informatie genoeg is om de volgende fase voor te bereiden, of dat extra metingen of een bezichtiging nodig zijn. Een beoordeling op afstand vervangt geen verplichte technische inspecties.",
          tasks: ["Zorg voor foto’s en afmetingen van de zone.", "Geef aan wat moet blijven en wat vervangen moet worden.", "Beschrijf wanneer je het werk wilt laten uitvoeren."],
          cta: "Plan een videogesprek",
        },
        "site-opportunity": {
          title: "Locatiebezoek bij gelegenheid",
          teaser: "Ik kan wachten tot IPC voor een ander project in de buurt is.",
          lead: "Je plant een modernisering, maar hebt niet meteen een bezichtiging ter plaatse nodig en bent flexibel met de datum.",
          body: "Als ons team in jouw regio aan het werk is, kunnen we nagaan of de bezoeken te combineren zijn. Zo’n datum hangt af van de werkelijke planning en is niet gegarandeerd. Voordat we iets afspreken, bevestigen we de omvang van de bezichtiging en eventuele kosten; zo kun je beoordelen of wachten de moeite waard is of dat een apart bezoek beter past.",
          tasks: ["Stuur ons de locatie van het gebouw.", "Beschrijf welke bezichtiging je nodig hebt.", "Geef aan hoe flexibel de datum van de modernisering is."],
          cta: "Vraag naar een geschikte datum",
        },
        "site-paid": {
          title: "Locatiebezoek in opdracht",
          teaser: "Ik heb een speciaal georganiseerd bezoek ter plaatse nodig.",
          lead: "Voor jouw modernisering is een bezichtiging van de bestaande constructie, een meting of een overleg op de locatie zelf nodig.",
          body: "Je wilt een apart bezoek van IPC afspreken, los van andere projecten. Tijdens de afgesproken bezichtiging kunnen we de informatie verzamelen die nodig is om de geplande wijzigingen verder te beoordelen en het werk te organiseren. De omvang, datum en kosten van het bezoek spreken we af voordat je de opdracht geeft. Specialistische beoordelingen en keuringen worden, als ze nodig zijn, apart afgesproken.",
          tasks: ["Geef het adres van de locatie en je contactgegevens door.", "Stuur foto’s en een beschrijving van de bestaande inrichting.", "Bepaal de prioriteiten en een voorgestelde datum voor het bezoek."],
          cta: "Geef opdracht voor een locatiebezoek",
        },
      },
    },
    research: {
      title: "Eerste oriëntatie",
      intro: "Je hebt interesse in een investering in een recreatieruimte, maar nog geen concreet plan, gebouw of budget.",
      needs: "Om te beginnen wil je zien welke soorten attracties er zijn en begrijpen waar de schaal en de geschatte kosten van het project van afhangen.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ik wil de mogelijkheden leren kennen en mijn eigen ideeën testen.",
          lead: "Je bent de branche nog aan het verkennen en wilt je nog niet vastleggen op een concrete omvang van de investering.",
          body: "Je wilt vrij kunnen uitproberen hoe een indoor speeltuin, trampolinepark of Ninja-zone eruit kan zien. Met IPC Planner 3D experimenteer je met de indeling en zie je de geschatte prijzen van de elementen. Je kunt het zien als eerste inspiratie, zonder dat je een ontwerp hoeft te bestellen. Als je idee later concreter is, wordt de stap naar een gesprek over een echte investering makkelijker.",
          tasks: ["Kies het type locatie dat je interesseert.", "Test voorbeeldindelingen en attracties.", "Noteer vragen en ideeën voor de volgende fase."],
          cta: "Begin je project",
        },
      },
    },
    express: {
      title: "Snelle samenwerkingsroute",
      intro:
        "Wil je een indoor speeltuin, trampolinepark of Ninja-zone nog voordeliger realiseren? Je maakt zelf het ontwerp en organiseert de montage, IPC zorgt voor materialen, documentatie en ondersteuning. Samen beperken we de kosten van de uitvoering.",
      needs:
        "Je hoeft geen budget op te geven. Begin met IPC Planner 3D en bekijk je idee en de geschatte prijzen. Kies daarna een compleet materiaalpakket om het zelf uit te voeren. Jij neemt een deel van de taken over, wij leveren de technische ondersteuning en kennis — zo kan de samenwerking tussen twee onafhankelijke partners veel voordeliger zijn.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Ik wil zelf de mogelijkheden bekijken en het ontwerp maken.",
          lead: "Je wilt beginnen zonder een budget op te geven en zelf bepalen hoe je investering eruit moet zien.",
          body: "In IPC Planner 3D kun je de afmetingen van de ruimte invoeren, attracties plaatsen in een 2D/3D-weergave en de geschatte kosten van gekozen elementen bekijken. Zo maak je een concept dat je aan IPC kunt doorgeven als vertrekpunt voor afspraken over het complete materiaalpakket, de documentatie en de omvang van de ondersteuning. Je hoeft niet meteen aan het begin een apart ontwerp te bestellen.",
          tasks: [
            "Zorg voor de afmetingen en de basisinformatie over de ruimte.",
            "Plaats zelf de attracties en sla de gekozen variant op.",
            "Geef het ontwerp door aan IPC wanneer je klaar bent om de materialen te bestellen.",
          ],
          cta: "Open IPC Planner 3D",
        },
        "express-kit": {
          title: "Compleet pakket om zelf uit te voeren",
          teaser: "Ik wil materialen, documentatie en montageondersteuning bij IPC bestellen.",
          lead: "We bundelen onze krachten: jij plant en organiseert zelf de montage, IPC zorgt voor de materialen en ondersteuning. Met deze taakverdeling kunnen de kosten van de hele uitvoering flink omlaag.",
          body: "Je krijgt een compleet materiaalpakket met volledige documentatie, en tijdens de montage helpt een online coördinator je. Als dat nodig is, kun je daarnaast een bezoek van een specialist ter plaatse bestellen. We bieden aantrekkelijke inkoopvoorwaarden, en Dealers bieden we individueel onderhandelde samenwerkingsvoorwaarden. Je hoeft geen budget op te geven. De eindprijs hangt af van het gekozen pakket en de afgesproken voorwaarden.",
          tasks: [
            "Stuur je ontwerp uit IPC Planner 3D of beschrijf de geplande constructie.",
            "Geef de afleverplaats en de omvang van de benodigde materialen door.",
            "Spreek de documentatie, de hulp van de online coördinator en eventuele bezoeken ter plaatse af.",
          ],
          cta: "Begin je project",
        },
      },
    },
  },
});
