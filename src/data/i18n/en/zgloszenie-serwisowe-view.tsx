/**
 * Cała treść strony /en/service-request/ (odpowiednik src/data/content/zgloszenie-serwisowe-view.tsx).
 * Źródło: https://indoorplayconcept.com/en/service-request/ (teksty 1:1; pogrubienia jak w HTML oryginału en).
 * Wartości pól (`value`) i klucze pinezek są wspólne dla wszystkich języków – zmieniają się tylko etykiety.
 */
import type { ServiceFormLabels } from "@/data/content/zgloszenie-serwisowe-view";

export const zgloszenieSerwisoweView = {
  hero: {
    image: "/images/zgloszenie-serwisowe/hero.webp",
    kicker: "Service Request",
    title: "Report Soft Play Service",
    lead: "Send us information and photos. Based on the materials, we will prepare an initial diagnosis, a cost estimate, and the nearest available date.",
  },
  accordion: {
    title: "Why choose Indoor Play Concept for indoor playground service?",
    body: (
      <>
        <p>
          We are a team of specialists in servicing indoor playgrounds (Soft Play). We combine manufacturing practice with on site installation experience, so we diagnose issues quickly, repair them durably, and document everything in line with EN 1176 / EN 1177 standards. Our goal is simple: safety, operational continuity, and minimal downtime for your facility.
        </p>
        <h3>What we repair and maintain</h3>
        <ul>
          <li>
            <strong>Replacement of nets, covers, foam padding, and ropes</strong> – matching colors and material weight, made to measure sewing.
          </li>
          <li>
            <strong>Structural repairs</strong> – joints, anchors, profiles, sound dampening, and completion of protective elements.
          </li>
          <li>
            <strong>Attraction servicing</strong> – slides, obstacles, bridges, obstacle courses, and toddler zones.
          </li>
          <li>
            <strong>Periodic inspections</strong> and a safety audit with a report and a list of recommendations.
          </li>
          <li>
            <strong>Spare parts</strong> – fast delivery, also for older installations (cross brand service).
          </li>
        </ul>
        <h3>How we work</h3>
        <p>
          We provide warranty and post warranty Soft Play service, urgent modes, and work outside opening hours. For B2B clients, we prepare an SLA with a guaranteed response time, and after the visit you receive a service report with photo documentation and pricing for any required parts. Before we arrive, we ask for photos or video – this speeds up diagnosis and reduces cost.
        </p>
        <h3>Why it pays off</h3>
        <p>
          Regular maintenance reduces the risk of failures, improves the guest experience, and protects revenue during peak attendance. As a manufacturer and contractor, we understand how to plan Soft Play maintenance to keep colors consistent, preserve aesthetics, and ensure safety – without unnecessary downtime.
        </p>
        <h3>Who it is for</h3>
        <p>
          We support play centers, shopping malls, hotels, amusement parks, and chain operators. Regardless of scale – from a quick cover replacement to a comprehensive EN 1176/1177 inspection – we deliver a solution that genuinely restores performance and safety.
        </p>
      </>
    ),
  },
  buttons: {
    whatsappHref: "https://wa.me/48663960969",
    whatsapp: "Ask on WhatsApp",
    toForm: "Go to the form",
  },
  formSection: {
    heading: "Service request form",
    intro: "Fill in the fields below…",
  },
  contact: {
    heading: "Do you have questions or would you rather talk?",
    /** Przycisk do strony „kontakt”. */
    contact: "Contact",
    /** Przycisk do strony „sale-zabaw-projekty-3d”. */
    projects: "Browse our 3D projects",
  },
  /** Linki kontaktowe używane w formularzu (WhatsApp, mail z tematem, telefon). */
  links: {
    whatsapp: "https://wa.me/48663960969",
    mail: "mailto:biuro@indoorplayconcept.com?subject=Attachments%20for%20the%20service%20request",
    phone: "tel:+48663960969",
  },
  form: {
    submit: "Submit request",
    success: "Thank you! We’ll get back to you as soon as possible.",
    contact: {
      heading: "Contact details",
      name: { label: "Full name*", placeholder: "John Smith" },
      phone: { label: "Phone*", placeholder: "+48 ..." },
      email: { label: "Email*", placeholder: "your@mail.com" },
    },
    venue: {
      heading: "Venue & location",
      venue: { label: "Venue name*", placeholder: "e.g. FunPark Zielona" },
      city: { label: "City*", placeholder: "City" },
      postalCode: { label: "Postcode", placeholder: "Postcode" },
      country: { label: "Country", placeholder: "e.g. Poland / Germany / USA" },
      address: { label: "Address (street, number)", placeholder: "Street, number" },
    },
    map: {
      heading: "Access & parking — mark on the map",
      help: "Click on the map to add markers:",
      hint: (
        <>
          Tip: after adding, you can <strong>drag</strong> the pin to the exact spot.
        </>
      ),
      parking: "Service parking",
      entrance: "Technical entrance",
      clearParking: "Remove parking",
      clearEntrance: "Remove entrance",
      current: "Currently: {mode}",
      parkingStatus: "Parking: {value}",
      entranceStatus: "Entrance: {value}",
      aria: "Map: click to add a marker",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
    },
    issue: {
      heading: "Problem description",
      issue: { label: "What’s happening?*", placeholder: "Briefly describe the fault…" },
      priority: {
        label: "Priority*",
        options: [
          { value: "standard", label: "Standard (≤120h)" },
          { value: "high", label: "High" },
          { value: "critical", label: "Critical (safety)" },
        ],
      },
      date: "Preferred date",
      time: "Time",
    },
    files: {
      heading: "Photos / video (max. 12 files)",
      add: "Add files",
      whatsapp: "Send via WhatsApp",
      mail: "Send by email",
      remove: "remove",
      skipped: "{skipped} file(s) skipped: 4 MB in total and {max} files at most. Please send larger materials by email or WhatsApp.",
      note: "Best to add: a wide shot (context), a close-up of the issue, and a short video (if relevant). Up to 4 MB in total.",
    },
    consent: "I consent to being contacted to handle this service request and to the processing of my data in accordance with the privacy policy.",
    call: "Call",
    aside: {
      heading: "What speeds things up?",
      checklist: [
        "Photos/video with a description of the fault location",
        "Module names, level, nearest landmarks",
        "Note about the last inspection or previous repairs",
        "Preferred time windows (night, early morning, after closing)",
        "Technical access info (gate, lift, etc.)",
      ],
      note: (
        <>
          Reporting via <strong>WhatsApp</strong> is free and usually the fastest…
        </>
      ),
    },
  } satisfies ServiceFormLabels,
};
