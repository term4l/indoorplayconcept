/**
 * Teksty strony głównej /en/ (odpowiednik src/data/content/home-view.tsx). Źródło: https://indoorplayconcept.com/en/
 * Teksty 1:1 z oryginału en; znaczniki (strong/b) jak w HTML oryginału en (aranżacje i lead hero nie mają pogrubień
 * w en – w PL są). Linki do podstron podaje komponent z rejestru języka (pages[key].path).
 */
import type { ReactNode } from "react";
import type { ArrangementScale } from "@/data/content/home";

export type Arrangement = {
  scale: ArrangementScale;
  eyebrow: string;
  title: string;
  body: ReactNode;
  alt: string;
};

const arrangements: Arrangement[] = [
  {
    scale: "s",
    eyebrow: "small play areas",
    title: "Small spaces (30 to 100 m²)",
    alt: "",
    body: (
      <>
        <p>
          A compact play zone is a discreet add on that naturally attracts families with young children. Kids get a
          safe space to play, while parents can comfortably enjoy your offer in a restaurant, café, or any service
          venue. It is a simple, effective strategy: children play, parents stay longer, order more, and come back more
          often.
        </p>
        <p>
          On 30 to 100 m² you can create a modular, attractive zone that takes little space while still giving children
          movement and fun. It is an investment that works almost on its own: it increases dwell time, boosts sales,
          and attracts families with children, without needing a flagship attraction or heavy marketing.
        </p>
        <p>
          In this format, a play area is a business tool: it is not the venue’s main star, but it effectively supports
          revenue by giving families comfort and safety, and delivering a measurable return on investment for you.
        </p>
      </>
    ),
  },
  {
    scale: "m",
    eyebrow: "mid sized play areas",
    title: "Medium venues (100 to 700 m²)",
    alt: "",
    body: (
      <>
        <p>
          Structures at this scale can successfully operate as standalone entertainment venues, and they also work very
          well as part of a larger complex, generating revenue independently of other elements of the investment.
        </p>
        <p>
          With projects like this, it is worth planning an expansion strategy from the start so the venue remains
          attractive and keeps drawing guests instead of risking local “boredom.” Regularly adding new modules or
          attractions helps build customer loyalty and maintain high attendance.
        </p>
        <p>
          On 100 to 700 m², it is possible to design a wide range of sports and entertainment attractions, from active
          movement zones to themed areas. The final shape of the project depends mainly on the building height, but at
          this scale the limitations are much smaller than in smaller venues.
        </p>
        <p>
          Before choosing a location, make sure the building offers enough parking spaces, convenient access to public
          transport, and infrastructure that can efficiently handle a large number of guests.
        </p>
        <p>These are key factors that affect visitor comfort and therefore a stable, faster return on investment.</p>
      </>
    ),
  },
  {
    scale: "xl",
    eyebrow: "large play areas",
    title: "Large halls (700 to 2000+ m²)",
    alt: "",
    body: (
      <>
        <p>
          Large halls of 700 to 2000+ m² are nationwide scale investments that can become an icon of entertainment and
          prestige, attracting customers from a wide area and generating steady footfall.
        </p>
        <p>
          At the planning stage, it is necessary to create a master plan that includes an attractive mix of zones for
          children, teens, and adults, space for future expansion, and integration of modern management, queueing, and
          analytics systems.
        </p>
        <p>
          Facilities of this type require well planned traffic flow, high capacity, extensive back of house
          infrastructure, and top safety standards, ensuring smooth operations and guest comfort.
        </p>
        <p>
          At this scale, it is also crucial to address the building architecture already during design and plan
          functional spaces such as cloakrooms and locker areas for visitors, which significantly raises the service
          standard.
        </p>
        <p>
          To stand out from the competition, premium elements also matter: interactive attractions, refined scenography
          and design, a unique brand, and a complete customer experience supported by marketing strategy and a prestige
          event setting.
        </p>
      </>
    ),
  },
];

