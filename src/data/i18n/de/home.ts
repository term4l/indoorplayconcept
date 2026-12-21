/** Startseite (/de/) – Daten der Abschnitte 1:1 aus indoorplayconcept.com/de/ (WordPress/Elementor). */

import { posts } from "@/data/i18n/de/magazine";
import { projects as projects3d, type Project } from "@/data/i18n/de/sale-zabaw-projekty-3d";
import type { PageKey } from "@/data/pages";
import { pages } from "./pages";

export const heroImage = "/images/home/hero.webp";
export const heroVideo = "/video/animacja-hero.mp4";

/* ---------- Projekte (Plugin IPC Projects im Slider-Modus) ---------- */

// Projekte, die nicht auf der ersten Seite des Katalogs „3D-Projekte“ stehen (Kartendaten wie im de-Katalog:
// die Karten werden im Original per AJAX nachgeladen und stehen nicht im statischen HTML).
const extraProjects: Project[] = [
  {
    id: "3530",
    title: "Indoor-Spielplatz im Fitnessstudio",
    code: "PM-PA007",
    image: "/images/sale-zabaw-projekty-3d/pm-pa007.webp",
    category: "soft-play",
    description:
      "Der Indoor-Spielplatz im Fitnessstudio – Unterwasserwelt – ist eine kompakte Spielzone für jüngere und ältere Kinder, die speziell für Fitnessclubs und Fitnessstudios konzipiert wurde. Die Lösung ermöglicht Eltern ein komfortables…",
    price: "15 677,00 €",
    length: 7.32,
    width: 3.66,
    height: 3.5,
    age: "Alter:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-podwodny-swiat-w-silowni"]!.path,
  },
  {
    id: "3500",
    title: "Indoor-Spielplatz im Restaurant",
    code: "PM-PA004",
    image: "/images/sale-zabaw-projekty-3d/pm-pa004.webp",
    category: "soft-play",
    description:
      "Der „Kinderwelt“-Indoor-Spielplatz ist ein Beispielkonzept, das wir vorgeschlagen haben und das sich ideal als Indoor-Spielplatz im Restaurant eignet. Das führt zu einem gezielten Anstieg der Besuche von Familien mit Kindern.",
    price: "18 883,00 €",
    length: 7.32,
    width: 4.88,
    height: 3,
    age: "Alter:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-dzieciecy-swiat-w-restauracji"]!.path,
  },
  {
    id: "3513",
    title: "Indoor-Spielplatz in einer Bowlingbahn",
    code: "PM-PA005",
    image: "/images/sale-zabaw-projekty-3d/pm-pa005.webp",
    category: "soft-play",
    description:
      "Ein Indoor-Spielplatz in einer Bowlingbahn ist eine mehrstöckige Konstruktion mit weicher Polsterung, die für Bowlingbahnen und Freizeiteinrichtungen konzipiert wurde – überall dort, wo die jüngsten Kinder während des Wartens oder…",
    price: "19 982,00 €",
    length: 7.32,
    width: 6.1,
    height: 3,
    age: "Alter:3+",
    badges: [],
    fullDescUrl: pages["malpi-gaj-w-kregielni-niebieska-zabawa"]!.path,
  },
  {
    id: "3333",
    title: "Indoor-Spielplatz im Hotel",
    code: "PM-PA001",
    image: "/images/sale-zabaw-projekty-3d/pm-pa001.webp",
    category: "soft-play",
    description:
      "Ein Indoor-Spielplatz im Hotel ist ein farbenfroher, mehrstöckiger Spielbereich, der als separater Hotelraum konzipiert und für Kinder unterschiedlichen Alters vorgesehen ist. Das Konzept verbindet eine Zone mit einer umfangreichen Spielkonstruktion…",
    price: "22 673,00 €",
    length: 6.1,
    width: 8.54,
    height: 3,
    age: "Alter:4+",
    badges: [],
    fullDescUrl: pages["wewnetrzny-plac-zabaw-w-hotelu"]!.path,
  },
];

