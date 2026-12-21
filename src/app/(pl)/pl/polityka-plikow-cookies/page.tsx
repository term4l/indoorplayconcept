import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { cookiesPage } from "@/data/content/legal/polityka-plikow-cookies";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("polityka-plikow-cookies");

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("polityka-plikow-cookies")} />
      <LegalPage {...cookiesPage} />
    </>
  );
}
