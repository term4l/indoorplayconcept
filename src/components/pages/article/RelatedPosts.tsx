import Image from "next/image";
import { AppLink } from "@/components/AppLink";
import type { UiStrings } from "@/data/i18n/types";
import type { Post } from "@/data/magazine";
import { fmt } from "@/lib/fmt";
import styles from "./ArticleLayout.module.css";

type Labels = Pick<UiStrings["article"], "more" | "readMore" | "readMoreAria" | "moreId" | "postId">;

/** Kotwice sekcji i wpisów w języku strony (PL: „wiecej-artykulow”, „wpis-…”); slug wpisu z jego adresu w tym języku. */
export const relatedHeadingId = (labels: Pick<Labels, "moreId">) => labels.moreId;
export const relatedPostId = (labels: Pick<Labels, "postId">, href: string) =>
  fmt(labels.postId, { slug: href.split("/").filter(Boolean).pop() ?? "" });

type Props = {
  posts: Post[];
  /** Adres wpisu (magazine.postHref z języka strony). */
  hrefFor: (p: Post) => string;
  /** ui.article z języka strony (nagłówek „Więcej artykułów”, „Czytaj więcej”, kotwice). */
  labels: Labels;
};

/** Sekcja "Więcej artykułów" – 4 najnowsze wpisy poza bieżącym (jak widget Posts w Elementorze). */
export function RelatedPosts({ posts, hrefFor, labels }: Props) {
  return (
    <section className={styles.related} aria-labelledby={relatedHeadingId(labels)}>
      <h2 id={relatedHeadingId(labels)} className={styles.relatedHeading}>
        {labels.more}
      </h2>
      <div className={styles.relatedGrid} role="list">
        {posts.map((p) => {
          const href = hrefFor(p);
          return (
            <article key={p.slug} className={styles.post} role="listitem">
              <AppLink href={href} className={styles.postThumb} tabIndex={-1} aria-hidden="true">
                <Image src={p.image.src} alt="" fill sizes="(max-width: 1024px) 100vw, 30vw" />
              </AppLink>
              <div className={styles.postText}>
                <h3 id={relatedPostId(labels, href)} className={styles.postTitle}>
                  <AppLink href={href}>{p.title}</AppLink>
                </h3>
                <div className={styles.postExcerpt}>
                  <p>{p.excerpt}</p>
                </div>
                <AppLink href={href} className={styles.readMore} aria-label={fmt(labels.readMoreAria, { title: p.title })}>
                  {labels.readMore}
                </AppLink>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