// Alle 13 Produkte (9 aus dem WP-Slider + 4 nur aus dem Katalog), vom günstigsten – Reihenfolge wie in der PL-Version.
const HOME_PROJECT_CODES = [
  "PM-PA011",
  "PM-PA007",
  "PM-PA004",
  "PM-PA005",
  "PM-PA001",
  "PS-PA002",
  "PS-PA004",
  "PD-PA001",
  "PS-PA017",
  "PS-PA001",
  "PS-PA007",
  "PD-PA002",
  "PD-PA003",
];

const byCode = new Map([...projects3d, ...extraProjects].map((p) => [p.code, p]));

export const homeProjects: Project[] = HOME_PROJECT_CODES.map((code) => byCode.get(code)).filter(
  (p): p is Project => Boolean(p),
);

/* ---------- Beispielhafte Umsetzungen ---------- */

export type ArrangementScale = "s" | "m" | "xl";

export const arrangementImages: Record<ArrangementScale, string> = {
  s: "/images/home/aranzacja-s.webp",
  m: "/images/home/aranzacja-m.webp",
  xl: "/images/home/aranzacja-xl.webp",
};

/* ---------- Zusammenarbeitsprozess ---------- */

export type StepIcon = "chart" | "ruler" | "handshake" | "box" | "wrench" | "rocket";

export const steps: { label: string; title: string; text: string; icon: StepIcon }[] = [
  {
    label: "Schritt 1",
    title: "Audit und Geschäftsziele",
    text: "Schnelle Analyse des Standorts und der Prioritäten. Innerhalb von 48 Stunden sind erste Zahlen und Empfehlungen möglich, passend für Hotel, FEC, Einkaufszentrum, Restaurant oder einen anderen Standort. Als Hersteller von Indoor-Spielplätzen liefern wir früh belastbare Orientierung für die nächsten Schritte.",
    icon: "chart",
  },
  {
    label: "Schritt 2",
    title: "3D-Konzept und Varianten",
    text: "Wir präsentieren Varianten in unterschiedlichen Größen und Budgets nach Ihren Vorgaben. Klar und nachvollziehbar: welchen Nutzen ein Gebäude-Upgrade bringt, wo Einsparungen möglich sind, wie sich das auf Gästebewertungen auswirkt und welche Lösungen zukunftssicher sind.",
    icon: "ruler",
  },
  {
    label: "Schritt 3",
    title: "Transparente Preisgestaltung und Zeitplan",
    text: "Detaillierter Kostenplan ohne versteckte Positionen. Option zur Etappierung der Investition (zum Beispiel Softplay jetzt, Trampoline später). Absicherungen und klare Fristen im Vertrag.",
    icon: "handshake",
  },
  {
    label: "Schritt 4",
    title: "Produktion und Qualitätskontrolle",
    text: "Volle Verantwortung auf unserer Seite: Materialien, Tests, Normkonformität. Status-Updates zum Fortschritt und Produktionsfotos auf Wunsch.",
    icon: "box",
  },
  {
    label: "Schritt 5",
    title: "Montage, Abnahme und Schulung",
    text: "Wir koordinieren Transport und Montage. Abnahme, Sicherheitszertifikate, Dokumentation und Schulung des Personals.",
    icon: "wrench",
  },
  {
    label: "Schritt 6",
    title: "Support und Weiterentwicklung des Standorts",
    text: "Service, Modernisierungen und neue Module. Wir schlagen proaktiv Updates nach Marktstandard vor, damit der Standort dauerhaft attraktiv und profitabel bleibt. Als Hersteller von Indoor-Spielplätzen unterstützen wir auch nach der Eröffnung langfristig.",
    icon: "rocket",
  },
];

/* ---------- FAQ ---------- */

