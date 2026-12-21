import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { pageJsonLd } from "@/lib/seo";
import { Hero } from "./Hero";
import { IntroText } from "./IntroText";
import { PostCard } from "./PostCard";
import { Pagination } from "./Pagination";
import { JsonLd } from "./JsonLd";
import { AppLink } from "./AppLink";
import styles from "./Magazine.module.css";

/** Lista Play Magazine (strona `page`) w języku `lang` – dane z getSite(lang).magazine, etykiety z ui.magazine/ui.pagination. */
export function MagazineView({ page, lang = DEFAULT_LANG }: { page: number; lang?: Lang }) {
  const { magazine, ui } = getSite(lang);
  const { magazinePage, pagePath, postsForPage, totalPages, postHref } = magazine;
  const total = totalPages();
  const { hero, sectionHeading, intro, contactCta } = magazinePage;

  return (
    <>
      <JsonLd data={pageJsonLd("play-magazine", { lang, path: pagePath(page) })} />
      {/* React 19 przenosi te <link> do <head>. */}
      {page > 1 && <link rel="prev" href={pagePath(page - 1)} />}
      {page < total && <link rel="next" href={pagePath(page + 1)} />}

      <Hero {...hero} />

      <div className={styles.container}>
        <h2 className={styles.h2}>{sectionHeading}</h2>
        {page === 1 && <IntroText paragraphs={intro} labels={{ more: ui.magazine.introMore, less: ui.magazine.introLess }} />}

        <div className={styles.grid} role="list">
          {postsForPage(page).map((post) => (
            <PostCard key={post.slug} post={post} href={postHref(post)} labels={ui.magazine} />
          ))}
        </div>

        <Pagination current={page} total={total} hrefFor={pagePath} labels={ui.pagination} />

        <div className={styles.contactCta}>
          <AppLink href={contactCta.href} className={styles.contactBtn}>
            {contactCta.label}
          </AppLink>
        </div>
      </div>
    </>
  );
}
