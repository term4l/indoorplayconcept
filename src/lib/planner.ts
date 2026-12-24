import type { Lang } from "@/lib/locale";

/** Adres konfiguratora IPC Planner 3D (od klienta, 21.12.2026). Pusty → przyciski do konfiguratora są nieaktywne albo prowadzą do #kurs. */
const PLANNER_URL = "https://planner3d.indoorplayconcept.com/";

/**
 * Adres konfiguratora w języku strony. Konfigurator ma te same kody języków i czyta `?lang=`,
 * ale tylko przy pierwszej wizycie – potem wygrywa język zapamiętany w przeglądarce (localStorage „ipc-lang”).
 */
export const plannerUrl = (lang: Lang) => (PLANNER_URL ? `${PLANNER_URL}?lang=${lang}` : "");
