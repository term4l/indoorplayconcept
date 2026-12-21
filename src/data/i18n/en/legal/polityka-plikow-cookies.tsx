import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna EN – 1:1 z oryginału https://indoorplayconcept.com/en/cookie-policy/

export const cookiesSections: LegalSection[] = [
  {
    title: "1. What cookies are",
    body: (
      <>
        <p>Last updated: 31.12.2025</p>
        <p>
          Cookies are small text files saved on the user’s device (computer, phone, tablet) when using a website. Cookies may support the
          operation of the Website, improve its security and convenience, and enable traffic analysis.
        </p>
      </>
    ),
  },
  {
    title: "2. Who uses cookies",
    body: (
      <>
        <p>Cookies may be set by:</p>
        <ul>
          <li>Indoor Play Concept (first party cookies),</li>
          <li>third parties, if the Website uses their tools (third party cookies).</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. What we use cookies for",
    body: (
      <>
        <p>On the Website, cookies may be used for the following purposes:</p>
        <ul>
          <li>Essential cookies: ensure the proper operation of the Website and its basic functions.</li>
          <li>Functional cookies: remember the user’s settings and choices (for example preferences).</li>
          <li>Analytical cookies: help us understand how users use the Website (statistics, performance improvements).</li>
          <li>
            Marketing cookies: may be used to present tailored content or run advertising activities, if such tools are used.
          </li>
        </ul>
        <p>The categories actually used depend on the Website configuration and the consents given.</p>
      </>
    ),
  },
  {
    title: "4. Legal basis for cookies and consent",
    body: (
      <>
        <ul>
          <li>
            <p>Essential cookies may be used without consent because they are necessary for the Website to function.</p>
          </li>
          <li>
            For analytical, functional and marketing cookies, where required by law, we use them based on the user’s consent expressed in
            the cookie banner or privacy settings.
          </li>
        </ul>
        <p>
          You can withdraw your consent at any time or change cookie settings on the Website (if a settings panel is available) or in your
          browser settings.
        </p>
      </>
    ),
  },
  {
    title: "5. Third party cookies",
    body: (
      <p>
        If we use external tools on the Website (for example analytics or marketing tools), their providers may use their own cookies and
        process data under their own rules, including in accordance with their privacy policies. This applies in particular to tools used
        for statistics, traffic measurement, or advertising campaigns, if implemented on the Website (Google Search Console, GA4,
        Microsoft Clarity).
      </p>
    ),
  },
  {
    title: "6. How to manage cookies in your browser",
    body: (
      <>
        <p>
          You can manage cookies yourself in your browser settings, including blocking or deleting them. Please note that disabling
          certain cookies may affect how the Website works.
        </p>
        <p>Instructions can be found in the settings of browsers such as:</p>
        <ul>
          <li>Google Chrome</li>
          <li>Mozilla Firefox</li>
          <li>Microsoft Edge</li>
          <li>Safari</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Server logs",
    body: (
      <p>
        When you use the Website, our systems may automatically record logs (for example IP address, request time, browser information)
        for technical, administrative and security purposes. This data is used mainly to ensure the proper operation of the Website and
        protect against misuse.
      </p>
    ),
  },
  {
    title: "8. Changes to the Cookie Policy",
    body: (
      <p>
        The Cookie Policy may be updated in the event of technological or legal changes. The current version is published on the Website.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału EN). */
export const cookiesPage: LegalPageContent = {
  title: "Cookie Policy",
  subtitle: "Protection and processing of cookies",
  lead: "Learn how we protect your personal data.",
  image: "/images/strony-prawne/hero.avif",
  sections: cookiesSections,
};
