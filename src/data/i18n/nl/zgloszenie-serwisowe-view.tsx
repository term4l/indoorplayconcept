/**
 * Treść strony Serviceaanvraag (nl) – oryginał: https://indoorplayconcept.com/nl/serviceaanvraag/
 * Struktura 1:1 z src/data/content/zgloszenie-serwisowe-view.tsx.
 */
import type { ServiceFormLabels } from "@/data/content/zgloszenie-serwisowe-view";

export const zgloszenieSerwisoweView = {
  hero: {
    image: "/images/zgloszenie-serwisowe/hero.webp",
    kicker: "Serviceaanvraag",
    title: "Soft Play service melden",
    lead: "Stuur ons informatie en foto’s. Op basis van het materiaal maken we een voorlopige diagnose, een kostenraming en de eerstvolgende beschikbare datum.",
  },
  accordion: {
    title: "Waarom Indoor Play Concept voor service van indoor speeltuinen?",
    body: (
      <>
        <p>
          Wij zijn een team van specialisten in het onderhoud en de reparatie van indoor speeltuinen (Soft Play). We combineren productiepraktijk met montage ervaring, daarom stellen we storingen snel vast, voeren we duurzame reparaties uit en documenteren we alles volgens de normen EN 1176 / EN 1177. Ons doel is eenvoudig: veiligheid, continuïteit van de werking en minimale stilstand van jouw locatie.
        </p>
        <h3>Wat we repareren en onderhouden</h3>
        <ul>
          <li>
            <strong>Vervanging van netten, bekleding, schuim en touwen</strong> – kleur en materiaalgewicht afstemmen, op maat naaien.
          </li>
          <li>
            <strong>Reparatie van de constructie</strong> – verbindingen, ankers, profielen, geluidsdemping en aanvulling van beschermende onderdelen.
          </li>
          <li>
            <strong>Service van attracties</strong> – glijbanen, hindernissen, bruggen, parcours en peuterzones.
          </li>
          <li>
            <strong>Periodieke inspecties en een veiligheidsaudit</strong> met rapport en lijst met aanbevelingen.
          </li>
          <li>
            <strong>Reserveonderdelen</strong> – snelle levering, ook voor oudere installaties (cross brand service).
          </li>
        </ul>
        <h3>Hoe we werken</h3>
        <p>
          We bieden Soft Play service binnen en buiten de garantie, spoedprocedures en werkzaamheden buiten openingstijden. Voor B2B klanten stellen we een SLA op met een gegarandeerde reactietijd, en na het bezoek ontvang je een servicerapport met fotodocumentatie en een prijsopgave voor eventuele onderdelen. Vooraf vragen we om foto’s of video – dat versnelt de diagnose en verlaagt de kosten.
        </p>
        <h3>Waarom het loont</h3>
        <p>
          Regelmatig onderhoud verkleint het risico op storingen, verbetert de ervaring van bezoekers en beschermt de omzet tijdens piekmomenten. Als producent en uitvoerder begrijpen we hoe je Soft Play service plant om kleurconsistentie, uitstraling en veiligheid te behouden – zonder onnodige stilstand.
        </p>
        <h3>Voor wie</h3>
        <p>
          We ondersteunen speelruimtes, winkelcentra, hotels, pretparken en ketenexploitanten. Ongeacht de schaal – van een snelle vervanging van bekleding tot een volledige EN 1176/1177 controle – leveren we een oplossing die de werking en veiligheid daadwerkelijk herstelt.
        </p>
      </>
    ),
  },
  buttons: {
    whatsappHref: "https://wa.me/48663960969",
    whatsapp: "Vraag via WhatsApp",
    toForm: "Ga naar het formulier",
  },
  formSection: {
    heading: "Serviceformulier",
    intro: "Vul de velden hieronder in…",
  },
  contact: {
    heading: "Heb je vragen of wil je liever even overleggen?",
    contact: "Contact",
    projects: "Bekijk onze 3D projecten",
  },
  links: {
    whatsapp: "https://wa.me/48663960969",
    mail: "mailto:biuro@indoorplayconcept.com?subject=Bijlagen%20bij%20de%20servicemelding",
    phone: "tel:+48663960969",
  },
  form: {
    submit: "Melding verzenden",
    success: "Melding verzonden. Bedankt! We nemen zo snel mogelijk contact op.",
    contact: {
      heading: "Contactgegevens",
      name: { label: "Naam en achternaam*", placeholder: "Jan Jansen" },
      phone: { label: "Telefoon*", placeholder: "+48 ..." },
      email: { label: "E-mail*", placeholder: "jij@mail.com" },
    },
    venue: {
      heading: "Locatie & ligging",
      venue: { label: "Naam van locatie*", placeholder: "bijv. FunPark Zielona" },
      city: { label: "Stad*", placeholder: "Stad" },
      postalCode: { label: "Postcode", placeholder: "Postcode" },
      country: { label: "Land", placeholder: "bijv. Polen / Duitsland / VS" },
      address: { label: "Adres (straat, nummer)", placeholder: "Straat, nummer" },
    },
    map: {
      heading: "Route & parkeren — markeer op de kaart",
      help: "Klik op de kaart om markeringen toe te voegen:",
      hint: (
        <>
          Tip: na toevoegen kun je de pin <strong>verslepen</strong> naar de exacte plek.
        </>
      ),
      parking: "Serviceparking",
      entrance: "Technische ingang",
      clearParking: "Parkeren verwijderen",
      clearEntrance: "Ingang verwijderen",
      current: "Huidig: {mode}",
      parkingStatus: "Parkeren: {value}",
      entranceStatus: "Ingang: {value}",
      aria: "Kaart: klik om een markering toe te voegen",
      zoomIn: "Inzoomen",
      zoomOut: "Uitzoomen",
    },
    issue: {
      heading: "Probleembeschrijving",
      issue: { label: "Wat is er aan de hand?*", placeholder: "Beschrijf de storing kort…" },
      priority: {
        label: "Prioriteit*",
        options: [
          { value: "standard", label: "Standaard (≤120u)" },
          { value: "high", label: "Hoog" },
          { value: "critical", label: "Kritiek (veiligheid)" },
        ],
      },
      date: "Voorkeursdatum",
      time: "Tijd",
    },
    files: {
      heading: "Foto’s / video (max. 12 bestanden)",
      add: "Bestanden toevoegen",
      whatsapp: "Versturen via WhatsApp",
      mail: "Per e-mail doorsturen",
      remove: "verwijderen",
      skipped: "{skipped} bestand(en) overgeslagen: in totaal max. 4 MB en {max} bestanden. Stuur grotere bestanden per e-mail of via WhatsApp.",
      note: "Het beste is: een overzichtsfoto (context), een close-up van de storing en een korte video (indien van toepassing).",
    },
    consent: "Ik ga akkoord met contact voor de afhandeling van deze servicemelding en met de verwerking van mijn gegevens volgens het privacybeleid.",
    call: "Bellen",
    aside: {
      heading: "Wat versnelt de afhandeling?",
      checklist: [
        "Foto’s/video met beschrijving van de locatie van de storing",
        "Namen van modules, verdieping, dichtstbijzijnde herkenningspunten",
        "Vermelding van de laatste controle of eerdere reparaties",
        "Voorkeurstijdvakken (nacht, vroege ochtend, na sluiting)",
        "Info over technische toegang (ingang, lift, enz.)",
      ],
      note: (
        <>
          Melden via <strong>WhatsApp</strong> is gratis en meestal het snelst…
        </>
      ),
    },
  } satisfies ServiceFormLabels,
};
