import Link from "next/link";
import type { UiStrings } from "@/data/i18n/types";
import styles from "./Magazine.module.css";

type Props = {
  current: number;
  total: number;
  /** Ścieżka strony n (magazine.pagePath / categoryPagePath z języka strony). */
  hrefFor: (n: number) => string;
  /** ui.pagination z języka strony. */
  labels: UiStrings["pagination"];
};

export function Pagination({ current, total, hrefFor, labels }: Props) {
  if (total <= 1) return null;

  return (
    <nav aria-label={labels.label} className={styles.pagination}>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) =>
        n === current ? (
          <span key={n} aria-current="page" className={styles.pageCurrent}>
            <span className="sr-only">{labels.page}</span>
            {n}
          </span>
        ) : (
          <Link key={n} href={hrefFor(n)} className={styles.pageLink}>
            <span className="sr-only">{labels.page}</span>
            {n}
          </Link>
        ),
      )}
    </nav>
  );
}
