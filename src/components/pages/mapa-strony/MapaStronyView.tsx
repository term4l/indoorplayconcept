import { AppLink } from "@/components/AppLink";
import { getSite } from "@/data/i18n";
import type { PageKey, PageSeo } from "@/data/pages";
import { fmt } from "@/lib/fmt";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { PageIntro } from "../o-nas/PageIntro";
import styles from "./MapaStrony.module.css";

/*
 * Mapa strony dla ludzi (/pl/mapa-strony/). W WordPressie link „Mapa strony” w stopce prowadził do mapy XML
 * Yoast z arkuszem XSL; nowe wersje Chrome (sprawdzone w Chrome 156) nie obsługują już XSLT i pokazują ją
 * jako goły tekst, więc stopka linkuje tutaj, a /sitemap.xml zostaje dla wyszukiwarek.
 * Od 21.12.2026 także w pozostałych językach (/en/sitemap/, /de/sitemap/, /nl/sitemap/, /fr/plan-du-site/,
 * /es/mapa-del-sitio/) – dane ze stopki, rejestru stron i magazynu danego języka, etykiety z ui.sitemap.
 */

type Group = { title: string; links: { label: string; href: string }[]; wide?: boolean };

const SELF: PageKey = "mapa-strony";

/** Strony projektów (karty katalogu /sale-zabaw-projekty-3d/). */
const projectKeys: PageKey[] = [
  "wewnetrzna-sala-zabaw",
  "wewnetrzne-sale-zabaw",
  "tematyczna-sala-zabaw-zamek",
  "sala-zabaw-w-hotelu-wulkan",
  "malpi-gaj-w-hotelu-pastelowy-raj",
  "wewnetrzny-plac-zabaw-w-hotelu",
  "malpi-gaj-podwodny-swiat-w-silowni",
  "malpi-gaj-dzieciecy-swiat-w-restauracji",
  "malpi-gaj-w-kregielni-niebieska-zabawa",
  "wewnetrzny-plac-zabaw-w-kregielni",
  "sala-zabaw-pinkowo-w-restauracji",
  "kids-area-wewnetrzny-plac-zabaw-w-restauracji",
  "wewnetrzny-plac-zabaw-w-restauracji-potworek",
];

function buildGroups(lang: Lang): Group[] {
  const { pages, footer, magazine, ui } = getSite(lang);
  const labels = ui.sitemap;
  const self = pages[SELF]!.path;
  const prefix = `/${lang}/`;
  const used = new Set<string>([self]);
  const take = (href: string, label: string) => {
    used.add(href);
    return { label, href };
  };

  // Kolumny stopki w tej samej kolejności (bez linku do samej mapy).
  const groups: Group[] = footer.footerColumns.map((column) => ({
    title: column.title,
    links: column.links.filter((link) => link.href !== self && link.href.startsWith(prefix)).map((link) => take(link.href, link.label)),
  }));

  // Strony projektów, które istnieją w tym języku.
  groups.push({
    title: labels.projects,
    links: projectKeys.flatMap((key) => (pages[key] ? [take(pages[key].path, pages[key].breadcrumb)] : [])),
  });

  const category = pages["category-wewnetrzne-place-zabaw"];
  groups.push({
    title: labels.magazine,
    wide: true,
    links: [
      ...magazine.posts.map((post) => take(magazine.postHref(post), post.title)),
      ...(category ? [take(category.path, fmt(labels.category, { name: category.breadcrumb }))] : []),
    ],
  });

  // Wszystko, co jest w rejestrze stron, a nie trafiło wyżej (np. archiwum kategorii) – żeby niczego nie zgubić.
  const all = Object.values(pages).filter((page): page is PageSeo => Boolean(page));
  const rest = all.filter((page) => !used.has(page.path));
  if (rest.length) {
    groups.push({ title: labels.rest, links: rest.map((page) => take(page.path, page.breadcrumb)) });
  }
  return groups;
}

export function MapaStronyView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const labels = getSite(lang).ui.sitemap;
  const groups = buildGroups(lang);
  return (
    <>
      <PageIntro kicker={labels.kicker} title={labels.title} lead={labels.lead} />

      <section className={styles.section}>
        <div className={styles.groups}>
          {groups.map((group) => (
            <div key={group.title} className={group.wide ? `${styles.group} ${styles.wide}` : styles.group}>
              <h2 className={styles.title}>{group.title}</h2>
              <ul className={styles.list}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <AppLink href={link.href}>{link.label}</AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.note}>
          {labels.xml}
          <a href="/sitemap.xml">/sitemap.xml</a>
        </p>
      </section>
    </>
  );
}
