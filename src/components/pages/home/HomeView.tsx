import Image from "next/image";
import type { ReactNode } from "react";
import { AppLink } from "@/components/AppLink";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Icon } from "@/components/Icons";
import { getSite } from "@/data/i18n";
import type { HomeContent, HomeViewContent, SiteContent } from "@/data/i18n/types";
import type { PageKey } from "@/data/pages";
import { fmt } from "@/lib/fmt";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { ProjectsCatalog } from "../sale-zabaw-projekty-3d/ProjectsCatalog";
import { Carousel } from "./Carousel";
import { HeroVideo } from "./HeroVideo";
import { RotatingHeadline } from "./RotatingHeadline";
import { CheckCircleSvg, ContactSvg, PlaySvg, ShieldSvg, StepSvg } from "./icons";
import styles from "./Home.module.css";

/*
 * Strona główna w języku `lang`: dane list z getSite(lang).home (src/data/content/home.ts), teksty sekcji
 * z getSite(lang).homeView (src/data/content/home-view.tsx), etykiety katalogu z projekty3dView, adresy podstron
 * z rejestru języka (pages[key].path). Przycisk do strony, której nie ma w danym języku, jest pomijany.
 */

type Ctx = {
  lang: Lang;
  site: SiteContent;
  content: HomeContent;
  view: HomeViewContent;
  /** Adres strony o danym kluczu w języku strony (undefined = strona nie istnieje w tym języku). */
  href: (key: PageKey) => string | undefined;
};

/* ---------- Wspólne drobiazgi ---------- */

function ArrowLink({ href, variant = "ghost", className, children, newTab }: {
  href: string;
  variant?: "ghost" | "light" | "outline";
  className?: string;
  children: ReactNode;
  newTab?: boolean;
}) {
  return (
    <AppLink
      href={href}
      className={[styles.btn, className].filter(Boolean).join(" ")}
      data-variant={variant}
      {...(newTab && { target: "_blank", rel: "noopener" })}
    >
      <span>{children}</span>
      <Icon name="arrowRight" className={styles.btnIcon} />
    </AppLink>
  );
}

/* ---------- Hero ---------- */

function Hero({ content, view }: Ctx) {
  const v = view.hero;
  return (
    <section id="start" className={styles.hero}>
      <Image src={content.heroImage} alt="" fill priority sizes="100vw" className={styles.heroImage} />
      <HeroVideo src={content.heroVideo} />
      <div className={styles.heroInner}>
        <h1 className={styles.h1}>{v.title}</h1>
        <p className={styles.heroKicker}>{v.kicker}</p>
        <h2 className={styles.heroTitle}>{v.heading}</h2>
        <p className={styles.heroSub}>{v.sub}</p>
        <p className={styles.heroLead}>{v.lead}</p>
        <a href="#projekty" className={`${styles.btn} ${styles.heroBtn}`} data-variant="ghost">
          <span>{v.cta}</span>
          <PlaySvg className={styles.btnIcon} />
        </a>
      </div>
    </section>
  );
}

/* ---------- Projekty (katalog w trybie slider) ---------- */

function Projects({ lang, site, content, view, href }: Ctx) {
  const v = view.projects;
  const catalog = site.projekty3dView?.catalog;
  const forms = site.formsView;
  const projectsHref = href("sale-zabaw-projekty-3d");
  return (
    <section id="projekty" className={styles.projects}>
      <h3 className={styles.eyebrow}>{v.eyebrow}</h3>
      <div className={styles.headRow}>
        <h2 className={styles.projectsTitle}>{v.title}</h2>
        <p className={styles.projectsAside}>{v.aside}</p>
      </div>
      {catalog && forms && (
        <ProjectsCatalog
          projects={content.homeProjects}
          variant="slider"
          autoplay
          labels={catalog}
          form={{ lang, texts: forms, consent: forms.consent, privacyHref: href("polityka-prywatnosci") }}
        />
      )}
      {projectsHref && (
        <div className={styles.center}>
          <ArrowLink href={projectsHref} variant="light">
            {v.cta}
          </ArrowLink>
        </div>
      )}
    </section>
  );
}

/* ---------- Przykładowe aranżacje ---------- */

