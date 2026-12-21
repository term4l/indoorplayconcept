import { getImageProps } from "next/image";
import styles from "./Kontakt.module.css";
import * as plKontakt from "@/data/content/kontakt";
import type { KontaktContent } from "@/data/i18n/types";

/** Tło hero: inne zdjęcie na desktopie i na telefonie (jak w Elementorze). */
function HeroPicture() {
  const common = { alt: "", fill: true, priority: true, sizes: "100vw" } as const;
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/images/kontakt/hero.webp" });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: "/images/kontakt/hero-mobile.webp" });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source media="(max-width: 767px)" srcSet={mobile} />
      <img {...rest} alt="" className={styles.heroImage} />
    </picture>
  );
}

export function KontaktView({ content = plKontakt }: { content?: KontaktContent }) {
  const { hero, directHeading, contactItems, mapSrc, mapTitle } = content;
  return (
    <>
      <section className={styles.hero}>
        <HeroPicture />
        <h1 className={styles.h1}>{hero.title}</h1>
        <h2 className={styles.heroTitle}>{hero.heading}</h2>
        <p className={styles.lead}>{hero.lead}</p>
      </section>

      <div className={`${styles.container} ${styles.row}`}>
        <section className={`${styles.card} ${styles.direct}`}>
          <h2 className={styles.cardTitle}>{directHeading}</h2>
          <ul className={styles.list}>
            {contactItems.map(({ text, href }) => (
              <li key={text}>{href ? <a href={href}>{text}</a> : text}</li>
            ))}
          </ul>
        </section>
        <div className={`${styles.card} ${styles.mapCard}`}>
          <iframe className={styles.map} src={mapSrc} title={mapTitle} aria-label={mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>

    </>
  );
}
