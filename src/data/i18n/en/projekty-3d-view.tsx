/**
 * Teksty strony /en/playrooms-3d-designs/ i katalogu projektów (odpowiednik src/data/content/projekty-3d-view.tsx).
 * Źródło: https://indoorplayconcept.com/en/playrooms-3d-designs/ (oraz karty/okna katalogu na stronie głównej en).
 * Teksty 1:1 z oryginału en; etykiety, których oryginał nie ma, to propozycje (uwagi/braki/en-widoki.md).
 */
import type { PageKey } from "@/data/pages";
import type { CatalogLabels } from "@/data/content/projekty-3d-view";

/** Linki-przyciski obok „Read more” – klucz strony z rejestru (adres z pages[key].path). */
const links: { page: PageKey; label: string }[] = [{ page: "montaz-sal-zabaw", label: "How installation works" }];

export const projekty3dView = {
  hero: {
    image: "/images/sale-zabaw-projekty-3d/hero.webp",
    kicker: "playrooms: CHOOSE WISELY",
    title: "Playrooms 3D Projects",
    lead: "Ready-made concepts for indoor playgrounds, created with investors in mind. Choose a design that we will adapt or redesign to fit your space and budget, with full support at every stage.",
    cta: "View Projects",
  },
  readMore: { more: "Read more", less: "Show less" },
  links,
  /** aria-label sekcji z katalogiem. */
  catalogAria: "3D Projects",
  description: (
    <>
      <div role="heading" aria-level={2} data-title="">
        How we create our 3D designs for indoor playgrounds
      </div>
      <p>
        Every design that appears in this section is the result of dozens of hours of work, conversations, and
        experience gained from many implementations. We do not create random visuals - we design indoor playgrounds so
        that each layout provides a solid base for further adaptation to a specific space, budget, and the investor’s
        expectations.
      </p>
      <div role="heading" aria-level={2}>
        From idea to concept
      </div>
      <p>
        We begin the design process by understanding where the playground will be built and who will use it. Investors
        often come to us with a general vision - they want to create indoor playgrounds that attract families, engage
        children, and stand out from the competition. Our task is to turn these assumptions into a specific space that
        is functional, safe, and visually appealing.
      </p>
      <p>
        We work in a 3D environment that makes it possible to realistically see proportions, heights, and transitions
        between elements. Thanks to this, the investor gets a complete picture of what their future facility will look
        like and how the indoor playgrounds will function inside it.
      </p>
      <div role="heading" aria-level={2}>
        Safety and standards come first
      </div>
      <p>
        All our indoor playground projects are created in accordance with EN 1176 / EN 1177 standards, which regulate
        the safety of playground equipment and impact-absorbing surfaces. This is not an add-on, it is the starting
        point. Every module, height, and distance is designed to meet safety requirements without limiting the
        creativity of the concept.
      </p>
      <p>
        Indoor playgrounds are spaces that must operate continuously for years. That is why, when designing, we focus
        not only on appearance, but also on material durability, fixing methods, and the ease of possible expansion. Our
        production experience allows us, already at the concept stage, to anticipate potential installation challenges
        and eliminate them in advance.
      </p>
      <div role="heading" aria-level={2}>
        Who our ready-made concepts are for
      </div>
      <p>
        The “3D Projects” section was created for investors who want to see what is possible before moving on to a
        fully individual design. It is an inspiration base for:
      </p>
      <ul>
        <li>owners of shopping centers and hotels, as well as people who run indoor playgrounds,</li>
        <li>operators of amusement parks and recreational zones,</li>
        <li>developers looking for added value for family-focused investments,</li>
        <li>and architects who need ready-made concepts for their interior projects.</li>
      </ul>
      <p>
        Simply choose the design that best matches the character of the facility, and we will adapt it to the
        dimensions, room height, budget, and the target age group of users. We can also expand the concept by adding
        interactive light elements, sensory modules, or relaxation areas for parents.
      </p>
      <div role="heading" aria-level={2}>
        Why it is worth starting with a ready-made design
      </div>
      <p>
        Ready-made 3D designs save time and help you move quickly from inspiration to a real quotation. For the
        investor, it is concrete value: dimensions, visualization, a base price, and the option to customize. For us, it
        is a starting point we can further develop without creating everything from scratch.
      </p>
      <p>
        Importantly, every indoor playground design is prepared at real scale and ready for further technical
        development. This makes it possible to precisely estimate how much space is needed to achieve an optimal balance
        of play and safety. It is also an excellent base for talks with contractors or interior designers.
      </p>
      <p>
        By choosing a design from our indoor playgrounds database, you gain not only a concept, but also the support of
        a team that knows every construction detail. We will advise you on how to place zones, where to plan entrances,
        and how to solve acoustics and lighting. For us, this is everyday work, for you, a guarantee that the investment
        will be well thought out.
      </p>
      <div role="heading" aria-level={2}>
        Our approach to design
      </div>
      <p>
        We are not a large team where the client becomes just a number. Thanks to this, we can approach every project
        personally, with attention, respect, and time that is often missing in larger structures. Every playground we
        design is the result of dialogue, observation, and joint thinking about the space.
      </p>
      <p>
        We strive for every design to have something unique: a detail, color scheme, or layout that stays in memory. We
        want the play space to be not only attractive, but also to bring value: to develop, integrate, and give
        children real joy of movement. Because it is from these emotions that the most lasting effect is born.
      </p>
      <div role="heading" aria-level={2}>
        Trust experience
      </div>
      <p>
        Indoor Play Concept is a team that has been creating indoor playgrounds for years. We combine aesthetics with
        engineering and real production experience. That is why every design you see on this page can be built. It is
        not just a visualization, but a real proposal ready to be implemented.
      </p>
      <p>
        Whether you are looking for a compact play zone for a small venue or an extensive modular system for a large
        entertainment center, we start with a conversation. We begin by understanding what emotions you want to create
        for your guests. The rest is a matter of experience, passion, and consistency in pursuing quality.
      </p>
      <p>
        Every project is a story for us, and the best stories are created when there is a person behind the concept,
        not just a computer. We invite you to explore our projects, which we add every week, and to talk about your
        idea.
      </p>
    </>
  ),
  catalog: {
    dims: { length: "Length (L)", width: "Width (W)", height: "Height (H)" },
    sorts: { default: "Default", sizeAsc: "Size ↑", sizeDesc: "Size ↓" },
    quickFilter: "Quick filter",
    reset: "RESET",
    searchAria: "Search projects",
    searchPlaceholder: "phrase, e.g. interactive, themed, …",
    scale: "Scale {k}",
    results: "Results: {shown} / {total}",
    compare: "Compare",
    remove: "Remove",
    clear: "Clear",
    empty: "No results.",
    showMore: "Show more ({n})",
    openCompare: "Open comparison",
    maxCompare: "Maximum 5 items.",
    prevProjects: "Previous projects",
    nextProjects: "Next projects",
    range: { label: "Range", left: "Left handle", right: "Right handle", from: "from", to: "to" },
    modalClose: "Close",
    card: {
      preview: "Preview: {title}",
      compare: "Compare",
      copyLink: "Copy project link",
      copyPrompt: "Copy link:",
      from: "from {price}",
      dims: "Dimensions: {dims}",
      project: "Project:",
    },
    product: {
      label: "Project preview",
      category: "Category: {category}",
      dims: "Dimensions: {dims}",
      priceLabel: "Set price",
      from: "from",
      priceNote: "Price includes production and delivery of the base layout. Installation and expansions after an audit.",
      fullDescription: "See full description →",
      ask: "Ask about this project →",
    },
    comparison: {
      label: "Comparison",
      title: "Comparison",
      empty: "No items to compare.",
      category: "Category:",
      dims: "Dimensions:",
      tags: "Tags:",
      preview: "Preview",
      remove: "Remove",
      askSelected: "Ask about selected projects →",
      close: "Close",
    },
    inquiry: {
      single: "Project inquiry",
      selected: "Inquiry about selected projects",
      dims: "Dimensions: {dims}",
      submit: "Send inquiry →",
      success: "Thank you for your inquiry. We have received your message. We will contact you as soon as possible.",
      message: { label: "Message", placeholder: "Describe the location, timeline, additional needs" },
      name: { label: "Full name", placeholder: "Full name" },
      email: { label: "Email address", placeholder: "Email address" },
      phone: { label: "Phone number", placeholder: "Phone number" },
      location: { label: "City / country", placeholder: "City / country" },
      cancel: "Cancel",
    },
  } satisfies CatalogLabels,
};
