import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna EN – 1:1 z oryginału https://indoorplayconcept.com/en/website-terms-and-conditions/

const EMAIL = "hello@indoorplayconcept.com";

export const termsSections: LegalSection[] = [
  {
    title: "Introduction",
    body: (
      <>
        <p>Last updated: 4 October 2025</p>
        <p>
          These terms and conditions (“Terms”) set out the rules for using the website{" "}
          <a href="http://www.indoorplayconcept.com">www.indoorplayconcept.com</a>.
        </p>
      </>
    ),
  },
  {
    title: "1. General provisions",
    body: (
      <ul>
        <li>The owner of the Website is Indoor Play Concept, Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Poland.</li>
        <li>Using the Website means you accept these Terms.</li>
        <li>Contact: {EMAIL}</li>
      </ul>
    ),
  },
  {
    title: "2. Scope of services and functionalities",
    body: (
      <ul>
        <li>
          The Website is informational and presentation-focused and relates to the design, production, and installation of indoor
          playgrounds.
        </li>
        <li>We provide forms (contact, recruitment (Careers), and supplier (Suppliers)) for submitting enquiries and offers.</li>
        <li>The Website does not offer online sales or electronic payments.</li>
      </ul>
    ),
  },
  {
    title: "3. Rules for using the Website",
    body: (
      <ul>
        <li>Use the Website in accordance with the law, good practice, and these Terms.</li>
        <li>It is prohibited to publish unlawful, offensive, advertising (spam), or third-party rights-infringing content.</li>
        <li>Actions that may disrupt the Website’s operation are prohibited (for example, attack attempts or automation scripts).</li>
        <li>Using contact details for marketing purposes requires the Website owner’s prior consent.</li>
      </ul>
    ),
  },
  {
    title: "4. Liability",
    body: (
      <ul>
        <li>
          We make every effort to ensure the information on the Website is up to date and reliable; however, omissions or changes after
          publication may occur.
        </li>
        <li>The Website may contain links to external websites. We are not responsible for the content or privacy policies of third parties.</li>
        <li>The content on the Website is for informational purposes and does not constitute an offer within the meaning of the Polish Civil Code.</li>
      </ul>
    ),
  },
  {
    title: "5. Copyright",
    body: (
      <ul>
        <li>
          Materials on the Website (texts, graphics, photos, designs, videos) are protected by copyright. Owner: Indoor Play Concept, IPC
          Rafał Nowicki, or licensors.
        </li>
        <li>Copying and distributing content without written consent is prohibited unless explicitly stated otherwise.</li>
      </ul>
    ),
  },
  {
    title: "6. Personal data and contact",
    body: (
      <>
        <p>The rules for processing personal data and cookies are described in the Privacy Policy and the Cookie Policy.</p>
        <p>
          For matters relating to the Website, please contact: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "7. Changes to the Terms and governing law",
    body: (
      <ul>
        <li>Indoor Play Concept reserves the right to amend these Terms; the new wording becomes effective upon publication on the Website.</li>
        <li>In matters not regulated herein, Polish law applies.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału EN). */
export const termsPage: LegalPageContent = {
  title: "Website Terms and Conditions",
  subtitle: "Rules for Using the Website",
  lead: "Clear rules, responsibility, and users’ rights.",
  image: "/images/strony-prawne/hero.avif",
  sections: termsSections,
};
