import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HERO_IMAGE_FILE, PlannerView, VIDEO_FILE } from "@/components/pages/konsultacja/PlannerView";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("zaprojektuj-wlasna-strefe-zabaw");

/* Zasoby klienta leżą w public/ – sprawdzamy przy budowaniu, czy są, i w razie braku pokazujemy zamienniki. */
const inPublic = (file: string) => existsSync(path.join(process.cwd(), "public", file));

export default function KonsultacjaPage() {
  return (
    <>
      <JsonLd data={pageJsonLd("zaprojektuj-wlasna-strefe-zabaw")} />
      <PlannerView hasVideo={inPublic(VIDEO_FILE)} hasHeroImage={inPublic(HERO_IMAGE_FILE)} />
    </>
  );
}
