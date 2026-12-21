import { POSTS_PER_PAGE, categoryName, categoryPagePath, categoryTotalPages } from "@/data/magazine";
import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { pageJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { Pagination } from "./Pagination";
import { PostCard } from "./PostCard";
import styles from "./Magazine.module.css";

/** Archiwum kategorii „wewnętrzne place zabaw” (WordPress: /pl/category/wewnetrzne-place-zabaw/) – wszystkie wpisy Play Magazine. */
export const CATEGORY_KEY = "category-wewnetrzne-place-zabaw" as const;
/** Stałe PL używane przez pliki stron src/app/(pl)/pl/category/**; widok bierze dane z getSite(lang).magazine. */
export const CATEGORY_NAME = categoryName;
export { categoryPagePath, categoryTotalPages };

export function CategoryView({ page, lang = DEFAULT_LANG }: { page: number; lang?: Lang }) {
  const { magazine, ui } = getSite(lang);
  const total = magazine.categoryTotalPages();
  const items = magazine.categoryPosts().slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  return (
    <>
      <JsonLd data={pageJsonLd(CATEGORY_KEY, { lang, path: magazine.categoryPagePath(page) })} />
      {page > 1 && <link rel="prev" href={magazine.categoryPagePath(page - 1)} />}
      {page < total && <link rel="next" href={magazine.categoryPagePath(page + 1)} />}

      <div className={styles.container}>
        <h1 className={styles.h2}>
          {ui.magazine.categoryPrefix}
          {magazine.categoryName}
        </h1>
        <div className={styles.grid} role="list">
          {items.map((post) => (
            <PostCard key={post.slug} post={post} href={magazine.postHref(post)} labels={ui.magazine} />
          ))}
        </div>
        <Pagination current={page} total={total} hrefFor={magazine.categoryPagePath} labels={ui.pagination} />
      </div>
    </>
  );
}
