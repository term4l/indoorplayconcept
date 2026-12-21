/**
 * Teksty strony /pl/media/ zapisane dotąd wprost w komponencie src/components/pages/media/MediaView.tsx
 * (wstęp, nagłówki sekcji, krótki opis do artykułów, formularz zapytania prasowego). Historia, fact sheet,
 * pliki do pobrania, osoby i kamienie milowe są nadal w src/data/content/media.ts.
 * Wartości 1:1 z komponentu. Źródło dla tłumaczy: indoorplayconcept.com/pl/media/.
 */
export const mediaView = {
  intro: {
    kicker: "DLA MEDIÓW",
    title: "Media / Press Kit",
    lead: "Historia, logotypy, zdjęcia i kontakt. Wszystko, czego potrzebujesz do publikacji o Indoor Play Concept.",
  },
  historyHeading: "Historia Indoor Play Concept",
  shortDescription: {
    heading: "Krótki opis do artykułów",
    body: (
      <>
        <p>
          <strong>Indoor Play Concept</strong>&nbsp;to europejski producent nowoczesnych stref&nbsp;<em>soft play</em>.
          Projektujemy i produkujemy konstrukcje dopasowane do potrzeb inwestora, dbając o bezpieczeństwo, trwałość i
          maksymalny efekt wizualny. Nasze realizacje spełniają wymagania norm<strong>&nbsp;EN 1176/1177&nbsp;</strong>i
          są projektowane z myślą o przeznaczeniu dla centrów rozrywki
        </p>
        <p>
          Zapewniamy pełny proces – od audytu i koncepcji 3D z kosztorysem, przez produkcję elementów i montaż, aż po
          serwis oraz modernizacje istniejących obiektów. Wspieramy inwestorów w całej Europie, pomagając tworzyć
          miejsca, które przyciągają gości, budują społeczność i przynoszą realny zwrot z inwestycji.
        </p>
        <p>
          Wyróżnia nas podejście partnerskie, techniczne zaplecze i wieloletnie doświadczenie w realizacjach dla parków
          FEC, galerii handlowych, hoteli, kawiarni rodzinnych oraz przestrzeni edukacyjnych.
        </p>
      </>
    ),
  },
  factSheetHeading: "Fact sheet",
  downloads: {
    heading: "Logotypy i materiały",
    /** Przycisk pobrania paczki (pressKitUrl z media.ts). Literówka „perss” jak w oryginale. */
    kitButton: "Pobierz cały perss kit",
    note: "Wysokiej jakości pliki do druku i internetu.",
  },
  spokespeopleHeading: "Osoby do wypowiedzi",
  milestonesHeading: "Kamienie milowe",
  form: {
    heading: "Zapytanie prasowe",
    intro: "Napisz kilka zdań o materiale – wrócimy z odpowiedzią i niezbędnymi informacjami.",
    submit: "Wyślij Zapytanie",
    success: "Dziękujemy! Zapytanie zostało wysłane – odezwiemy się wkrótce.",
    fields: {
      name: { label: "Imię i nazwisko", placeholder: "Imię i nazwisko" },
      outlet: { label: "Redakcja / portal", placeholder: "Redakcja / portal" },
      email: { label: "E-mail", placeholder: "anna@example.com" },
      phone: { label: "Telefon", placeholder: "+48 123 123 123" },
      message: { label: "Temat materiału / pytania", placeholder: "Temat materiału / pytania" },
    },
    consent: "Wyrażam zgodę na kontakt w sprawie zapytania. Dane wykorzystamy wyłącznie do odpowiedzi.",
    note: <>Dla pilnych tematów prosimy o kontakt telefoniczny:&nbsp;+48 663 960 969</>,
  },
};
