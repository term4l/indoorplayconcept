import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { privacyPage } from "@/data/content/legal/polityka-prywatnosci";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("polityka-prywatnosci");

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("polityka-prywatnosci")} />
      <LegalPage {...privacyPage} />
    </>
  );
}
