/**
 * Cała treść strony /en/collaboration/ (odpowiednik src/data/content/dostawcy-view.tsx).
 * Źródło: https://indoorplayconcept.com/en/collaboration/ (teksty 1:1; w oryginale en h1 „Collaboration” = kicker).
 */
import type { DostawcyCard, DostawcyTextField } from "@/data/content/dostawcy-view";

export const dostawcyView = {
  intro: {
    kicker: "Collaboration",
    title: "Become our supplier",
    lead: "We are looking for manufacturing partners who take quality, safety, and on-time delivery as seriously as we do.",
    image: "/images/dostawcy/hero.webp",
  },
  why: {
    heading: "Why work with us",
    items: [
      {
        title: "Consistent demand",
        text: "We deliver projects for investors in Poland and across the EU. We are looking for proven suppliers of components for indoor playgrounds.",
      },
      {
        title: "Clear standards",
        text: "We work based on standards and checklists (including EN 1176), which makes cooperation predictable.",
      },
      {
        title: "Partnership approach",
        text: "We look for solutions across the industry. If your product brings real value to the investor, we will be happy to implement it.",
      },
    ] satisfies DostawcyCard[],
  },
  steps: {
    heading: "How the cooperation works",
    items: [
      {
        title: "1) Submission",
        text: "Send us information about your company, production capabilities, and certifications. Add photos or a portfolio.",
      },
      {
        title: "2) Verification",
        text: "We verify compliance with requirements (materials, tolerances, design, standards, lead time, MOQ).",
      },
      {
        title: "3) Pilot",
        text: "We start with a small batch or samples. When quality and deadlines are met, we add you to our list of regular suppliers.",
      },
    ] satisfies DostawcyCard[],
  },
  invite: {
    heading: "Invitation for manufacturers and suppliers",
    title: "Do you manufacture solutions that can add value?",
    text: "If you believe your products or components meet high quality and safety standards and help improve the durability, ergonomics, or aesthetics of our projects, please present your offer to us. We are interested in, among others:",
    interests: [
      "structural components and fasteners,",
      "foams, fabrics, nets,",
      "components made of plastics, rubber, plywood, steel, and aluminum,",
      "lighting, interactive modules, sensory modules,",
      "coatings, finishes, installation accessories.",
      "attractions that we may consider valuable for our projects.",
    ],
  },
  form: {
    heading: "Supplier submission",
    submit: "Send inquiry",
    success: "Thank you! Your submission has been sent – we will get back to you after verification.",
    textFields: [
      { name: "name", label: "Company name", autoComplete: "organization" },
      { name: "email", label: "Email address", type: "email", autoComplete: "email" },
      { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
      // "website" jest zajęte przez honeypot formularza, stąd "www".
      { name: "www", label: "Website / online catalogue", autoComplete: "url" },
      { name: "region", label: "Delivery region (PL/EU/other)" },
      { name: "categories", label: "Product categories (e.g., foams, metal, nets)" },
      { name: "moq", label: "MOQ/pricing model (e.g., pcs./linear m/m2)" },
      { name: "certificates", label: "Certifications/standards (e.g., EN 1176, ISO 9001)" },
      { name: "portfolio", label: "Link to portfolio/photos (Drive/WeTransfer)", full: true },
    ] satisfies DostawcyTextField[],
    capabilities: {
      label: "Production capabilities (materials, tolerances, dimensions, capacity, lead time)",
      placeholder: "Production capabilities (materials, tolerances, dimensions, capacity, lead time)",
    },
    message: {
      label: "Briefly describe the proposed cooperation: what you bring, your advantages, example projects.",
      placeholder: "Briefly describe the proposed cooperation: what you bring, your advantages, example projects.",
    },
    consent: "I consent to being contacted regarding the inquiry. We will use the data solely to respond.",
    note: <>Or Write Directly:&nbsp;hello@indoorplayconcept.com</>,
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        title: "What are we looking for?",
        text: "Quality, consistency, and on-time delivery. We prefer suppliers who can propose improvements and consider the product’s entire lifecycle.",
      },
      {
        title: "How do we evaluate?",
        text: "Samples, references, standards compliance, batch flexibility, transparent pricing, and lead time. We start with a pilot.",
      },
      {
        title: "What’s next?",
        text: "After verification, we add you to our regular supplier list and invite you to submit quotes for upcoming projects.",
      },
    ] satisfies DostawcyCard[],
  },
};
