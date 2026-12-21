import type { ServicePageContent } from "@/components/pages/services/types";

const WHITE = "#ffffff";
const ROSE = "#f43f5e";
const ASK: { label: string; href: string } = { label: "Ask about the package", href: "/en/contact/" };

export const serwisContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/serwis-sal-zabaw/hero.webp",
    kicker: "Play area maintenance for soft play",
    h1: "kicker",
    kickerStyle: "labelBold",
    title: "Soft play service and inspections as part of play area maintenance",
    titleSize: 32,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    lead: "Play area maintenance keeps your soft play zone running smoothly: fast response times, compliance with EN 1176/1177, and complete service documentation.",
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Play area maintenance protects your investment" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Safety and compliance",
              text: "Inspections performed under EN 1176/1177, with protocols and recommendations. Documentation is ready for audits and insurance providers as part of play area maintenance for soft play.",
            },
            {
              icon: { name: "fileCheckSolid", color: WHITE },
              title: "Cost predictability",
              text: "Early detection of wear and parts that need replacement reduces expensive downtime and emergency repairs. This is exactly what structured play area maintenance is designed to do in soft play facilities.",
            },
            {
              icon: { name: "clock" },
              title: "Reputation and revenue",
              text: "A well maintained soft play zone builds parents’ trust and keeps traffic consistent. We act quickly so play area maintenance does not interrupt sales.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Scope of our play area maintenance services for soft play" },
        {
          type: "cards",
          titleColor: "#d4d4d4",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 2,
          tone: "glass",
          items: [
            {
              icon: { name: "clipboardList", color: WHITE },
              title: "Periodic inspections as part of play area maintenance",
              text: "Inspection of the structure, fixings, nets, foam elements, covers, and the wear of other materials. You receive a PDF report with recommendations and repair priorities for your soft play area.",
              list: ["Functional and safety testing within play area maintenance", "Parts list and repair cost estimate for play area maintenance", "EN 1176/1177 compliance through play area maintenance"],
            },
            {
              icon: { name: "wrench", color: WHITE },
              title: "Maintenance and repairs for soft play",
              text: "Replacement of worn elements, cover patching and refitting, net tensioning, fastening checks and tightening, mechanical repairs, and cosmetic fixes. All delivered as practical play area maintenance.",
              list: ["Common spare parts in stock to speed up play area maintenance", "Play area maintenance outside opening hours", "Post service documentation as part of play area maintenance"],
            },
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Hygiene and disinfection within play area maintenance",
              text: "Cleaning upholstered elements, panels, and nets using professional products suitable for soft play environments.",
              list: ["Facility specific hygiene plan for play area maintenance", "Certified products used in play area maintenance", "Cleaning ball pits or foam pits as part of play area maintenance"],
            },
            {
              icon: { name: "message", color: WHITE },
              title: "Upgrades and expansions",
              text: "Advice and installation of new modules (for example interactive panels), replacement with newer generations, and layout adjustments based on guest flow. These improvements can be planned as a strategic extension of play area maintenance for soft play.",
              list: ["Attractiveness audit included with play area maintenance planning", "Multiple pricing options for play area maintenance", "Turnkey delivery alongside play area maintenance"],
            },
            {
              icon: { name: "clock", color: "var(--c-blue)" },
              title: "Emergency service",
              text: "We typically respond within 120 hours, and in critical cases intervention within 24 hours is possible. We minimize downtime and operate across the European Union. Emergency support is an integral part of play area maintenance for soft play.",
              tone: "info",
              wide: true,
              titleColor: "#e5e7eb",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Service standard" },
        {
          type: "prose",
          sizeMobile: 14,
          paragraphs: [
            "We classify every request by priority so you can rely on predictable response and repair times. This makes play area maintenance easier to plan for soft play operators.",
          ],
        },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "alert", color: ROSE },
              title: "Safety and compliance priority",
              text: "Immediate response in case of a safety risk or operational interruption in your soft play zone.",
              rows: [
                ["Response", "≤ 24h"],
                ["Repair", "up to 48h"],
                ["Availability", "7 days a week"],
              ],
            },
            {
              icon: { name: "clock", color: "#d1a81e" },
              title: "Standard request",
              text: "Typical repairs and upkeep without a safety risk.",
              rows: [
                ["Response", "≤ 120h"],
                ["Repair", "up to 72h"],
                ["Availability", "Mon to Fri"],
              ],
            },
            {
              icon: { name: "clipboardList", color: "#0ea5e9" },
              title: "Periodic inspection",
              text: "Planned technical inspections aligned with EN 1176/1177 and your schedule.",
              rows: [
                ["Scheduling", "arranged in advance"],
                ["Time on site", "5 to 10 days (typical)"],
                ["Documents", "PDF report plus recommendations"],
              ],
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Why owners choose IPC for play area maintenance" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              title: "Specialists in soft play systems and trampoline parks",
              text: "We work only in this industry: soft play, trampoline parks, ninja courses, and modular structures. That focus means we know the details, standards, and typical technical risks before they appear, which improves play area maintenance outcomes.",
            },
            {
              title: "Original or equivalent components",
              text: "We prioritize original parts from our production. If we service a soft play structure from another manufacturer, we select certified replacements with comparable parameters to preserve safety and appearance, without compromising play area maintenance standards.",
            },
            {
              title: "Documentation and certificates",
              text: "After each visit you receive a complete set of materials: service protocol, photo report, and confirmation of EN 1176/1177 compliance, ready for audits and insurance. This documentation is a key deliverable of play area maintenance for soft play.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Soft play service packages for play area maintenance" },
        {
          type: "cards",
          cols: 3,
          tone: "blue",
          titleSize: 22,
          titleSizeMobile: 17,
          items: [
            {
              title: "Basic",
              text: ["A simple way to start structured ", { strong: "play area maintenance" }, " for soft play."],
              list: ["1 inspection per year", "Discount on parts", "Standard response (≤ 96h)"],
              button: ASK,
            },
            {
              title: "Biznes",
              tone: "amber",
              text: ["Ideal if you want more frequent ", { strong: "play area maintenance" }, " and stronger operational control in your soft play venue."],
              list: ["2 inspections per year", "Staff training", "Priority scheduling"],
              button: ASK,
            },
            {
              title: "Premium",
              tone: "green",
              text: ["Maximum stability through proactive ", { strong: "play area maintenance" }, " for soft play."],
              list: ["4 inspections per year", "Priority service path", "Extended service care"],
              button: ASK,
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "When is it worth ordering play area maintenance?" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          titleSize: 16,
          titleWeight: 400,
          titleSizeMobile: 13,
          items: [
            { icon: { name: "wrenchSmall", color: "#0ea5e9" }, title: "You notice loose fixings, abrasions, or worn nets in the soft play structure. Schedule play area maintenance." },
            { icon: { name: "shield", color: "#34d399" }, title: "Elements lose color, tension, or elasticity. This is a clear signal for play area maintenance." },
            { icon: { name: "clock", color: "#cabd1c" }, title: "The last inspection was more than 12 months ago, book play area maintenance." },
            { icon: { name: "alert", color: ROSE }, title: "Children start avoiding certain areas, a soft play audit and play area maintenance can restore attractiveness." },
            { icon: { name: "clipboardList", color: WHITE }, title: "An audit or certifying body inspection is coming up, ensure play area maintenance documentation is ready." },
            {
              icon: { name: "fileCheck", color: ROSE },
              title: "Your customers start noticing the condition of equipment or cleanliness, strengthen play area maintenance and hygiene routines.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "FAQ: most common questions" },
        {
          type: "prose",
          sizeMobile: 13,
          color: "var(--c-soft)",
          paragraphs: [
            [
              "We have gathered the key information about servicing soft play facilities to help you plan inspections and ongoing ",
              { strong: "play area maintenance" },
              ". Our team focuses on safety, comfort, and the owner’s peace of mind.",
            ],
          ],
        },
        {
          type: "faq",
          questionSize: 18,
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "How often should I order an inspection?",
                answer: ["At least once a year. With heavy traffic, we recommend two inspections per year as part of regular ", { strong: "play area maintenance" }, " for soft play."],
              },
              {
                question: "Do I have to close the zone during service?",
                answer: ["Not always. In most cases, it is enough to take only a section of the soft play area out of use while ", { strong: "play area maintenance" }, " is performed."],
              },
              {
                question: "How quickly can you start?",
                answer: ["In standard mode within ≤ 120h. In urgent cases, we offer rapid intervention as part of emergency ", { strong: "play area maintenance" }, " for soft play."],
              },
              {
                question: "Do you offer ongoing service care?",
                answer: ["Yes. We offer annual packages with regular inspections and online reporting to keep ", { strong: "play area maintenance" }, " continuous and transparent."],
              },
              {
                question: "Does service also include cleaning?",
                answer: ["Yes. We also provide comprehensive cleaning of the structure and play zones as part of hygiene focused ", { strong: "play area maintenance" }, " for soft play."],
              },
            ],
            [
              {
                question: "What will I receive after the work is completed?",
                answer: ["A PDF report, protocol, parts list, and recommendations, all in digital form and audit ready. This is the standard output of professional ", { strong: "play area maintenance" }, "."],
              },
              {
                question: "Can I order repairs right after the inspection?",
                answer: ["Yes. When possible, our technicians can perform repairs immediately after the inspection, so ", { strong: "play area maintenance" }, " and fixes happen in one visit."],
              },
              {
                question: "What does a service request look like?",
                answer: ["Simply fill in a short online form. We will contact you to schedule the visit and plan the right ", { strong: "play area maintenance" }, " approach for your soft play facility."],
              },
              {
                question: "Can I get help outside working hours?",
                answer: ["Yes. We provide a 24 hour emergency line for customers with a service package, supporting out of hours ", { strong: "play area maintenance" }, " when needed."],
              },
              {
                question: "Can I get a reminder for the next inspection?",
                answer: ["Yes. Our system automatically reminds you about upcoming dates so ", { strong: "play area maintenance" }, " stays on schedule."],
              },
            ],
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Soft play service request step by step for play area maintenance" },
        {
          type: "steps",
          items: [
            {
              title: "Submit a request or call",
              subtitle: "Online form, phone, or WhatsApp.",
              body: [
                ["Even the best conversation cannot replace photos. They help us assess not only the damaged element, but also the surrounding context. Add a few photos or a short video with a description and location so we can plan ", { strong: "play area maintenance" }, " accurately for your soft play site."],
                "The more detail you provide, the faster and more precisely we can plan the work. We recommend WhatsApp as the quickest, free channel without call costs.",
                ["If you prefer, you can also email your request. It will be marked as a priority in our system and reviewed early in the working day to accelerate ", { strong: "play area maintenance" }, "."],
              ],
            },
            {
              title: "Diagnosis and plan",
              subtitle: "Review of materials, quotation, and visit date.",
              body: [
                ["We analyze all submitted photos and materials to understand the issue precisely. Next, we prepare a quotation for parts and labor and send you a cost estimate with a proposed delivery date for ", { strong: "play area maintenance" }, " in your soft play facility."],
                "After the estimate is approved, we issue a pro forma invoice for payment if you are not using our service packages.",
                ["Everything is handled digitally to shorten response time and speed up ", { strong: "play area maintenance" }, "."],
              ],
            },
            {
              title: "Service visit",
              subtitle: "Work execution and customer communication..",
              body: [
                ["You receive the visit plan in advance by email, so you know exactly which area will be taken out of use first and which elements we will focus on. This keeps ", { strong: "play area maintenance" }, " predictable for your soft play operation."],
                "Our technicians work in stages to avoid blocking the entire zone and to minimize downtime. We prepare all required parts before arrival thanks to earlier analysis of photos and materials.",
                ["As a result, most repairs are completed on site immediately, without a return visit and without unnecessary delays, which is the goal of efficient ", { strong: "play area maintenance" }, "."],
              ],
            },
            {
              title: "Report, recommendations, and final invoice",
              subtitle: "Full documentation plus recommendations.",
              body: [
                ["After the service, you receive a complete PDF report with the list of completed tasks, recommendations, and a plan for next steps. This closes the loop on your ", { strong: "play area maintenance" }, " for soft play."],
                "We also attach the final invoice and photo documentation, so everything is in one place and ready for audits or insurance review.",
                ["The report also includes a proposed schedule for upcoming inspections to maintain safety and continuity through ongoing ", { strong: "play area maintenance" }, "."],
              ],
            },
          ],
          contacts: [
            { label: "Call", href: "tel:+48663960969", icon: "phone" },
            {
              label: "WhatsApp",
              href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0",
              icon: "whatsapp",
            },
            { label: "Report a service", href: "/en/service-request/", icon: "arrowRight" },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Didn’t find the answer you need?", align: "center" },
        {
          type: "prose",
          align: "center",
          narrow: true,
          color: "var(--c-text)",
          paragraphs: [
            [
              "Contact us and we will advise on inspections, repairs, and modernization. If your soft play zone needs a bigger intervention, it may be the right moment to raise standards and attractiveness with a full upgrade. We will help you choose the best option for your facility, supported by a clear ",
              { strong: "play area maintenance" },
              " plan.",
            ],
          ],
        },
      ],
    },
  ],
};
