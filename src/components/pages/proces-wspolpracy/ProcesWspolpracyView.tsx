import { procesWspolpracyView } from "@/data/content/proces-wspolpracy";
import { getSite } from "@/data/i18n";
import type { Lang } from "@/lib/locale";
import { CooperationMap } from "./CooperationMap";

/** Proces współpracy: interaktywna mapa współpracy z kodu klienta (do 25.11.2026 pod adresem Strefy Klienta). */
export function ProcesWspolpracyView({ lang = "pl" }: { lang?: Lang }) {
  return <CooperationMap content={getSite(lang).procesWspolpracyView ?? procesWspolpracyView} />;
}