function Arrangements({ site, content, view, href }: Ctx) {
  const v = view.arrangements;
  const projectsHref = href("sale-zabaw-projekty-3d");
  return (
    <section id="aranzacje" className={styles.arrangements}>
      <div className={styles.headRow}>
        <h2 className={styles.arrTitle}>{v.title}</h2>
        <h2 className={styles.arrAside}>{v.aside}</h2>
      </div>
      <Carousel label={v.carouselLabel} labels={site.ui.carousel} below="mobile" arrows="outside" className={styles.arrList}>
        {v.items.map((a, i) => (
          <article key={a.scale} className={styles.arrRow} data-reverse={i % 2 === 1 || undefined}>
            <div className={styles.arrText}>
              <h3 className={styles.eyebrow}>{a.eyebrow}</h3>
              <h2 className={styles.arrRowTitle}>{a.title}</h2>
              <div className={styles.arrBody}>{a.body}</div>
              {projectsHref && (
                <ArrowLink href={`${projectsHref}?ipc_scale=${a.scale}`} newTab className={styles.arrBtn}>
                  {v.cta}
                </ArrowLink>
              )}
            </div>
            <div className={styles.arrMedia}>
              <Image src={content.arrangementImages[a.scale]} alt={a.alt} fill sizes="(max-width: 767px) 90vw, 50vw" className={styles.cover} />
              <h2 className={styles.arrLabel}>{v.mediaLabel}</h2>
            </div>
          </article>
        ))}
      </Carousel>
    </section>
  );
}

/* ---------- Proces współpracy ---------- */

