import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { termsPage } from "@/data/content/legal/regulamin-serwisu";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("regulamin-serwisu");

export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("regulamin-serwisu")} />
      <LegalPage {...termsPage} />
    </>
  );
}
