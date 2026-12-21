import Image from "next/image";
import { AppLink } from "@/components/AppLink";
import { getSite } from "@/data/i18n";
import type { PageKey } from "@/data/pages";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { RelatedPosts, relatedHeadingId, relatedPostId } from "./RelatedPosts";
import { ShareLinks } from "./ShareLinks";
import { TableOfContents } from "./TableOfContents";
import type { ArticleContent, TocItem } from "./types";
import styles from "./ArticleLayout.module.css";
import bodyStyles from "./ArticleBody.module.css";

const RELATED_COUNT = 4;

/** "2026-07-17T10:00:43+00:00" -> { label: "17/07/2026", archive: "/pl/2026/07/17/" } (format WordPressa). */
function publishDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return { label: `${d}/${m}/${y}` };
}

function BackArrow() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 448 512" fill="currentColor">
      <path d="M134.059 296H436c6.627 0 12-5.373 12-12v-56c0-6.627-5.373-12-12-12H134.059v-46.059c0-21.382-25.851-32.09-40.971-16.971L7.029 239.029c-9.373 9.373-9.373 24.569 0 33.941l86.059 86.059c15.119 15.119 40.971 4.411 40.971-16.971V296z" />
    </svg>
  );
}

type Props = {
  /** Klucz artykułu w rejestrze stron (slug PL). */
  slug: PageKey;
  /** Treść w języku strony (getSite(lang).articles[slug] – strony PL podają moduł wprost). */
  content: ArticleContent;
  lang?: Lang;
};

/**
 * Układ artykułu Play Magazine: metadane (tytuł, data, kategoria, obraz) z rejestru języka, powiązane wpisy
 * z getSite(lang).magazine, etykiety z ui.article. Link kategorii tylko, gdy archiwum kategorii istnieje w języku.
 */
export function ArticleLayout({ slug, content, lang = DEFAULT_LANG }: Props) {
  const site = getSite(lang);
  const page = site.pages[slug];
  const article = page?.article;
  if (!page || !article) throw new Error(`Brak metadanych artykułu dla "${slug}" (${lang})`);
  const { ui, magazine } = site;

  const title = article.headline;
  const category = article.articleSection[0];
  const categoryHref = site.pages["category-wewnetrzne-place-zabaw"]?.path;
  const backHref = site.pages["play-magazine"]?.path;
  const published = page.datePublished ? publishDate(page.datePublished) : undefined;
  const related = magazine.posts.filter((p) => p.slug !== slug).slice(0, RELATED_COUNT);

  // Spis treści obejmuje nagłówki treści oraz sekcję "Więcej artykułów" (jak w oryginale).
  const toc: TocItem[] = [
    ...content.headings,
    {
      id: relatedHeadingId(ui.article),
      text: ui.article.more,
      level: 2,
      children: related.map((p) => ({ id: relatedPostId(ui.article, magazine.postHref(p)), text: p.title, level: 3 })),
    },
  ];

  return (
    <article className={styles.article}>
      <div className={styles.hero}>
        {page.primaryImage && (
          <Image src={page.primaryImage} alt={title} fill priority sizes="100vw" className={styles.heroImage} />
        )}
      </div>

      <div className={styles.columns}>
        <header className={styles.aside}>
          <div className={styles.asideInner}>
            {backHref && (
              <AppLink href={backHref} className={styles.back}>
                <BackArrow />
                <span>{ui.article.back}</span>
              </AppLink>
            )}

            <ul className={styles.meta}>
              {published && (
                <li>
                  <time dateTime={page.datePublished}>{published.label}</time>
                </li>
              )}
              {category && <li>{categoryHref ? <a href={categoryHref}>{category}</a> : category}</li>}
            </ul>

            <h1 className={styles.title}>{title}</h1>
          </div>
        </header>

        <div className={styles.main}>
          <TableOfContents items={toc} title={ui.article.toc} />
          <div className={bodyStyles.body}>{content.body}</div>
        </div>
      </div>

      <div className={styles.shareWrap}>
        <ShareLinks path={page.path} title={title} labels={ui.article} />
      </div>

      <RelatedPosts posts={related} hrefFor={magazine.postHref} labels={ui.article} />
    </article>
  );
}
