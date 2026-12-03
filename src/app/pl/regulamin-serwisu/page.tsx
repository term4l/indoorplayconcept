import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { termsSections } from "@/components/pages/regulamin-serwisu/content";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("regulamin-serwisu");

export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("regulamin-serwisu")} />
      <LegalPage
        title="Regulamin serwisu"
        subtitle="Zasady korzystania ze strony"
        lead="Przejrzyste zasady, odpowiedzialność i prawa użytkowników."
        image="/images/strony-prawne/hero.avif"
        sections={termsSections}
      />
    </>
  );
}
