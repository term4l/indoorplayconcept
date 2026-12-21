// Investor FAQ (/en/investor-faq/) – 1:1 z oryginału en.

export type FaqEntry = { question: string; answer: string };

export const faqIntro = [
  "Every new play-area investment starts with questions – about standards, documentation, the project process, and how best to prepare for opening.",
  "In this FAQ, we have gathered practical guidance from day-to-day work on soft play projects – from design and pricing to inspections, reviews, and commissioning.",
  "No marketing, just experience – to make it easier to plan each stage and avoid mistakes that can delay the opening of the facility.",
];

export const faqColumns: FaqEntry[][] = [
  [
    {
      question: "Where should you start when planning a new play area?",
      answer: "First, define the users’ age group, the floor area, and the room height. Based on this, we will propose a concept, an initial layout, and a budget.",
    },
    {
      question: "How long does a soft play project take?",
      answer: "On average 6 to 10 weeks: concept design 2 to 3 weeks, production 3 to 5 weeks, installation 3 to 14 days depending on the scale and site access.",
    },
    {
      question: "Do I need a finished architect’s design?",
      answer: "No. A floor plan with dimensions and heights is enough. Our design team will prepare the concept and installation drawings.",
    },
    {
      question: "What does the pricing process look like?",
      answer: "Based on the floor plans and a discussion of expectations, we prepare a cost estimate and a visualization.",
    },
    {
      question: "Which standards apply to building a play area?",
      answer: "We design and build all structures in accordance with EN 1176 and EN 1177 – the European safety standards for playground and recreational equipment.",
    },
    {
      question: "Are technical inspections required?",
      answer: "Yes. After installation is completed, each facility undergoes an initial inspection carried out by a certification body. After the EN 1176/EN 1177 compliance check, you receive a full set of documents for your insurer and your own records.",
    },
    {
      question: "What documents will I receive after installation?",
      answer: "An initial inspection report, material certificates, operating instructions, an inspection schedule, and as-built documentation in PDF format.",
    },
    {
      question: "Do you help with preparing the space?",
      answer: "Yes. Before installation, we provide guidelines for the floor, lighting, power outlets, and wall protection. This helps the installation run without downtime.",
    },
    {
      question: "What are the minimum room heights?",
      answer: "The recommended minimum is 300 cm. For lower rooms, we design a single-level layout without additional tiers.",
    },
    {
      question: "Can soft play be combined with a cafe or a parent zone?",
      answer: "Of course. We help plan an ergonomic layout – so the zones work well together visually and remain safe for children.",
    },
  ],
  [
    {
      question: "How does the warranty work?",
      answer: "As standard, we provide a 24-month warranty on the structure and upholstered components.",
    },
    {
      question: "Do you provide support after the facility opens?",
      answer: "Yes. We provide staff training, a daily inspection plan, and service support throughout the entire operating period.",
    },
    {
      question: "How should inspections be planned after opening?",
      answer: "We recommend an inspection every 6 or 12 months, depending on usage intensity.",
    },
    {
      question: "Can I order a concept design with no commitment?",
      answer: "Yes. We prepare a 2D concept along with pricing – only after approval do we move on to further design work.",
    },
    {
      question: "Do you deliver projects abroad?",
      answer: "Yes, we deliver, install, and service structures in all countries of the European Union.",
    },
    {
      question: "What are the indicative investment costs?",
      answer: "The cost depends primarily on the size and complexity of the project – the number of levels, the type of attractions, and the finish.",
    },
    {
      question: "Can I see installations in person?",
      answer: "Yes. You can visit selected soft play installations to see our structures and build quality in operating facilities.",
    },
    {
      question: "How do transport and installation work?",
      answer: "We deliver all elements ready for assembly. The IPC installation team carries out the installation.",
    },
    {
      question: "Do you help promote a new facility?",
      answer: "Yes, we can provide photo and video materials from the installation or help prepare materials for the opening.",
    },
    {
      question: "What happens after opening?",
      answer: "We support you in the first months – reminders about inspections, access to service, and the option to upgrade as the zone evolves.",
    },
  ],
];
