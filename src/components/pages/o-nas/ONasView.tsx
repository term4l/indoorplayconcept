import Image from "next/image";
import type { ReactNode } from "react";
import { AppLink } from "@/components/AppLink";
import type { IconBoxIcon } from "@/data/content/o-nas-view";
import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { PageIntro } from "./PageIntro";
import { Typewriter } from "./Typewriter";
import styles from "./ONas.module.css";

/* Ikony (Iconify / Lucide) z widżetów icon-box – obrys w kolorze #38bdf8. */
const iconPaths: Record<IconBoxIcon, ReactNode> = {
  puzzle: (
    <path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707a2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303c.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073c-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29c.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z" />
  ),
  cog: (
    <>
      <path d="M12 20a8 8 0 1 0 0-16a8 8 0 0 0 0 16Z" />
      <path d="M12 14a2 2 0 1 0 0-4a2 2 0 0 0 0 4Zm0-12v2m0 18v-2m5 .66l-1-1.73m-5-8.66L7 3.34M20.66 17l-1.73-1M3.34 7l1.73 1M14 12h8M2 12h2m16.66-5l-1.73 1M3.34 17l1.73-1M17 3.34l-1 1.73m-5 8.66l-4 6.93" />
    </>
  ),
  users: (
    <>
      <path d="M18 21a8 8 0 0 0-16 0" />
      <circle cx="10" cy="8" r="5" />
      <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
    </>
  ),
};

function IconBox({ icon, children }: { icon: keyof typeof iconPaths; children: ReactNode }) {
  return (
    <div className={styles.iconBox}>
      <svg
        className={styles.icon}
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#38bdf8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {iconPaths[icon]}
      </svg>
      <p>{children}</p>
    </div>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className={styles.points}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const paragraphs = (items: string[]) => items.map((p) => <p key={p.slice(0, 40)}>{p}</p>);

/** Strona „O nas” w języku `lang`: listy i akapity z getSite(lang).oNas, teksty sekcji z getSite(lang).oNasView. */
export function ONasView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const site = getSite(lang);
  const { oNas: content, oNasView: view } = site;
  if (!content || !view) return null;
  const {
    bezpieczenstwoParagraphs,
    bezpieczenstwoPoints,
    dlaczegoParagraphs,
    dlaczegoPoints,
    founderQuote,
    founderSignature,
    images,
    kimJestesmyPoints,
    misjaParagraphs,
    ofertaIntro,
    ofertaItems,
    zespolParagraphs,
  } = content;
  const contactHref = site.pages.kontakt?.path;

  return (
    <>
      <PageIntro kicker={view.intro.kicker} title={view.intro.title} lead={view.intro.lead} />

      {/* Kim jesteśmy */}
      <section className={styles.band}>
        <div className={`${styles.container} ${styles.split}`}>
          <div className={styles.aside}>
            <h2 className={styles.h2Sans}>{view.whoWeAre.heading}</h2>
            <span className={styles.spacer} aria-hidden="true" />
            <Points items={kimJestesmyPoints} />
          </div>
          <div className={styles.main}>
            {view.whoWeAre.boxes.map((box) => (
              <IconBox key={box.icon} icon={box.icon}>
                {box.body}
              </IconBox>
            ))}
          </div>
        </div>
      </section>

      {/* Nasza misja */}
      <section className={`${styles.container} ${styles.missionWrap}`}>
        <div className={styles.mission}>
          <h2 className={styles.missionTitle}>{view.mission.heading}</h2>
          <div className={styles.lgText}>{paragraphs(misjaParagraphs)}</div>
        </div>
      </section>

      {/* Dlaczego warto wybrać IPC? */}
      <section className={`${styles.band} ${styles.bandTop}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <div className={styles.aside}>
            <h2 className={`${styles.h2Serif} ${styles.h2Why}`}>{view.why.heading}</h2>
            <span className={styles.spacer} aria-hidden="true" />
            <Points items={dlaczegoPoints} />
          </div>
          <div className={`${styles.main} ${styles.lgText}`}>{paragraphs(dlaczegoParagraphs)}</div>
        </div>
      </section>

      {/* Co oferujemy */}
      <section className={styles.container}>
        <div className={styles.offer}>
          <h2 className={`${styles.h2Serif} ${styles.ruled}`}>{view.offer.heading}</h2>
          <p className={styles.offerIntro}>{ofertaIntro}</p>
          <ul className={styles.offerGrid}>
            {ofertaItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bezpieczeństwo i jakość */}
      <section className={`${styles.band} ${styles.bandTop} ${styles.spaced}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <div className={styles.aside}>
            <h2 className={`${styles.h2Serif} ${styles.ruled}`}>{view.safety.heading}</h2>
            <span className={`${styles.spacer} ${styles.spacerSoft}`} aria-hidden="true" />
            <Points items={bezpieczenstwoPoints} />
          </div>
          <div className={`${styles.main} ${styles.lgText}`}>{paragraphs(bezpieczenstwoParagraphs)}</div>
        </div>
      </section>

      {/* Zespół */}
      <section className={`${styles.band} ${styles.bandTop}`}>
        <div className={`${styles.container} ${styles.team}`}>
          <div className={styles.teamHead}>
            <p className={styles.eyebrow}>{view.team.eyebrow}</p>
            <h2 className={`${styles.h2Serif} ${styles.teamTitle}`}>{view.team.heading}</h2>
          </div>
          <div className={styles.teamText}>{paragraphs(zespolParagraphs)}</div>
          <div className={styles.teamImage}>
            <Image
              src={images.team.src}
              alt={images.team.alt}
              title={view.team.imageTitle}
              width={images.team.width}
              height={images.team.height}
              sizes="(max-width: 767px) 100vw, 560px"
              className={styles.rounded}
            />
          </div>
        </div>
      </section>

      {/* Założyciel */}
      <section className={styles.band}>
        <div className={`${styles.container} ${styles.founder}`}>
          <div className={styles.founderImage}>
            <Image
              src={images.founder.src}
              alt={images.founder.alt}
              title={view.founder.imageTitle}
              width={images.founder.width}
              height={images.founder.height}
              sizes="(max-width: 767px) 100vw, 400px"
              className={styles.rounded}
            />
          </div>
          <div className={styles.founderBody}>
            <p className={styles.eyebrow}>{view.founder.eyebrow}</p>
            <h2 className={`${styles.h2Serif} ${styles.ruled}`}>{view.founder.heading}</h2>
            <Typewriter text={founderQuote} signature={founderSignature} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${styles.container} ${styles.cta}`}>
        <h2 className={styles.h2Serif}>{view.cta.heading}</h2>
        <p>{view.cta.text}</p>
        {contactHref && (
          <AppLink href={contactHref} className={styles.ctaButton}>
            {view.cta.button}
          </AppLink>
        )}
      </section>
    </>
  );
}
