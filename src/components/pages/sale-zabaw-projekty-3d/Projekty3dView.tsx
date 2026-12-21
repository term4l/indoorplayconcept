import { Icon } from "@/components/Icons";
import { Button, PageHero } from "@/components/ui";
import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { ReadMore } from "../kalkulator-roi/ReadMore";
import { ProjectsCatalog } from "./ProjectsCatalog";
import styles from "./Projekty3d.module.css";

/**
 * Strona „Sale zabaw – projekty 3D” w języku `lang`: karty z getSite(lang).projectsCatalog, teksty i etykiety katalogu
 * z getSite(lang).projekty3dView, formularz zapytania z formsView. Link obok „Czytaj więcej” tylko, gdy strona istnieje w języku.
 */
export function Projekty3dView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const site = getSite(lang);
  const { projekty3dView: view, projectsCatalog, formsView } = site;
  if (!view || !projectsCatalog || !formsView) return null;
  const links = view.links.flatMap((l) => {
    const href = site.pages[l.page]?.path;
    return href ? [{ href, label: l.label }] : [];
  });

  return (
    <>
      <PageHero
        image={view.hero.image}
        imagePosition="0 -182px"
        kicker={view.hero.kicker}
        kickerStyle="label"
        title={view.hero.title}
        titleSize={45}
        titleSizeMobile={30}
        leadStyle="bright"
        lead={view.hero.lead}
      >
        <Button href="#projekty" className={styles.heroBtn}>
          {view.hero.cta}
          <Icon name="arrowRight" className={styles.heroIcon} />
        </Button>
      </PageHero>

      <section className={styles.description}>
        <ReadMore moreLabel={view.readMore.more} lessLabel={view.readMore.less} links={links}>
          {view.description}
        </ReadMore>
      </section>

      <section id="projekty" className={styles.projects} aria-label={view.catalogAria}>
        <ProjectsCatalog
          projects={projectsCatalog.projects}
          labels={view.catalog}
          form={{ lang, texts: formsView, consent: formsView.consent, privacyHref: site.pages["polityka-prywatnosci"]?.path }}
        />
      </section>
    </>
  );
}
