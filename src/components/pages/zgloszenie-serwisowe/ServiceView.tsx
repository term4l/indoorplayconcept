import Image from "next/image";
import { AppLink } from "@/components/AppLink";
import { Icon } from "@/components/Icons";
import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { ServiceForm } from "./ServiceForm";
import styles from "./ServiceView.module.css";

const PLUS = "M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z";
const MINUS = "M416 208H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z";

/** Zgłoszenie serwisowe w języku `lang` – cała treść z getSite(lang).zgloszenieSerwisoweView, teksty formularza z formsView. */
export function ServiceView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const site = getSite(lang);
  const { zgloszenieSerwisoweView: view, formsView } = site;
  if (!view || !formsView) return null;
  const contactHref = site.pages.kontakt?.path;
  const projectsHref = site.pages["sale-zabaw-projekty-3d"]?.path;

  return (
    <>
      <section className={styles.hero}>
        <Image src={view.hero.image} alt="" fill priority sizes="100vw" className={styles.heroImage} />
        {/* Kolejność nagłówków jak w oryginale: h2 (nadtytuł) nad h1. */}
        <h2 className={styles.kicker}>{view.hero.kicker}</h2>
        <h1 className={styles.h1}>{view.hero.title}</h1>
        <p className={styles.lead}>{view.hero.lead}</p>
      </section>

      <div className={styles.container}>
        <details className={styles.accordion}>
          <summary className={styles.accordionTitle}>
            <span>{view.accordion.title}</span>
            <span className={styles.icon} aria-hidden="true">
              <svg className={styles.closed} viewBox="0 0 448 512" fill="currentColor">
                <path d={PLUS} />
              </svg>
              <svg className={styles.opened} viewBox="0 0 448 512" fill="currentColor">
                <path d={MINUS} />
              </svg>
            </span>
          </summary>
          <div className={styles.accordionBody}>{view.accordion.body}</div>
        </details>

        <div className={styles.buttons}>
          <a href={view.buttons.whatsappHref} className={`${styles.button} ${styles.light}`}>
            {view.buttons.whatsapp}
          </a>
          <a href="#formularz" className={`${styles.button} ${styles.ghost}`}>
            {view.buttons.toForm}
          </a>
        </div>
      </div>

      <section id="formularz" className={styles.formSection}>
        <div className={styles.formInner}>
          <h2 className={styles.formTitle}>{view.formSection.heading}</h2>
          <p className={styles.formIntro}>{view.formSection.intro}</p>
          <ServiceForm lang={lang} labels={view.form} formTexts={formsView} links={view.links} />
        </div>
      </section>

      <section className={styles.contact}>
        <h2 className={styles.contactTitle}>{view.contact.heading}</h2>
        <div className={`${styles.buttons} ${styles.center}`}>
          {contactHref && (
            <AppLink href={contactHref} className={`${styles.button} ${styles.ghost} ${styles.white}`}>
              {view.contact.contact}
              <Icon name="arrowRight" className={styles.arrow} />
            </AppLink>
          )}
          {projectsHref && (
            <AppLink href={projectsHref} className={`${styles.button} ${styles.ghost}`}>
              {view.contact.projects}
              <Icon name="arrowRight" className={styles.arrow} />
            </AppLink>
          )}
        </div>
      </section>
    </>
  );
}
