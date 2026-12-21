import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectLayout } from "@/components/pages/project/ProjectLayout";
import { malpiGajWKregielniNiebieskaZabawa as data } from "@/data/content/projects/malpi-gaj-w-kregielni-niebieska-zabawa";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("malpi-gaj-w-kregielni-niebieska-zabawa");

export default function MalpiGajWKregielniNiebieskaZabawaPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("malpi-gaj-w-kregielni-niebieska-zabawa")} />
      <ProjectLayout data={data} />
    </>
  );
}
