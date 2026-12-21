import { notFound } from "next/navigation";

/*
 * Nieznane adresy pod /pl/ → strona „Nie znaleziono strony” z układem PL (src/app/(pl)/not-found.tsx).
 * Po wydzieleniu wersji językowych do osobnych root layoutów (grupy tras) nie ma już jednego globalnego
 * not-found, więc każda grupa obsługuje swoje 404 sama.
 */
export const dynamicParams = true;
export const dynamic = "force-static";

export default function PlCatchAll() {
  notFound();
}
