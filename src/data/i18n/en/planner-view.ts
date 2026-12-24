/** IPC Planner 3D (en) – tłumaczenie z PL (src/data/content/planner-view.ts), 24.12.2026; strony nie było w oryginale. */
import type { PlannerViewContent } from "@/data/i18n/types";
import { pages } from "./pages";

export const plannerView: PlannerViewContent = {
  contactUrl: pages.kontakt!.path,
  heroTitle: "Design your own indoor playground in 3D",
  heroLead:
    "Design indoor playgrounds online without waiting for a first draft. In IPC Planner 3D you can also plan a trampoline park or a Ninja course and check approximate equipment prices.",
  openPlanner: "Go to the 3D configurator",
  howItWorks: "See how it works",
  startProject: "Start your project",
  watchYoutube: "Watch the tutorial on YouTube",
  introTitle: "Design your indoor playground, trampoline park or Ninja zone",
  introText:
    "Enter the dimensions of your premises, choose attractions and build your own layout in 2D or 3D. Check the approximate cost of equipment as you go and develop the design at your own pace.",
  introNote: "The design is an initial concept and requires technical verification before it is built.",
  previewAlt: "Laptop showing IPC Planner 3D with an indoor playground design",
  stepsEyebrow: "IT’S SIMPLE",
  stepsTitle: "A 3D indoor playground design in three steps",
  steps: [
    { title: "Enter the dimensions", text: "Enter the length, width and height of your premises." },
    { title: "Arrange the attractions", text: "Choose elements for an indoor playground, trampoline park or Ninja course." },
    { title: "Check the price", text: "View the design in 2D/3D and keep track of the approximate cost of equipment." },
  ],
  faqEyebrow: "INVESTORS’ QUESTIONS",
  faqTitle: "What is worth knowing before you start?",
  faqText: "You do not need a finished design or a set budget. Start with an idea, and discuss the details with IPC later.",
  faqCheck: "Designing indoor playgrounds, trampoline parks and Ninja courses — in one tool.",
  faq: [
    {
      q: "Do I need design skills?",
      a: "No. Start with the dimensions of the room, then add elements from the catalogue and check the layout in 2D and 3D.",
    },
    {
      q: "Do I need to know my budget?",
      a: "No. You can start designing without a set amount and check the approximate cost of the equipment you choose as you go.",
    },
    {
      q: "Is this the full price of opening a venue?",
      a: "No. The estimated prices in the Planner may not include all investment costs, such as fitting out the premises, transport, installation or acceptance inspections.",
    },
    {
      q: "What if I need help from IPC?",
      a: "You can start with your own concept and discuss it with IPC, or contact us directly.",
    },
  ],
  videoEyebrow: "IPC PLANNER 3D PRESENTATION",
  videoTitle: "See how IPC Planner 3D works",
  videoText:
    "We have prepared a tutorial video that shows step by step how easy it is to use IPC Planner 3D on your own. Thanks to its intuitive controls, you can design indoor playgrounds, trampoline parks and Ninja zones without specialist knowledge, arrange attractions freely, use 2D and 3D views and check approximate equipment prices as you go. Watch our video on YouTube and see how simple designing on your own can be with IPC Planner 3D.",
  videoLabel: "IPC Planner 3D presentation",
  videoUnsupported: "Your browser does not support video playback.",
  videoSoon: "Tutorial video coming soon",
  ctaTitle: "Do you have premises? Create your design.",
  ctaText: "Launch IPC Planner 3D, plan the layout of attractions and check the approximate cost of equipment.",
  needHelp: "I need help from IPC",
};
