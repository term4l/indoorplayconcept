import type { ServicePageContent } from "@/components/pages/services/types";

const WHITE = "#ffffff";
const ROSE = "#f43f5e";
const ASK: { label: string; href: string } = { label: "Vraag naar het pakket", href: "/nl/contact-2/" };

export const serwisContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/serwis-sal-zabaw/hero.webp",
    kicker: "Service en onderhoud van soft play speelzones",
    h1: "kicker",
    kickerStyle: "labelBold",
    title: "Soft play service en inspecties",
    titleSize: 32,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    // Pogrubiona fraza jak w oryginale nl.
    lead: ["Service voor jouw soft play zone zorgt voor continuïteit: snelle reactie, naleving van EN 1176/1177 en volledige servicedocumentatie binnen ", { strong: "Soft play service en inspecties" }, "."],
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Service is de bescherming van jouw investering" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Veiligheid en naleving",
              text: "Controles volgens EN 1176/1177, met protocollen en aanbevelingen, klaar voor audits en voor de verzekeraar.",
            },
            {
              icon: { name: "fileCheckSolid", color: WHITE },
              title: "Voorspelbare kosten",
              text: "Vroege signalering van slijtage en onderdelen die vervangen moeten worden, vermindert dure stilstand en noodreparaties in jouw soft play omgeving.",
            },
            {
              icon: { name: "clock" },
              title: "Imago en inkomsten",
              text: "Een goed onderhouden zone betekent vertrouwen van ouders en een constante bezoekersstroom. We werken snel zodat de verkoop niet wordt geblokkeerd.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Omvang van onze service" },
        {
          type: "cards",
          titleColor: "#d4d4d4",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 2,
          tone: "glass",
          items: [
            {
              icon: { name: "clipboardList", color: WHITE },
              title: "Periodieke inspecties",
              text: "Controle van de constructie, bevestigingen, netten, schuimelementen, bekleding en slijtage van andere materialen. PDF-rapport plus aanbevelingen en reparatieprioriteiten.",
              list: ["Functionele en veiligheidstests", "Onderdelenlijst en kostenraming voor reparaties", "Naleving van EN 1176/1177"],
            },
            {
              icon: { name: "wrench", color: WHITE },
              title: "Onderhoud en reparaties",
              text: "Vervanging van versleten onderdelen, aanvullen of vervangen van bekleding, netten aanspannen, koppelingen aandraaien en mechanische en cosmetische reparaties aan soft play systemen.",
              list: ["Standaardonderdelen op voorraad", "Werk buiten openingstijden", "Opleverdocumentatie"],
            },
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Hygiëne en desinfectie",
              text: "Reiniging van gestoffeerde onderdelen, panelen en netten met professionele middelen, geschikt voor soft play locaties.",
              list: ["Hygiëneplan afgestemd op de locatie", "Middelen met keurmerken", "Reiniging van ballenbakken of schuimbakken"],
            },
            {
              icon: { name: "message", color: WHITE },
              title: "Modernisering en uitbreiding",
              text: "Advies en installatie van nieuwe modules (bijvoorbeeld interactieve panelen), vervanging door nieuwere generaties en aanpassing van de indeling op basis van bezoekersstromen in soft play zones.",
              list: ["Audit van de aantrekkelijkheid van de zone", "Verschillende prijsopties", "Turnkey oplevering"],
            },
            {
              icon: { name: "clock", color: "var(--c-blue)" },
              title: "Storingsdienst",
              text: "We reageren meestal binnen ≤ 120 uur en in kritieke gevallen is interventie binnen 24 uur mogelijk. We beperken stilstand tot een minimum en werken in de hele Europese Unie.",
              tone: "info",
              wide: true,
              titleColor: "#e5e7eb",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Serviceniveau" },
        {
          type: "prose",
          sizeMobile: 14,
          paragraphs: [
            "Elke servicemelding classificeren we op prioriteit, zodat je kunt rekenen op voorspelbare responstijden en herstel.",
          ],
        },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "alert", color: ROSE },
              title: "Veiligheid en naleving",
              text: "Onmiddellijke reactie bij een veiligheidsrisico of onderbreking van de werking van de zone.",
              rows: [
                ["Reactie", "≤ 24 uur"],
                ["Herstel", "tot 48 uur"],
                ["Beschikbaarheid", "7 dagen per week"],
              ],
            },
            {
              icon: { name: "clock", color: "#d1a81e" },
              title: "Standaardmelding",
              text: "Typische meldingen voor reparatie en onderhoud, zonder veiligheidsrisico.",
              rows: [
                ["Reactie", "≤ 120 uur"],
                ["Herstel", "tot 72 uur"],
                ["Beschikbaarheid", "ma-vr"],
              ],
            },
            {
              icon: { name: "clipboardList", color: "#0ea5e9" },
              title: "Periodieke inspectie",
              text: "Geplande technische inspecties volgens EN 1176/1177 en de planning van de klant.",
              rows: [
                ["Afspraak vastleggen", "ruim vooraf"],
                ["Tijd op locatie", "5-10 dagen (meestal)"],
                ["Documenten", "PDF-rapport plus aanbevelingen"],
              ],
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Waarom eigenaren kiezen voor IPC-service" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              title: "Specialisatie in soft play systemen en trampolineparken",
              text: "We werken uitsluitend binnen onze sector: soft play, trampolineparken, ninja-parcours en modulaire constructies. Daardoor kennen we elk detail, elke norm en mogelijke technische problemen nog voordat ze ontstaan.",
            },
            {
              title: "Originele of gelijkwaardige componenten",
              text: "We gebruiken bij voorkeur originele onderdelen uit onze eigen productie. Als we een installatie van een andere fabrikant servicen, kiezen we gecertificeerde vervangingsonderdelen met vergelijkbare specificaties om veiligheid en uitstraling te behouden.",
            },
            {
              title: "Documentatie en certificaten",
              text: "Na elk bezoek ontvang je een compleet pakket: serviceprotocol, fotoverslag en bevestiging van naleving van EN 1176/1177, klaar voor audit en verzekeraar.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Servicepakketten voor soft play" },
        {
          type: "cards",
          cols: 3,
          tone: "blue",
          titleSize: 22,
          titleSizeMobile: 17,
          items: [
            {
              title: "Basic",
              list: ["1 inspectie per jaar", "Korting op onderdelen", "Standaardreactie (≤ 96 uur)"],
              button: ASK,
            },
            {
              title: "Business",
              tone: "amber",
              list: ["2 inspecties per jaar", "Training voor personeel", "Prioriteit in de planning"],
              button: ASK,
            },
            {
              title: "Premium",
              tone: "green",
              list: ["4 inspecties per jaar", "Prioritaire serviceflow", "Uitgebreide servicezorg"],
              button: ASK,
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Wanneer is het verstandig service te bestellen?" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          titleSize: 16,
          titleWeight: 400,
          titleSizeMobile: 13,
          items: [
            { icon: { name: "wrenchSmall", color: "#0ea5e9" }, title: "Je ziet losse bevestigingen, slijtageplekken of versleten netten." },
            { icon: { name: "shield", color: "#34d399" }, title: "Onderdelen verliezen kleur, spanning of veerkracht." },
            { icon: { name: "clock", color: "#cabd1c" }, title: "De laatste inspectie was meer dan 12 maanden geleden." },
            { icon: { name: "alert", color: ROSE }, title: "Kinderen beginnen bepaalde zones te vermijden." },
            { icon: { name: "clipboardList", color: WHITE }, title: "Er komt een audit of controle door een certificeringsinstantie aan." },
            {
              icon: { name: "fileCheck", color: ROSE },
              title: "Je klanten wijzen steeds vaker op de staat van de apparatuur of de netheid van de zone.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "FAQ: meest gestelde vragen" },
        {
          type: "prose",
          sizeMobile: 13,
          color: "var(--c-soft)",
          paragraphs: [
            "We hebben de belangrijkste informatie over service voor soft play locaties verzameld, zodat je inspecties en onderhoud beter kunt plannen. Ons team zorgt voor veiligheid, comfort en gemoedsrust voor de eigenaar.",
          ],
        },
        {
          type: "faq",
          questionSize: 18,
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "Hoe vaak een inspectie bestellen?",
                answer: "Minimaal 1 keer per jaar. Bij hoge drukte adviseren we 2 inspecties per jaar.",
              },
              {
                question: "Moet ik de zone sluiten tijdens service?",
                answer: "Niet altijd. In de meeste gevallen is het genoeg om alleen een deel van de zone buiten gebruik te stellen.",
              },
              {
                question: "Hoe snel kunnen jullie starten?",
                answer: "Standaard binnen ≤ 120 uur. In urgente gevallen bieden we een snelle interventie.",
              },
              {
                question: "Bieden jullie doorlopende servicezorg?",
                answer: "Ja. We bieden jaarpakketten met regelmatige inspecties en online rapportage.",
              },
              {
                question: "Omvat de service ook schoonmaak?",
                answer: "Ja. We bieden ook complete reiniging van de constructie en speelzones.",
              },
            ],
            [
              {
                question: "Wat ontvang ik na afloop?",
                answer: "Een PDF-rapport, protocol, onderdelenlijst en aanbevelingen, alles digitaal en klaar voor audit.",
              },
              {
                question: "Kan ik direct na de inspectie reparatie laten uitvoeren?",
                answer: "Ja. Als het mogelijk is, kunnen onze monteurs reparaties direct na de inspectie uitvoeren.",
              },
              {
                question: "Hoe werkt een servicemelding?",
                answer: "Vul een kort online formulier in. We nemen contact op om een bezoekdatum af te spreken.",
              },
              {
                question: "Kan ik hulp krijgen buiten werktijden?",
                answer: "Ja. We hebben een 24/7 storingslijn voor klanten met een servicepakket.",
              },
              {
                question: "Kan ik een herinnering krijgen voor de volgende inspectie?",
                answer: "Ja. Ons systeem stuurt automatisch reminders voor aankomende termijnen.",
              },
            ],
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Servicemelding voor een soft play locatie: stap voor stap" },
        {
          type: "steps",
          items: [
            {
              title: "Stuur een melding of bel",
              subtitle: "Online formulier, telefoon of WhatsApp.",
              body: [
                "Zelfs het beste gesprek vervangt geen foto’s. Daarmee kunnen we niet alleen het beschadigde onderdeel beoordelen, maar ook de context eromheen. Voeg daarom enkele foto’s of een korte video toe met beschrijving en locatie.",
                "Hoe meer details je deelt, hoe sneller en nauwkeuriger we de aanpak kunnen plannen. We raden WhatsApp aan als snelste en gratis manier van communiceren, zonder belkosten.",
                "Als je liever mailt, kan dat ook. Dan markeren we de melding als prioriteit in ons systeem en analyseren we die als een van de eerste na start van de werkdag.",
              ],
            },
            {
              title: "Diagnose en plan",
              subtitle: "Analyse van materiaal, offerte en bezoekdatum.",
              // PROPOZYCJA (tłumaczenie kroku PL „Diagnoza i plan”): oryginał nl ma w tym kroku zdublowany tekst kroku 3
              // (plan wizyty), a własnej treści o diagnozie i wycenie nie ma. Do akceptacji – patrz uwagi/braki/nl-poprawki-2026-12-21.md.
              body: [
                "We analyseren alle toegestuurde foto’s en materialen om de omvang van het defect precies te begrijpen. Daarna maken we een offerte voor onderdelen en arbeid en sturen we je een kostenraming met een voorgestelde uitvoeringsdatum.",
                [
                  "Na goedkeuring van de kostenraming sturen we een ",
                  { strong: "proforma-factuur" },
                  " ter betaling – dit geldt als je geen gebruik maakt van onze servicepakketten.",
                ],
                "Alles verloopt digitaal, zodat de reactietijd zo kort mogelijk is.",
              ],
            },
            {
              title: "Servicebezoek",
              subtitle: "Uitvoering en communicatie met de klant.",
              // Oryginał nl ma tu 3 akapity PO POLSKU (błąd oryginału); to ten sam tekst o planie wizyty, który oryginał nl
              // podaje po niderlandzku w kroku 2 – użyto tego tłumaczenia. Krok 2 wymaga własnej treści (patrz uwagi/braki/nl-poprawki-2026-12-21.md).
              body: [
                "Je ontvangt het bezoekplan vooraf per e-mail, zodat je precies weet welk deel als eerste buiten gebruik gaat en op welke elementen we ons eerst richten.",
                "Onze technici werken in fases om niet de hele speelzone te blokkeren en stilstand te minimaliseren. Alle benodigde onderdelen hebben we vóór aankomst al klaarstaan dankzij de voorafgaande analyse van foto’s en materiaal.",
                "Daardoor voeren we de meeste reparaties direct ter plekke uit, zonder extra bezoek en zonder onnodige vertraging.",
              ],
            },
            {
              title: "Rapport, aanbevelingen en eindfactuur",
              subtitle: "Volledige documentatie plus advies.",
              body: [
                [
                  "Na afloop ontvang je een compleet PDF-rapport met de uitgevoerde werkzaamheden, aanbevelingen en een plan voor vervolgstappen binnen ",
                  { strong: "Soft play service en inspecties" },
                  ".",
                ],
                "We voegen ook de eindfactuur en fotodocumentatie toe, zodat je alles op één plek hebt, klaar voor audit of voor de verzekeraar.",
                "In het rapport staat ook een voorstel voor de planning van volgende inspecties om veiligheid en continuïteit te waarborgen.",
              ],
            },
          ],
          contacts: [
            { label: "Bel", href: "tel:+48663960969", icon: "phone" },
            {
              label: "WhatsApp",
              href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0",
              icon: "whatsapp",
            },
            { label: "Meld service", href: "/nl/serviceaanvraag/", icon: "arrowRight" },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Geen antwoord op je vragen gevonden?", align: "center" },
        {
          type: "prose",
          align: "center",
          narrow: true,
          color: "var(--c-text)",
          paragraphs: [
            [
              "Neem contact met ons op. We adviseren over inspecties, reparaties en modernisering van de constructie. Als de staat van jouw zone een grotere ingreep vraagt, kan dit het juiste moment zijn om de standaard en aantrekkelijkheid te verhogen met een volledige modernisering. We helpen je beoordelen wat de beste oplossing is voor jouw locatie, met ",
              { strong: "Soft play service en inspecties" },
              " als basis voor verdere planning.",
            ],
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "Neem contact met ons op", href: "/nl/contact-2/", arrow: true },
            { label: "Bekijk hoe modernisering eruitziet", href: "/nl/verbouwing/", arrow: true },
          ],
        },
      ],
    },
  ],
};
