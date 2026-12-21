import { alternatesFor } from "@/data/i18n/alternates";
import type { NavItem } from "@/data/navigation";
import { pageByPath } from "@/data/pages";
import type { Lang } from "@/lib/locale";

/** Podmienia linki przełącznika języka na odpowiedniki bieżącej strony (z hreflang). */
export function localizeLanguageSwitcher(items: NavItem[], pathname: string): NavItem[] {
  // Strony tylko-PL (planner, proces współpracy, mapa strony) nie mają grupy hreflang w oryginale –
  // dla nich rejestr PL podaje hreflang = { pl: ścieżka }, dzięki czemu „Polski” wskazuje bieżącą stronę (jak dotąd).
  const alternates = alternatesFor(pathname) ?? (pathname.startsWith("/pl/") ? pageByPath(pathname)?.hreflang : undefined);
  return items.map((item) =>
    item.isLanguageSwitcher && item.children
      ? {
          ...item,
          children: item.children.map((child) => {
            const code = child.lang?.slice(0, 2) as Lang;
            return { ...child, href: alternates?.[code] ?? `/${code}/` };
          }),
        }
      : item,
  );
}
