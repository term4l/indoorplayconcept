import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { accessibilityPage } from "@/data/content/legal/deklaracja-dostepnosci";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("deklaracja-dostepnosci");

export default function AccessibilityStatementPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("deklaracja-dostepnosci")} />
      <LegalPage {...accessibilityPage} />
    </>
  );
}
