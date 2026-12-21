/**
 * Teksty strony Over ons (nl) – oryginał: https://indoorplayconcept.com/nl/over-ons/
 * Struktura 1:1 z src/data/content/o-nas-view.tsx.
 */
import type { ReactNode } from "react";

import type { IconBoxIcon } from "@/data/content/o-nas-view";

const boxes: { icon: IconBoxIcon; body: ReactNode }[] = [
  {
    icon: "puzzle",
    body: (
      <>
        <b>Indoor Play Concept </b>is een familiebedrijf dat vanaf het begin is ontstaan vanuit een eenvoudige overtuiging: elke ruimte kan uniek zijn als je haar met hart en aandacht benadert. We benaderen elk project individueel en luisteren naar de visie van de investeerder, omdat we geloven dat gesprek en begrip van behoeften de sleutel zijn tot een goed ontwerp. We beloven nooit het onmogelijke. We spreken liever eerlijk, ook als dat een moeilijkere weg betekent. Voor ons tellen een nagekomen belofte, kwaliteit en stiptheid. Dat zijn drie waarden waar we nooit op inleveren.
      </>
    ),
  },
  {
    icon: "cog",
    body: (
      <>
        <b>Wij ontwerpen, produceren en monteren indoor softplayzones.</b>Alles wat we maken, ontstaat bij ons in Polen, van idee tot afgewerkte module. We kiezen niet voor halfslachtige oplossingen en gebruiken geen materialen van onbekende herkomst. We geloven dat veiligheid en degelijkheid geen extra’s zijn, maar de basis. We geloven dat veiligheid en degelijkheid geen extra’s zijn, maar de basis. Ongeacht de schaal staat elke klant bij ons op gelijke hoogte, want respect voor samenwerking hangt niet af van de omvang van het project.
      </>
    ),
  },
  {
    icon: "users",
    body: (
      <>
        In de loop der jaren hebben we geleerd dat je in deze sector niet stil kunt blijven staan. Daarom blijven we ons ontwikkelen: we leren, testen nieuwe oplossingen, verfijnen processen en zoeken nog betere manieren om veiligheid, esthetiek en functionaliteit te combineren. Ons motto is om altijd een goede indruk achter te laten. Eentje die geen uitleg nodig heeft, maar rust en tevredenheid geeft over goed uitgevoerd werk. We beschouwen een project pas als afgerond wanneer de klant de volledige documentatie en certificering in handen heeft en zeker weet dat hij op ons kan rekenen. Al weten we in werkelijkheid dat samenwerking nooit echt eindigt, omdat goede relaties altijd leiden tot nieuwe gezamenlijke verhalen.
      </>
    ),
  },
];

export const oNasView = {
  intro: {
    kicker: "Over ons",
    title: "Maak kennis met Indoor Play Concept",
    lead: "Wij creëren veilige, innovatieve en betrouwbare speelzones. Ontdek meer over onze missie, waarden en ons team.",
  },
  whoWeAre: {
    heading: "Wie zijn wij?",
    boxes,
  },
  mission: { heading: "Onze missie" },
  why: { heading: "Waarom IPC kiezen?" },
  offer: { heading: "Wat wij aanbieden" },
  safety: { heading: "Veiligheid en kwaliteit" },
  team: {
    eyebrow: "TEAM",
    heading: "De mensen achter Indoor Play Concept",
    imageTitle: "Indoor Play Concept Team (1)",
  },
  founder: {
    eyebrow: "OPRICHTER",
    heading: "Rafał Nowicki",
    imageTitle: "Rafał Nowicki",
  },
  cta: {
    heading: "Laten we over je idee praten",
    text: "Als je denkt aan het creëren of moderniseren van een speelzone, neem dan gewoon contact op. We praten graag over de mogelijkheden, geven aan waar te beginnen en denken samen na over wat in jouw locatie het meest zinvol is. Zonder verplichtingen, maar met volledige inzet en concrete kennis.",
    button: "Plan een gesprek",
  },
};