export const homeView = {
  hero: {
    /** Jedyny h1 strony (ukryty wizualnie nagłówek SEO). */
    title: "indoor playground manufacturer",
    kicker: "Realistic costs • Shared decisions • Achievable results",
    heading: (
      <>
        Indoor playground manufacturer
        <br /> Tailored solutions <br />
        for your business
      </>
    ),
    sub: "From cafés to large FEC parks",
    lead: (
      <>
        In our library you will find indoor soft play playground designs in various sizes. As an indoor playground
        manufacturer, we also create a play area concept tailored to your budget and space, and we present all costs
        transparently, option by option.
      </>
    ),
    cta: "Explore sample projects and their implementation costs",
  },
  projects: {
    eyebrow: "IPC indoor playground manufacturer, our projects",
    title: "Products and modules, we combine them into a cohesive indoor playground system",
    aside: "Decide what you need",
    /** Przycisk do strony „sale-zabaw-projekty-3d”. */
    cta: "Discover projects created by our designers",
  },
  arrangements: {
    title: "Sample arrangements, indoor playground manufacturer from micro spaces to large FECs",
    aside: "See how you can use your venue’s potential",
    carouselLabel: "Sample arrangements",
    /** Przycisk do katalogu z filtrem skali (?ipc_scale=…). */
    cta: "PROJECTS THAT FIT THIS SCALE",
    mediaLabel: "3D concept",
    items: arrangements,
  },
  process: {
    title: "Collaboration process",
    aside: "A clear path from audit to venue development, shared decisions and cost control at every stage",
    carouselLabel: "Collaboration process",
    ctaText: (
      <>Let’s start with a short call, after which you will receive an initial option with costs within 48 hours.</>
    ),
    /** Przycisk do strony „proces-wspolpracy” (w en brak strony – komponent pomija). */
    cta: "See the collaboration process",
  },
  faq: {
    title: "First diagnosis and options, then a shared decision",
    aside: "No cost surprises. Clear answers to the most common concerns",
    carouselLabel: "Most common questions",
    /** Przycisk do strony „faq”. */
    cta: "Find answers to your questions",
  },
  caseStudies: {
    eyebrow: "indoor playground manufacturer, our projects delivered",
    title: "Case Studies",
    before: {
      src: "/images/home/przed.webp",
      alt: "FEC Belgium, trampoline park modernization – before",
    },
    after: {
      src: "/images/home/po.webp",
      alt: "FEC Belgium, trampoline park modernization – after",
    },
    cardTitle: "FEC Belgium, trampoline park modernization",
    tags: "Safety • new zones • a more diverse offer",
    body: (
      <>
        <p>
          <strong>Investor goal</strong>: improve safety and increase the attractiveness of the trampoline park offer,
          which was partly arranged incorrectly. A lack of safe flooring and a limited number of attractions reduced
          visitor satisfaction and made it difficult to maintain a competitive edge.
        </p>
        <p>
          <strong>Our solution</strong>: we removed part of the existing trampolines and created two zones, one for the
          youngest children and one for older kids. We introduced Rugged Interactive interactive games for older kids
          and added a sports court with interactive add ons and an AirCourt by AirTrack Factory in the trampoline area.
        </p>
        <p>
          <strong>Business outcome</strong>: the venue gained a comprehensive, diversified offer for different age
          groups, increased visitor dwell time, and improved guest turnover. The modernization strengthened the FEC
          image as a safe and innovative place.
        </p>
      </>
    ),
    /** Przycisk do strony „kontakt”. */
    cta: "Let’s talk about a project like this with an indoor playground manufacturer",
  },
  testimonials: {
    title: "Customer reviews",
    aside: "Results matter more than declarations",
    carouselLabel: "Customer reviews",
  },
  magazine: {
    title: "Play Magazine / Inspiration / Knowledge / Tips",
    aside: "Be informed, a practical knowledge source about play areas from an indoor playground manufacturer",
    /** Przycisk do strony „play-magazine”. */
    cta: "See how to prepare for the investment",
  },
  about: {
    title: "About us",
    aside:
      "Indoor playground manufacturer and soft play zone provider. We design, produce, and install solutions that have a real impact on attendance, birthday bookings, and revenue",
    eyebrow: "Leader in the indoor playground/soft play industry",
    cardTitle: "Indoor Play Concept",
    body: (
      <>
        <p>
          We design spaces that work for your success. We combine engaging design with safe construction and measurable
          ROI. We start with a detailed audit and a 3D concept with a cost estimate, then we take full responsibility
          for every stage, from production, through installation, to opening the venue. As an indoor playground
          manufacturer, we keep the process clear and accountable.
        </p>
        <p>
          We do not end our cooperation on installation day, we support you after launch as well, offering service,
          consulting, and ongoing technical care. This gives you confidence that your play area stays modern and
          profitable for years.
        </p>
        <p>
          You invest not only in a project, but in a relationship where we are on the same side, from the first sketch
          to day to day support.
        </p>
      </>
    ),
    /** Przycisk do strony „o-nas”. */
    cta: "Learn who we are and how we work",
  },
  contact: {
    eyebrow: "Do you have a question about play areas?",
    title: "Do you have free space? Turn it into an investment with desired outcomes",
    lead: "Book a 30 minute call. We will identify priorities and advise which steps are worth taking first, together with an indoor playground manufacturer.",
  },
};
