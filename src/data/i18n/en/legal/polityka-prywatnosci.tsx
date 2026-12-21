import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna EN – 1:1 z oryginału https://indoorplayconcept.com/en/privacy-policy/

const EMAIL = "hello@indoorplayconcept.com";

export const privacySections: LegalSection[] = [
  {
    title: "1. General information",
    body: (
      <>
        <p>Last updated: 31 December 2025</p>
        <p>This Privacy Policy describes the rules for processing personal data by Indoor Play Concept in connection with its business activities covering the delivery, installation, and servicing of indoor playgrounds across Europe, as well as in connection with the use of the website, telephone and email contact, and commercial cooperation.</p>
      </>
    ),
  },
  {
    title: "2. Data controller",
    body: (
      <>
        <p>The controller of your personal data is:</p>
        <p>
          <strong>Indoor Play Concept</strong>
          <br />
          Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Polska
          <br />
          VAT ID: PL8672111678
          <br />
          tel.: +48 663 960 969
          <br />
          e-mail: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          Contact hours: Mon–Fri 8:00–16:00
        </p>
      </>
    ),
  },
  {
    title: "3. What data we may process",
    body: (
      <>
        <p>Depending on the relationship and purpose, we may process in particular:</p>
        <ul>
          <li>
            <p>identification and contact data (for example, first name, last name, job title, company name, email, phone number),</p>
          </li>
          <li>
            <p>billing data (for example, address, tax/VAT number, invoicing details),</p>
          </li>
          <li>
            <p>data relating to service delivery (for example, installation location, design and service arrangements, correspondence),</p>
          </li>
          <li>
            <p>data from correspondence and conversations (content of enquiries, arrangements),</p>
          </li>
          <li>
            <p>technical data related to the use of the website (for example, IP address, cookie identifiers, server logs), if you use the Website.</p>
          </li>
        </ul>
        <p>Providing data is voluntary, but it may be necessary to enter into or perform a contract, prepare an offer, handle an enquiry, or comply with legal obligations.</p>
      </>
    ),
  },
  {
    title: "4. Purposes and legal bases for processing",
    body: (
      <>
        <p>We process data for the following purposes and on the following legal bases:</p>
        <ol>
          <li>
            <p>
              Contact and handling enquiries (telephone, email, form, correspondence)
              <br />
              Legal basis: Article 6(1)(f) GDPR (the controller’s legitimate interest in communicating and handling enquiries) or Article 6(1)(b) GDPR when actions are taken to enter into a contract.
            </p>
          </li>
          <li>
            <p>
              Preparing an offer, entering into and performing a contract (delivery, installation, service)
              <br />
              Legal basis: Article 6(1)(b) GDPR (contract or steps prior to entering into a contract).
            </p>
          </li>
          <li>
            <p>
              Settlements, accounting, taxes (issuing invoices, keeping records)
              <br />
              Legal basis: Article 6(1)(c) GDPR (legal obligation).
            </p>
          </li>
          <li>
            <p>
              Pursuing claims and defending against claims (for example, disputes, complaints)
              <br />
              Legal basis: Article 6(1)(f) GDPR (legitimate interest of the controller).
            </p>
          </li>
          <li>
            <p>
              Marketing of our own services (for example, sending commercial information to customers who provided data in connection with cooperation)
              <br />
              Legal basis: Article 6(1)(f) GDPR (legitimate interest) or Article 6(1)(a) GDPR (consent) if required, as well as provisions on electronic communications (if applicable).
            </p>
          </li>
          <li>
            <p>
              Operating and securing the Website (statistics, security, preventing abuse)
              <br />
              Legal basis: Article 6(1)(f) GDPR (legitimate interest).
            </p>
          </li>
        </ol>
      </>
    ),
  },
  {
    title: "5. Data recipients",
    body: (
      <>
        <p>Data may be shared with entities supporting us in conducting our business, only to the extent necessary, in particular:</p>
        <ul>
          <li>
            <p>IT and hosting providers,</p>
          </li>
          <li>
            <p>email and communication tool providers,</p>
          </li>
          <li>
            <p>accounting firms and advisers,</p>
          </li>
          <li>
            <p>subcontractors and partners providing services (for example, installation, service, transport), if necessary to perform the contract,</p>
          </li>
          <li>
            <p>courier and transport companies,</p>
          </li>
          <li>
            <p>authorised public authorities, where required by law.</p>
          </li>
        </ul>
        <p>Where required, we enter into data processing agreements with entities processing data on our behalf.</p>
      </>
    ),
  },
  {
    title: "6. Transfers of data outside the European Economic Area",
    body: (
      <p>
        As a rule, we process data within the EEA. If, due to the tools we use (for example, email, hosting, analytics), data is transferred outside the EEA, we will ensure appropriate safeguards required by the GDPR, in particular standard contractual clauses.
      </p>
    ),
  },
  {
    title: "7. Data retention period",
    body: (
      <>
        <p>We retain data for a period depending on the purpose:</p>
        <ul>
          <li>
            <p>data relating to contracts and service delivery: for the duration of the contract and thereafter for the limitation period for claims,</p>
          </li>
          <li>
            <p>accounting and tax documents: for the period required by law,</p>
          </li>
          <li>
            <p>correspondence data: for as long as necessary to conduct communication and archive arrangements, no longer than until the limitation period for claims expires,</p>
          </li>
          <li>
            <p>data processed on the basis of consent: until it is withdrawn or the purpose is achieved.</p>
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "8. Rights of data subjects",
    body: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>
            <p>access your data,</p>
          </li>
          <li>
            <p>rectify your data,</p>
          </li>
          <li>
            <p>erase your data,</p>
          </li>
          <li>
            <p>restrict processing,</p>
          </li>
          <li>
            <p>data portability,</p>
          </li>
          <li>
            <p>object to processing (where the legal basis is legitimate interest),</p>
          </li>
          <li>
            <p>withdraw consent at any time (where processing is based on consent), without affecting the lawfulness of processing before the withdrawal.</p>
          </li>
        </ul>
        <p>
          To exercise your rights, contact us at: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "9. Right to lodge a complaint",
    body: (
      <p>
        If you believe we process data unlawfully, you have the right to lodge a complaint with a supervisory authority. In Poland, this is the President of the Personal Data Protection Office (UODO).
      </p>
    ),
  },
  {
    title: "10. Automated decision-making and profiling",
    body: (
      <p>
        We do not make decisions about you based solely on automated processing, including profiling, that would produce legal effects or similarly significantly affect you.
      </p>
    ),
  },
  {
    title: "11. Security",
    body: (
      <p>
        We implement appropriate technical and organisational measures to protect data against loss, unauthorised access, alteration, or disclosure.
      </p>
    ),
  },
  {
    title: "12. Changes to the Privacy Policy",
    body: (
      <p>
        We may update this Privacy Policy in the event of changes in legislation, technology, or our operating methods. The current version is published on the Website.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału EN). */
export const privacyPage: LegalPageContent = {
  title: "Privacy Policy",
  subtitle: "Protecting and processing your data",
  lead: "Find out how we protect your personal data.",
  image: "/images/strony-prawne/hero.avif",
  sections: privacySections,
};
