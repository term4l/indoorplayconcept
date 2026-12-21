import { alternatesFor } from "@/data/i18n/alternates";
import type { NavItem } from "@/data/navigation";
import type { Lang } from "@/lib/locale";

/** Podmienia linki przełącznika języka na odpowiedniki bieżącej strony (z hreflang). */
export function localizeLanguageSwitcher(items: NavItem[], pathname: string): NavItem[] {
  const alternates = alternatesFor(pathname);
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