function Process({ site, content, view, href }: Ctx) {
  const v = view.process;
  // W WP prowadził do /pl/konsultacja/ (strona nieprzeniesiona); od 25.11.2026 do mapy współpracy (od 24.12.2026 we wszystkich językach).
  const processHref = href("proces-wspolpracy");
  return (
    <section id="proces" className={styles.process}>
      <div className={styles.headRow}>
        <h2 className={styles.processTitle}>{v.title}</h2>
        <h2 className={styles.processAside}>{v.aside}</h2>
      </div>
      <Carousel label={v.carouselLabel} labels={site.ui.carousel} below="tablet" className={styles.steps}>
        {content.steps.map((s) => (
          <div key={s.label} className={styles.step}>
            <div className={styles.stepTop}>
              <h2 className={styles.stepLabel}>{s.label}</h2>
              <span className={styles.stepIcon}>
                <StepSvg name={s.icon} />
              </span>
            </div>
            <h2 className={styles.stepTitle}>{s.title}</h2>
            <p className={styles.stepText}>{s.text}</p>
            <span className={styles.stepLine} aria-hidden="true" />
          </div>
        ))}
      </Carousel>
      <div className={styles.ctaBar}>
        <div className={styles.ctaBarText}>
          <ShieldSvg className={styles.ctaBarIcon} />
          <h3>{v.ctaText}</h3>
        </div>
        {processHref && (
          <ArrowLink href={processHref} variant="outline" className={styles.ctaBarBtn}>
            {v.cta}
          </ArrowLink>
        )}
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

function Faq({ site, content, view, href }: Ctx) {
  const v = view.faq;
  const faqHref = href("faq");
  return (
    <section id="faq" className={styles.section}>
      <div className={`${styles.headRow} ${styles.stackMobile}`}>
        <h2 className={styles.faqTitle}>{v.title}</h2>
        <p className={styles.headAside}>{v.aside}</p>
      </div>
      <Carousel label={v.carouselLabel} labels={site.ui.carousel} below="mobile" className={styles.cards3}>
        {content.faq.map((f) => (
          <div key={f.question} className={`${styles.card} ${styles.faqCard}`}>
            <h2 className={styles.cardTitle}>{f.question}</h2>
            <p className={styles.cardText}>{f.answer}</p>
          </div>
        ))}
      </Carousel>
      {faqHref && (
        <div className={styles.center}>
          <ArrowLink href={faqHref} className={styles.upper}>
            {v.cta}
          </ArrowLink>
        </div>
      )}
    </section>
  );
}

/* ---------- Case study ---------- */

function CaseStudies({ site, view, href }: Ctx) {
  const v = view.caseStudies;
  const contactHref = href("kontakt");
  return (
    <section id="case-studies" className={styles.caseStudies}>
      <h3 className={styles.eyebrow}>{v.eyebrow}</h3>
      <h2 className={styles.caseTitle}>{v.title}</h2>
      <div className={styles.caseMedia}>
        <BeforeAfter before={v.before} after={v.after} sizes="(max-width: 1440px) 100vw, 1340px" labels={site.ui.beforeAfter} />
      </div>
      <div className={styles.caseCard}>
        <h2 className={styles.cardTitle}>{v.cardTitle}</h2>
        <p className={styles.caseTags}>{v.tags}</p>
        <div className={styles.caseBody}>{v.body}</div>
        {contactHref && (
          <ArrowLink href={contactHref} className={styles.upper}>
            {v.cta}
          </ArrowLink>
        )}
      </div>
    </section>
  );
}

/* ---------- Opinie ---------- */

function Testimonials({ site, content, view }: Ctx) {
  const v = view.testimonials;
  return (
    <section id="opinie" className={styles.section}>
      <div className={styles.headRow}>
        <h2 className={styles.opinionsTitle}>{v.title}</h2>
        <p className={styles.headAside}>{v.aside}</p>
      </div>
      <Carousel label={v.carouselLabel} labels={site.ui.carousel} below="mobile" className={styles.cards3}>
        {content.testimonials.map((t) => (
          <figure key={t.author} className={`${styles.card} ${styles.quote}`}>
            <blockquote>
              <p className={styles.cardText}>{t.quote}</p>
            </blockquote>
            <figcaption className={styles.quoteAuthor}>{t.author}</figcaption>
          </figure>
        ))}
      </Carousel>
    </section>
  );
}

/* ---------- Play Magazine ---------- */

function Magazine({ site, content, view, href }: Ctx) {
  const v = view.magazine;
  const { readMore, readMoreAria } = site.ui.magazine;
  const magazineHref = href("play-magazine");
  return (
    <section id="play-magazine" className={styles.section}>
      <div className={styles.headRow}>
        <h2 className={styles.magTitle}>{v.title}</h2>
        <h3 className={styles.headAsideH3}>{v.aside}</h3>
      </div>
      <div className={styles.posts} role="list">
        {content.magazinePosts.map((p) => (
          <article key={p.href} className={styles.post} role="listitem">
            <AppLink href={p.href} className={styles.postThumb} tabIndex={-1} aria-hidden="true">
              <Image
                src={p.image.src}
                alt=""
                width={p.image.width}
                height={p.image.height}
                sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 600px"
                className={styles.cover}
              />
            </AppLink>
            <div className={styles.postText}>
              <h3 className={styles.postTitle}>
                <AppLink href={p.href}>{p.title}</AppLink>
              </h3>
              <AppLink href={p.href} className={styles.readMore} aria-label={fmt(readMoreAria, { title: p.title })}>
                {readMore}
              </AppLink>
            </div>
          </article>
        ))}
      </div>
      {magazineHref && (
        <div className={styles.center}>
          <ArrowLink href={magazineHref} className={styles.upper}>
            {v.cta}
          </ArrowLink>
        </div>
      )}
    </section>
  );
}

/* ---------- O nas ---------- */

function About({ content, view, href }: Ctx) {
  const v = view.about;
  const aboutHref = href("o-nas");
  return (
    <section id="o-nas" className={styles.section}>
      <div className={`${styles.headRow} ${styles.stackMobile}`}>
        <h2 className={styles.magTitle}>{v.title}</h2>
        <h3 className={styles.aboutAside}>{v.aside}</h3>
      </div>
      <div className={styles.aboutGrid}>
        <div className={styles.aboutCard}>
          <h3 className={`${styles.eyebrow} ${styles.eyebrowSmall}`}>{v.eyebrow}</h3>
          <h2 className={styles.cardTitle}>{v.cardTitle}</h2>
          <div className={styles.aboutText}>{v.body}</div>
          <ul className={styles.checks}>
            {content.aboutChecks.map((c) => (
              <li key={c}>
                <CheckCircleSvg className={styles.checkIcon} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <div className={styles.stats}>
            {content.aboutStats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
          {aboutHref && (
            <div className={styles.center}>
              <ArrowLink href={aboutHref}>{v.cta}</ArrowLink>
            </div>
          )}
        </div>
        <div className={styles.aboutMedia}>
          <Image src={content.aboutImage.src} alt={content.aboutImage.alt} fill sizes="(max-width: 767px) 100vw, 50vw" className={styles.cover} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Kontakt ---------- */

function Contact({ content, view }: Ctx) {
  const v = view.contact;
  return (
    <section id="kontakt" className={styles.contact}>
      <div className={styles.contactInner}>
        <h3 className={`${styles.eyebrow} ${styles.centerText}`}>{v.eyebrow}</h3>
        <RotatingHeadline phrases={content.headlinePhrases} />
        <h2 className={styles.contactTitle}>{v.title}</h2>
        <p className={styles.contactLead}>{v.lead}</p>
        <div className={styles.contactBoxes}>
          {content.contactBoxes.map((b) => (
            <div key={b.icon} className={styles.contactBox} data-wide={b.icon === "envelope" || undefined}>
              <a href={b.href} className={styles.contactBoxIcon} aria-label={b.label} tabIndex={-1}>
                <ContactSvg name={b.icon} />
              </a>
              <h3 className={styles.contactBoxTitle}>
                <a href={b.href}>{b.label}</a>
              </h3>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.map}>
        <iframe
          src={content.mapEmbed.src}
          title={content.mapEmbed.title}
          aria-label={content.mapEmbed.title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

export function HomeView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const site = getSite(lang);
  const { home: content, homeView: view } = site;
  if (!content || !view) return null;
  const ctx: Ctx = { lang, site, content, view, href: (key) => site.pages[key]?.path };
  return (
    <>
      <Hero {...ctx} />
      <Projects {...ctx} />
      <Arrangements {...ctx} />
      <Process {...ctx} />
      <Faq {...ctx} />
      <CaseStudies {...ctx} />
      <Testimonials {...ctx} />
      <Magazine {...ctx} />
      <About {...ctx} />
      <Contact {...ctx} />
    </>
  );
}
