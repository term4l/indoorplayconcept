import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść deklaracji EN – 1:1 z oryginału https://indoorplayconcept.com/en/accessibility-statement/

export const accessibilitySections: LegalSection[] = [
  {
    title: "Introduction",
    body: (
      <>
        <p>
          This statement applies to the indoorplayconcept.com website, operated by Indoor Play Concept (IPC Rafał Nowicki). We aim to
          ensure digital accessibility in line with WCAG 2.1 guidelines at level AA.
        </p>
        <p>Statement publication date: 1 August 2024</p>
        <p>Last updated: 4 October 2025</p>
      </>
    ),
  },
  {
    title: "Compliance status",
    body: (
      <p>
        The website is partially compliant with WCAG 2.1 guidelines at level AA. Below we list known limitations that we plan to address
        in the near future.
      </p>
    ),
  },
  {
    title: "Known accessibility limitations",
    body: (
      <ul>
        <li>Before/after slider: no full keyboard support and missing ARIA attributes for the slider role.</li>
        <li>Modal dialogs: missing focus trap and incomplete ARIA descriptions.</li>
        <li>Skip to content link: currently there is no shortcut that allows users to bypass repetitive navigation.</li>
        <li>Visible focus: in some elements it may be less noticeable.</li>
        <li>Animations: some animations do not respect the Prefer reduced motion setting.</li>
        <li>Small text contrast: some small text has insufficient contrast.</li>
        <li>These limitations do not affect access to key content. We are working on improving them progressively.</li>
      </ul>
    ),
  },
  {
    title: "Website scope and technical information",
    body: (
      <ul>
        <li>The website is responsive and optimized for mobile devices.</li>
        <li>Content is organized semantically (headings, aria-labels).</li>
        <li>Images include alternative text where possible.</li>
        <li>Forms have clear field labels.</li>
        <li>Supported browsers: Chrome, Edge, Firefox, Safari.</li>
      </ul>
    ),
  },
  {
    title: "Methodology for assessing compliance",
    body: (
      <p>
        The initial assessment was carried out internally, including a review of HTML semantics, keyboard navigation, ARIA markup,
        contrast, and modal dialog behavior. As the website develops, we plan periodic reviews and user testing.
      </p>
    ),
  },
  {
    title: "Reporting issues and contact",
    body: (
      <>
        <p>If you encounter difficulties using the website, please contact us:</p>
        <ul>
          <li>Email: hello@indoorplayconcept.com</li>
          <li>Phone: +48 663 960 969</li>
        </ul>
        <p>
          Please provide the subpage URL, a description of the issue, and your contact details. We usually respond within 14 business days.
        </p>
        <p>
          We are a private entity; this statement is voluntary. We provide an alternative contact channel (phone or email) if any specific
          content turns out to be inaccessible.
        </p>
      </>
    ),
  },
  {
    title: "Accommodations and alternative access methods",
    body: (
      <ul>
        <li>On request, we can provide the content in a simpler email format.</li>
        <li>We describe graphic materials in text in our reply.</li>
        <li>For videos, we can provide a transcript on request.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału EN). */
export const accessibilityPage: LegalPageContent = {
  title: "Accessibility statement",
  subtitle: (
    <>
      Website accessibility <br />
      indoorplayconcept.com
    </>
  ),
  lead: "We want everyone, including people with disabilities, to be able to use our website comfortably. Below we describe our compliance status and how to report issues.",
  image: "/images/play-magazine/marketing-sali-zabaw.avif",
  sections: accessibilitySections,
};
