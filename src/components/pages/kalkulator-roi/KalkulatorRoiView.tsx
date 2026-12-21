import { Button, PageHero } from "@/components/ui";
import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { ReadMore } from "./ReadMore";
import { RoiForm, RoiProvider, RoiResults } from "./RoiCalculator";
import styles from "./KalkulatorRoi.module.css";

/** Kalkulator ROI w języku `lang` – cała treść z getSite(lang).kalkulatorRoiView, komunikaty API z formsView. */
export function KalkulatorRoiView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const site = getSite(lang);
  const { kalkulatorRoiView: view, formsView } = site;
  if (!view || !formsView) return null;
  const contactHref = site.pages.kontakt?.path;

  return (
    <>
      <PageHero image={view.hero.image} imagePosition="0 0" kicker={view.hero.kicker} title={view.hero.title} lead={view.hero.lead} />

      <section className={styles.intro}>
        <h2 className={styles.h2}>{view.intro.heading}</h2>
        <ReadMore moreLabel={view.intro.readMore.more} lessLabel={view.intro.readMore.less}>
          {view.intro.description}
        </ReadMore>
      </section>

      <RoiProvider labels={view.calculator} lang={lang} privacyHref={site.pages["polityka-prywatnosci"]?.path} formTexts={formsView}>
        <section className={styles.columns}>
          <div className={styles.col}>
            <h2 className={styles.h2}>{view.interpret.heading}</h2>
            <p className={styles.p}>{view.interpret.text}</p>
            <div className={styles.notes}>{view.interpret.notes}</div>
            <div className={styles.tips}>
              <h3>{view.interpret.tips.heading}</h3>
              <ul>
                {view.interpret.tips.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.col}>
            <h2 className={styles.h2}>{view.assumptions.heading}</h2>
            <p className={styles.p}>{view.assumptions.text}</p>
            <RoiForm />
          </div>
        </section>

        <section className={styles.resultsSection}>
          <h2 className={`${styles.h2} ${styles.center}`}>{view.results.heading}</h2>
          <RoiResults />
          {contactHref && (
            <div className={styles.cta}>
              <Button href={contactHref}>{view.results.cta}</Button>
            </div>
          )}
          <p className={styles.note}>{view.results.note}</p>
        </section>
      </RoiProvider>
    </>
  );
}
