import Image from "next/image";
import type { UiStrings } from "@/data/i18n/types";
import type { Post } from "@/data/magazine";
import { fmt } from "@/lib/fmt";
import styles from "./Magazine.module.css";

type Props = {
  post: Post;
  /** Adres wpisu (magazine.postHref z języka strony). */
  href: string;
  /** ui.magazine z języka strony. */
  labels: Pick<UiStrings["magazine"], "readMore" | "readMoreAria">;
};

export function PostCard({ post, href, labels }: Props) {

  return (
    <article className={styles.card} role="listitem">
      <a href={href} tabIndex={-1} className={styles.thumb}>
        <Image
          src={post.image.src}
          alt={post.image.alt}
          width={post.image.width}
          height={post.image.height}
          sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 360px"
        />
      </a>
      <div className={styles.badge}>{post.category}</div>
      <div className={styles.cardText}>
        <h3 className={styles.cardTitle}>
          <a href={href}>{post.title}</a>
        </h3>
        <div className={styles.excerpt}>
          <p>{post.excerpt}</p>
        </div>
        <a href={href} className={styles.readMore} aria-label={fmt(labels.readMoreAria, { title: post.title })} tabIndex={-1}>
          {labels.readMore}
        </a>
      </div>
    </article>
  );
}
