/**
 * Treść strony ROI-calculator (nl) – oryginał: https://indoorplayconcept.com/nl/roi-calculator-2/
 * Struktura 1:1 z src/data/content/kalkulator-roi-view.tsx.
 */
import type { RoiCalculatorLabels } from "@/data/content/kalkulator-roi-view";

export const kalkulatorRoiView = {
  hero: {
    image: "/images/kalkulator-roi/hero.webp",
    kicker: "ROI-CALCULATOR",
    title: "Calculator voor rendement op investering",
    lead: "Vul je eigen aannames in. Bekijk geschatte inkomsten, kosten en een indicatieve terugverdientijd van de investering.",
  },
  intro: {
    heading: "Wat is het rendement op investering (ROI) voor een indoor speeltuin?",
    readMore: { more: "lees meer", less: "minder lezen" },
    description: (
      <>
        <p>
          Rendement op investering (ROI, Return on Investment) is een van de belangrijkste onderwerpen voor elke investeerder die de opening van een indoor speeltuin plant. In de praktijk laat ROI zien hoe snel de middelen die zijn besteed aan de bouw en inrichting van de locatie zich beginnen terug te verdienen dankzij de inkomsten die door bezoekers worden gegenereerd. Bij Indoor Play Concept helpen we al jaren ondernemers en investeerders om het potentieel van dergelijke investeringen te beoordelen door speelzones te ontwerpen die functionaliteit, veiligheid en winstgevendheid combineren.
        </p>
        <p>
          De ROI-calculator van Indoor Play Concept is een eenvoudige tool waarmee je kunt inschatten hoe lang het duurt om je investering in je speeltuin terug te verdienen. Op basis van gegevens zoals de bevolking binnen het bereik, het percentage bezoekers, de ticketprijs of vaste kosten, kun je snel controleren of de geplande uitvoering rendabel is en binnen welke termijn deze winst begint te genereren.
        </p>
        <div role="heading" aria-level={2}>
          Wat beïnvloedt ROI
        </div>
        <p>Het ROI-resultaat wordt door veel factoren beïnvloed:</p>
        <ul>
          <li>de locatie van de vestiging en het aantal potentiële bezoekers,</li>
          <li>de ticketprijs en extra inkomstenbronnen (verjaardagen, horeca, automaten),</li>
          <li>huurkosten, lonen van medewerkers en exploitatiekosten,</li>
          <li>seizoensinvloeden en de manier waarop marketing wordt uitgevoerd,</li>
          <li>de duurzaamheid en kwaliteit van de materialen die in soft play-constructies worden gebruikt.</li>
        </ul>
        <p>
          Als fabrikant van indoor speeltuinen levert Indoor Play Concept niet alleen professionele constructies, maar ook kennis over hoe je de winstgevendheid van de investering kunt verhogen. Dankzij ervaring in ontwerp, productie en montage van speeltuinen kunnen we adviseren hoe je de oppervlakte optimaliseert, de juiste attracties kiest en exploitatiekosten in balans brengt met inkomsten.
        </p>
        <div role="heading" aria-level={2}>
          Hoe snel de investering zich terugverdient
        </div>
        <p>
          Een goed geplande investering in een speeltuin kan zich binnen enkele jaren terugverdienen, en een passende inrichting van verjaardagszones, een cafe of themaruimtes kan deze tijd aanzienlijk verkorten. ROI is niet alleen cijfers, het is een realistisch beeld van hoe een doordacht project zich vertaalt naar een stabiele business voor een gezinszone.
        </p>
        <p>
          Statistieken tonen aan dat maar liefst 34% van de bedrijven hun ROI niet regelmatig meet en dat slechts ongeveer 30% van de marketeers het rendement van acties betrouwbaar kan beoordelen. Ondertussen behalen bedrijven die ROI monitoren een hogere effectiviteit en nemen ze sneller de juiste beslissingen.
        </p>
        <div role="heading" aria-level={2}>
          Waarom het de moeite waard is de calculator te gebruiken
        </div>
        <p>
          Precies daarom is het de moeite waard om even de tijd te nemen om de calculator in te vullen. Hij helpt je het potentieel van je park te zien, onjuiste aannames te vermijden en beslissingen te nemen op basis van feiten. Jullie succes is ons succes, hoe beter je de cijfers kent, hoe zekerder je de toekomst opbouwt.
        </p>
        <p>Begin met de analyse. Controleer welke resultaten jouw idee oplevert in onze ROI-calculator en laten we daarna over het concept praten.</p>
      </>
    ),
  },
  interpret: {
    heading: "Hoe je de resultaten interpreteert",
    text: "De calculator geeft een indicatieve uitkomst op basis van jouw gegevens. Zie dit als een startpunt voor een gesprek over budget en exploitatiemodel. De resultaten zijn afhankelijk van de lokale markt en de manier waarop het werk is georganiseerd.",
    notes: (
      <>
        <p>Bevolking en bezoekers: bij een nieuwe locatie doorgaans 2-5% van de bevolking per maand. Controleer dit lokaal.</p>
        <p>Omzet per kind: ticket + extra bestedingen (horeca, automaten, verjaardagen).</p>
        <p>Personeelskosten: afhankelijk van roosters en oppervlakte. Houd rekening met pauzes, trainingen en seizoensinvloeden.</p>
        <p>Leasing: meestal 5-7 jaar; de kosten ervan beïnvloeden de terugverdientijd.</p>
      </>
    ),
    tips: {
      heading: "Praktische tips",
      items: [
        "Analyseer weekend- en doordeweeks bezoek – pas de openingstijden aan.",
        "Plan technische inspecties ruim van tevoren (EN 1176/1177).",
        "Monitor klantfeedback – kleine aanpassingen leveren vaak een groot effect op.",
        "Combineer verjaardagsaanbod met horeca – dat maakt de keuze voor ouders eenvoudiger.",
      ],
    },
  },
  assumptions: {
    heading: "Basis aannames",
    text: "Vul je gegevens in en kijk hoe het resultaat verandert. De calculator herberekent alles automatisch.",
  },
  results: {
    heading: "Resultaten van de berekening",
    cta: "Laten we je aannames bespreken",
    note: "De resultaten zijn indicatief. Samen verifiëren we het lokale potentieel en het optimale exploitatiemodel.",
  },
  calculator: {
    format: { locale: "nl-NL", paybackUnavailable: "Niet beschikbaar (negatief resultaat)", monthsSuffix: "maanden" },
    rangeTitle: "Van {min} tot {max}",
    investment: {
      heading: "Investering",
      city: { label: "Stad van de investering", placeholder: "bijv. Warschau" },
      cityHelp: "De stad wordt toegevoegd aan het gemailde resultaat.",
    },
    revenue: { heading: "Opbrengsten" },
    birthdays: {
      heading: "Verjaardagen (extra opbrengst)",
      help: (
        <>
          Voer het aantal feestjes per <strong>maand</strong> in.
        </>
      ),
    },
    costs: { heading: "Kosten" },
    fields: {
      population: { label: "Bevolking (personen binnen bereik)", placeholder: "bijv. 100000" },
      visitors_percent: { label: "Bezoekerspercentage / maand (%)", placeholder: "bijv. 3" },
      ticket_price: { label: "Ticketprijs", placeholder: "bijv. 30" },
      additional_revenue: { label: "Extra opbrengst per kind", placeholder: "bijv. 10" },
      parties_per_month: { label: "Verjaardagsfeestjes / maand", placeholder: "bijv. 26" },
      kids_per_party: { label: "Kinderen per feestje (gem.)", placeholder: "bijv. 12" },
      birthday_ticket: { label: "Verjaardagsticket / kind", placeholder: "bijv. 49" },
      birthday_upsell: { label: "Extra uitgaven / kind", placeholder: "bijv. 15" },
      area: { label: "Oppervlakte / m²", placeholder: "bijv. 200" },
      rent_per_m2: { label: "Huur / m²", placeholder: "bijv. 10" },
      staff_hourly: { label: "Personeelskosten / uur", placeholder: "bijv. 25" },
      daily_hours: { label: "Openingstijden / dag", placeholder: "bijv. 10" },
      employees: { label: "Aantal medewerkers", placeholder: "bijv. 3" },
      working_days: { label: "Werkdagen / maand", placeholder: "bijv. 26" },
      utilities: { label: "Nutsvoorzieningen / maand", placeholder: "bijv. 2000" },
      equipment_cost: { label: "Kosten voor constructie en inrichting", placeholder: "bijv. 400000" },
      lease_months: { label: "Leaseperiode (maanden)", placeholder: "bijv. 60" },
      annual_interest: { label: "Jaarlijkse rente (%)", placeholder: "bijv. 6" },
    },
    results: {
      visitors: "Bezoekers / maand",
      revenue: "Maandelijkse opbrengst (totaal)",
      birthdays: "waarvan verjaardagen: {value}",
      costs: "Totale maandelijkse kosten",
      profit: "Maandelijks resultaat",
      payback: "Geschatte terugverdientijd",
    },
    email: {
      heading: "Resultaat per e-mail verzenden",
      placeholder: "Uw e-mail",
      aria: "Uw e-mail",
      send: "Resultaat verzenden",
      consent: {
        text: "Ik ga akkoord met de verwerking van mijn persoonsgegevens voor de afhandeling van de aanvraag overeenkomstig het",
        linkLabel: "Privacybeleid",
        suffix: ".",
      },
      invalid: "Voer een geldig e-mailadres in.",
      noConsent: "Vink de toestemming voor gegevensverwerking aan.",
      sending: "Verzenden…",
      sent: "Verzonden! Controleer je mailbox.",
      failed: "Het bericht kon niet worden verzonden. Probeer het later opnieuw.",
    },
  } satisfies RoiCalculatorLabels,
};
