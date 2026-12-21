import Link from "next/link";
import type { ComponentProps } from "react";
import { hreflangGroups } from "@/data/i18n/alternates";

// Trasy obsługiwane przez Next.js (we wszystkich językach) idą przez <Link> (prefetch, nawigacja kliencka).
// Pozostałe adresy (kotwice, zewnętrzne, nieprzeniesione strony WordPressa) to zwykłe <a>.
// Lista adresów pochodzi z hreflang rejestru PL; paginacja list (…/page/N/) jest podtrasą strony listy.
const appPaths = new Set<string>(hreflangGroups.flatMap((g) => Object.values(g)));
const listPaths = hreflangGroups
  .filter((g) => g.pl === "/pl/play-magazine/" || g.pl === "/pl/category/wewnetrzne-place-zabaw/")
  .flatMap((g) => Object.values(g));
const isAppRoute = (href: string) => appPaths.has(href) || listPaths.some((p) => href.startsWith(p + "page/"));

type Props = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  /**
   * Zwykłe <a> mimo trasy aplikacji – pełne przeładowanie jak w WordPressie.
   * Używane dla logo i „Strona główna”: <Link> do bieżącej strony nic nie robi (nie odświeża, nie przewija na górę).
   */
  plain?: boolean;
};

export function AppLink({ href, plain, ...rest }: Props) {
  return isAppRoute(href) && !plain ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;
}
