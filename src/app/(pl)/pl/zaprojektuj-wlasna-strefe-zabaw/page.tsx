import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PlannerView } from "@/components/pages/konsultacja/PlannerView";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("zaprojektuj-wlasna-strefe-zabaw");

export default function KonsultacjaPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("zaprojektuj-wlasna-strefe-zabaw")} />
      <PlannerView />
    </>
  );
}
