import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectLayout } from "@/components/pages/project/ProjectLayout";
import { malpiGajDzieciecySwiatWRestauracji as data } from "@/data/content/projects/malpi-gaj-dzieciecy-swiat-w-restauracji";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("malpi-gaj-dzieciecy-swiat-w-restauracji");

export default function MalpiGajDzieciecySwiatWRestauracjiPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("malpi-gaj-dzieciecy-swiat-w-restauracji")} />
      <ProjectLayout data={data} />
    </>
  );
}
