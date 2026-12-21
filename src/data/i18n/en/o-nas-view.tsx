/**
 * Teksty strony /en/about-us/ (odpowiednik src/data/content/o-nas-view.tsx).
 * Źródło: https://indoorplayconcept.com/en/about-us/ (teksty 1:1; pogrubienia jak w HTML oryginału en).
 */
import type { ReactNode } from "react";

export type IconBoxIcon = "puzzle" | "cog" | "users";

const boxes: { icon: IconBoxIcon; body: ReactNode }[] = [
  {
    icon: "puzzle",
    body: (
      <>
        <b>Indoor Play Concept </b>is a family business founded on a simple belief: any space can be exceptional when
        approached with care and attention. We treat every project individually, listening closely to the investor’s
        vision, because we believe that conversation and understanding needs are the key to a strong design. We never
        promise the impossible. We prefer to be honest, even if it means taking the more challenging route. For us,
        keeping our word, quality, and on time delivery are three values we never compromise.
      </>
    ),
  },
  {
    icon: "cog",
    body: (
      <>
        We <b>design, manufacture, and install </b>indoor soft play areas. Everything we create is made by us in
        Poland, from concept to finished module. We do not take shortcuts, and we do not use materials of unknown
        origin. We believe safety and durability are not add ons, they are the foundation. We have delivered many
        different projects, from small corners to large zones, but each one matters equally to us. Regardless of scale,
        every client is treated equally, because respect in collaboration does not depend on project size.
      </>
    ),
  },
  {
    icon: "users",
    body: (
      <>
        Over the years we have learned that in this industry, you cannot stand still. That is why we keep improving: we
        learn, test new solutions, refine processes, and look for better ways to combine safety, aesthetics, and
        functionality. Our motto is to always leave a positive impression. The kind that needs no explanation, and
        simply leaves peace of mind and satisfaction with a job done properly. We consider a project complete only when
        the client has full documentation, certification, and confidence that they can rely on us. In reality, we know
        cooperation never truly ends, because strong relationships always lead to the next shared story.
      </>
    ),
  },
];

export const oNasView = {
  intro: {
    kicker: "About us",
    title: "Meet Indoor Play Concept",
    lead: "We create safe, innovative, and reliable play areas. Learn more about our mission, values, and team.",
  },
  whoWeAre: {
    heading: "Who are we?",
    boxes,
  },
  mission: { heading: "Our mission" },
  why: { heading: "Why choose IPC?" },
  offer: { heading: "What we offer" },
  safety: { heading: "Safety and quality" },
  team: {
    eyebrow: "TEAM",
    heading: "The people behind Indoor Play Concept",
    /** Atrybut title zdjęcia zespołu (jak w WordPressie). */
    imageTitle: "Indoor Play Concept Team (1)",
  },
  founder: {
    eyebrow: "FOUNDER",
    heading: "Rafał Nowicki",
    imageTitle: "Rafał Nowicki",
  },
  cta: {
    heading: "Let’s talk about your idea",
    text: "If you are thinking about creating or modernizing a play area, simply get in touch. We will gladly discuss the options, suggest where to start, and think together about what makes the most sense for your venue. No obligations, but with full commitment and practical expertise.",
    /** Przycisk do strony „kontakt”. */
    button: "Schedule a call",
  },
};
