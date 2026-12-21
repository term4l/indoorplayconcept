import Image from "next/image";
import { Disclosure } from "@/components/Disclosure";
import { Button } from "@/components/ui";
import type { FaqEntry } from "@/data/content/faq";
import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import styles from "./Faq.module.css";

// Ikony plus/minus z Font Awesome – te same, co w akordeonie Elementora.
const PLUS = "M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z";
const MINUS = "M416 208H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z";

function FaqItem({ question, answer }: FaqEntry) {
  return (
    <Disclosure
      className={styles.item}
      summaryClassName={styles.title}
      summary={
        <>
          <span>{question}</span>
          <span className={styles.icon} aria-hidden="true">
            <svg className={styles.closed} viewBox="0 0 448 512" fill="currentColor">
              <path d={PLUS} />
            </svg>
            <svg className={styles.opened} viewBox="0 0 448 512" fill="currentColor">
              <path d={MINUS} />
            </svg>
          </span>
        </>
      }
      bodyClassName={styles.answer}
    >
      {answer}
    </Disclosure>
  );
}

/** FAQ w języku `lang`: pytania z getSite(lang).faq, hero i nagłówek z faqView, przycisk z ui.faq.askMore. */
export function FaqView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const site = getSite(lang);
  const { faq: content, faqView: view } = site;
  if (!content || !view) return null;
  const { faqColumns, faqIntro } = content;
  const contactHref = site.pages.kontakt?.path;

  return (
    <>
      <section className={styles.hero}>
        <Image src={view.hero.image} alt="" fill priority sizes="100vw" className={styles.heroImage} />
        <p className={styles.kicker}>{view.hero.kicker}</p>
        <h1 className={styles.h1}>{view.hero.title}</h1>
        <p className={styles.lead}>{view.hero.lead}</p>
      </section>

      <section className={styles.container}>
        <h2 className={styles.h2}>{view.heading}</h2>
        <div className={styles.intro}>
          {faqIntro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className={`${styles.container} ${styles.faq}`}>
        <div className={styles.columns}>
          {faqColumns.map((column, i) => (
            <div key={i} className={styles.column}>
              {column.map((item) => (
                <FaqItem key={item.question} {...item} />
              ))}
            </div>
          ))}
        </div>
        {contactHref && (
          <div className={styles.cta}>
            <Button href={contactHref}>{site.ui.faq.askMore}</Button>
          </div>
        )}
      </section>
    </>
  );
}
