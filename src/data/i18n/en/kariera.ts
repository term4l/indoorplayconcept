// Career (/en/career/) – 1:1 z oryginału en.
import { pages } from "./pages";

export type CareerTile = { title: string; text: string };

export type JobOffer = {
  title: string;
  type: string;
  columns: { title: string; items: string[] }[];
  note: string;
};

export const careerHero = {
  kicker: "Career",
  title: "Join Indoor Play Concept",
  lead: "We design and build indoor playgrounds. We are looking for people who want to combine aesthetics with safety and have a real impact on the final product.",
  image: "/images/kariera/hero.webp",
};

export const whyUs: CareerTile[] = [
  {
    title: "Real impact",
    text: "Every team, from design through customer support to installation, contributes to the final outcome delivered to the investor.",
  },
  {
    title: "Teamwork",
    text: "We focus on collaboration and fast information flow. We make decisions together, and every voice matters.",
  },
  {
    title: "Growth and stability",
    text: "We offer training, clear standards, and stable cooperation conditions that help you grow in your specialization.",
  },
];

export const recruitmentSteps: CareerTile[] = [
  { title: "1) Application", text: "Send your CV or portfolio and a few lines about yourself." },
  { title: "2) Short call", text: "30 minutes online about your experience and how you work." },
  { title: "3) Mini task", text: "A small technical and creative case." },
];

const CLOSING_NOTE = "If you want to work in a team that builds creative and safe spaces for children, send your application.";

const customerServiceRequirements = (language: string) => [
  `Fluent ${language} (spoken and written).`,
  "Conversational English is a plus.",
  "Ability to communicate clearly and professionally.",
  "Good work organization and attention to detail.",
  "Customer service experience will be an additional advantage.",
];

const customerServiceOffer = [
  "Stable employment and growth in the B2B sector.",
  "Onboarding training and team support.",
  "Hybrid work option.",
  "Attractive cooperation terms and project bonuses.",
  "Daily contact with international clients.",
];

export const jobOffers: JobOffer[] = [
  {
    title: "3D Designer (playgrounds)",
    type: "Full time",
    columns: [
      {
        title: "Responsibilities",
        items: [
          "Model 3D concepts and layouts for play zones.",
          "Prepare technical drawings and bills of materials.",
          "Select materials and colors in line with the company library.",
          "Cooperate with production and installation during implementation.",
          "Verify solutions for safety compliance.",
        ],
      },
      {
        title: "Requirements",
        items: [
          "Experience in 3D modeling.",
          "Ability to read and create 2D documentation.",
          "A strong sense of aesthetics and spatial design.",
          "Conversational English, French, Dutch, or German (one is enough).",
          "Nice to have: knowledge of industry standards (e.g., EN 1176), working with colors without phototextures.",
          "Accuracy, punctuality, teamwork.",
        ],
      },
      {
        title: "We offer",
        items: [
          "Stable cooperation and real impact on the product.",
          "Work equipment and software.",
          "Support from an experienced team and fast feedback.",
          "A budget for development and training.",
          "Flexible hours in a hybrid model.",
        ],
      },
    ],
    note: "Apply if you have a portfolio showing spatial layouts (not only products). A Behance, Drive, or GitLab link is welcome.",
  },
  {
    title: "Customer Support Specialist (Dutch)",
    type: "Full time",
    columns: [
      {
        title: "Responsibilities",
        items: [
          "Email and phone contact with clients from Belgium and the Netherlands.",
          "Support investors at the inquiry, brief, and offer stages.",
          "Coordinate simple administrative tasks and documentation.",
          "Work closely with the design team and installation team.",
          "Build positive, long term client relationships.",
        ],
      },
      { title: "Requirements", items: customerServiceRequirements("Dutch") },
      { title: "We offer", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Customer Support Specialist (German)",
    type: "Full time",
    columns: [
      {
        title: "Responsibilities",
        items: [
          "Email and phone contact with clients from Germany and Austria.",
          "Support investors at the inquiry and offer preparation stages.",
          "Coordinate simple administrative tasks and documentation.",
          "Work closely with the design team and logistics.",
          "Build positive, long term client relationships.",
        ],
      },
      { title: "Requirements", items: customerServiceRequirements("German") },
      { title: "We offer", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Customer Support Specialist (French)",
    type: "Full time",
    columns: [
      {
        title: "Responsibilities",
        items: [
          "Email and phone contact with clients from France and Belgium.",
          "Support investors in preparing inquiries and offers.",
          "Coordinate ongoing administrative matters.",
          "Work closely with the design and installation teams.",
          "Build relationships and provide care for French speaking clients.",
        ],
      },
      {
        title: "Requirements",
        items: [
          "Fluent French (spoken and written).",
          "Conversational English or Polish is a plus.",
          "High personal culture and ease in building rapport.",
          "Good work organization and independence.",
          "Customer service experience will be an additional advantage.",
        ],
      },
      {
        title: "We offer",
        items: [
          "Stable employment in a growing company.",
          "Onboarding training and ongoing team support.",
          "Remote or hybrid work option.",
          "Attractive salary and performance based bonuses.",
          "Work in an international environment.",
        ],
      },
    ],
    note: CLOSING_NOTE,
  },
];

/** Przyciski „Apply now” prowadzą w oryginale do /en/contact/. */
export const APPLY_HREF = pages.kontakt!.path;