export const faq: { question: string; answer: string }[] = [
  {
    question: "Rechnet sich die Investition schnell?",
    answer:
      "Bereits im Audit unterstützen wir Sie bei ROI-Berechnungen und liefern Varianten. Sie entscheiden auf Basis von Zahlen, nicht von Annahmen. Ein Hersteller von Indoor-Spielplätzen kann die Rentabilität durch passende Flächenlogik und Angebotsmix deutlich beeinflussen.",
  },
  {
    question: "Wie behalte ich die Kosten unter Kontrolle?",
    answer: "Die Preisgestaltung ist transparent, ohne versteckte Gebühren. Der Vertrag fixiert Preisänderungen, und Servicebedingungen definieren wir im Voraus.",
  },
  {
    question: "Stört die Montage den laufenden Betrieb?",
    answer:
      "Wir stimmen realistische Montagefenster mit Ihnen ab und planen den Transport so, dass Ihr Tagesgeschäft nicht beeinträchtigt wird. Die Montage schließen wir so schnell wie möglich ab.",
  },
  {
    question: "Wie ist das mit Sicherheit und Normen?",
    answer: "Jedes Projekt erfüllt die Normen EN 1176/1177 und enthält die vollständige Dokumentation für die Abnahme.",
  },
  {
    question: "Wie sieht die Unterstützung nach der Eröffnung aus?",
    answer:
      "Nach der Montage bieten wir Service, Modernisierungen und die Möglichkeit zur Erweiterung der Konstruktion. So bleibt Ihre Investition sicher, modern und bereit für weiteres Wachstum.",
  },
  {
    question: "Was, wenn ich wenig Platz oder ein begrenztes Budget habe?",
    answer:
      "Wir planen Module ab 30 m² und bieten eine Option zur Etappierung der Investition. Selbst eine kleine Zone kann zu Ihrem Geschäftsvorteil werden. Als Hersteller von Indoor-Spielplätzen achten wir dabei besonders auf Effizienz pro Quadratmeter.",
  },
];

/* ---------- Kundenstimmen ---------- */

export const testimonials: { quote: string; author: string }[] = [
  {
    quote:
      "„Die Zusammenarbeit mit Indoor Play Concept hat unseren Standort komplett verändert. Das Team ging professionell an die Aufgabe heran und verstand von Anfang an unsere Bedürfnisse sowie die Probleme des bisherigen Parklayouts. Durch die Modernisierung gewannen wir neue, sichere und attraktive Zonen für jüngere und ältere Kinder. Die interaktiven Spiele und das elektronische Sportfeld ziehen Kunden an und sorgen dafür, dass Gäste mehr Zeit bei uns verbringen. Das hat nicht nur die Zufriedenheit der Besucher verbessert, sondern auch unsere Wettbewerbsfähigkeit am Markt deutlich erhöht. Indoor Play Concept ist ein Partner, der Sicherheit, moderne Lösungen und einen geschäftsorientierten Investitionsansatz wirklich verbinden kann.“",
    author: "Maxence, FEC-Inhaber",
  },
  {
    quote:
      "„Die Entscheidung, mit Indoor Play Concept eine Kinderecke einzurichten, war ein Volltreffer. Dank dieser Lösung haben unsere jüngsten Gäste einen sicheren und spannenden Ort zum Spielen, während Eltern ihr Essen in Ruhe genießen können. Wir stellten einen deutlichen Anstieg der Familienbesuche und eine längere Verweildauer an den Tischen fest. Das IPC-Team arbeitete effizient und professionell, von der Planung bis zur Montage. Das ist eine Investition, die nicht nur den Komfort der Kunden verbessert hat, sondern sich auch spürbar in das Wachstum unseres Unternehmens übersetzt hat.“",
    author: "Maciek, Restaurantinhaber",
  },
  {
    quote:
      "„Indoor Play Concept hat für uns einen gemütlichen Kinder-Spielbereich in einem separaten Raum neben unserem laufenden Hochzeitssaal geschaffen. Diese Lösung erwies sich als großer Vorteil für unser Hotel: Eltern können die Feier genießen, und Kinder haben einen sicheren, modernen und attraktiven Raum zum Spielen. Die Gäste sind begeistert, und wir haben festgestellt, dass sie unseren Standort immer häufiger gerade wegen dieses Mehrwerts wählen. Die Professionalität des Teams, die Liebe zum Detail und das vollständige Verständnis der Anforderungen der Hotellerie machen es uns leicht, Indoor Play Concept als Partner für solche Lösungen uneingeschränkt zu empfehlen.“",
    author: "Marta, Hotelinhaberin",
  },
];

/* ---------- Play Magazine (6 neueste Beiträge, Vorschaubilder in voller Größe) ---------- */

const magazineImages: Record<string, { src: string; width: number; height: number }> = {
  "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze": { src: "/images/play-magazine/soft-play.webp", width: 1600, height: 1200 },
  "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie": {
    src: "/images/play-magazine/zespol-indoor-play-concept.webp",
    width: 1709,
    height: 961,
  },
  "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego": {
    src: "/images/serwis-sal-zabaw/hero.webp",
    width: 1920,
    height: 1080,
  },
  "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i": {
    src: "/images/przebudowa/hero.webp",
    width: 1920,
    height: 1080,
  },
  "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow": {
    src: "/images/play-magazine/marketing-sali-zabaw.avif",
    width: 2400,
    height: 1597,
  },
  "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy": { src: "/images/sale-zabaw-projekty-3d/hero.webp", width: 2560, height: 1440 },
};

export const magazinePosts = posts.slice(0, 6).map((p) => ({
  href: pages[p.slug as PageKey]?.path ?? `/de/`,
  title: p.title,
  image: magazineImages[p.slug] ?? { src: p.image.src, width: p.image.width, height: p.image.height },
}));

/* ---------- Über uns ---------- */

// Vollständige Datei aus der WP-Bibliothek (uploads/2025/12/Indoor-Play-Concept-Team2.webp), zugeschnitten wie in der PL-Version.
export const aboutImage = {
  src: "/images/home/zespol-indoor-play-concept.webp",
  alt: "Indoor Play Concept Team2",
};

export const aboutChecks = [
  "Konformität mit EN 1176/1177 und Unterstützung bei der Abnahme.",
  "Varianten und ein transparenter Kostenumfang, Entscheidungen auf Basis von Zahlen.",
  "Modulare Systeme, einfache Wartung und Verfügbarkeit von Ersatzteilen.",
];

export const aboutStats: { value: string; label: string }[] = [
  { value: "150+", label: "installierte Standorte" },
  { value: "6 bis 10 Wochen", label: "typische Umsetzungszeit" },
  { value: "9.1", label: "NPS" },
  { value: "2 Jahre", label: "Garantie" },
];

/* ---------- Kontakt ---------- */

// Animierte Überschrift (Elementor „animated headline“, Schreibeffekt) – aufeinanderfolgende Phrasen.
export const headlinePhrases = [
  "Projekte, die auf Ihre Fläche zugeschnitten sind",
  "Transparente und wettbewerbsfähige Preise",
  "Volle Kontrolle über Ihr Investitionsbudget",
  "Ihre Strategie, unsere Priorität!",
  "Zertifizierte Materialien von höchster Qualität",
  "Sichere Konstruktionen nach europäischen Normen",
  "Produktion in Europa, ein Qualitätsversprechen",
];

export type ContactBoxIcon = "phone" | "whatsapp" | "marker" | "envelope";

export const contactBoxes: { icon: ContactBoxIcon; label: string; href: string }[] = [
  { icon: "phone", label: "+48 663 960 969", href: "tel:+48663960969" },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0",
  },
  { icon: "marker", label: "Stalowa Wola", href: "https://share.google/9LLCg0JqwqbVulE1v" },
  { icon: "envelope", label: "HELLO@INDOORPLAYCONCEPT.COM", href: "mailto:HELLO@INDOORPLAYCONCEPT.COM" },
];

export const mapEmbed = {
  src: "https://maps.google.com/maps?q=Aleje%20Jana%20Paw%C5%82a%20II%2013%2F220A%2C%2037-450%20Stalowa%20Wola%2C%20Indoor%20Play%20Concept&t=m&z=17&output=embed&iwloc=near",
  title: "Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Indoor Play Concept",
};
