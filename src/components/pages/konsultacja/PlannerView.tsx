import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { AppLink } from "@/components/AppLink";
import { Disclosure } from "@/components/Disclosure";
import { LucideIcon, type LucideName } from "@/components/LucideIcon";
import { plannerView } from "@/data/content/planner-view";
import { getSite } from "@/data/i18n";
import type { Lang } from "@/lib/locale";
import styles from "./Planner.module.css";

/*
 * Podstrona IPC Planner 3D (/pl/zaprojektuj-wlasna-strefe-zabaw/) – port pliku Konsultacja.jsx od klienta
 * (wersja z 26.11.2026: sekcja prezentacji ze zdjęciem laptopa, film w sekcji „kurs” z przyciskiem YouTube).
 * Teksty: src/data/content/planner-view.ts (PL) i src/data/i18n/<lang>/planner-view.ts.
 * Tailwind → CSS modules, framer-motion (Reveal) pominięte, ikony Lucide z LucideIcon.tsx.
 * Zasoby z paczki klienta (3.12.2026): film public/video/ipc-planner-3d-instrukcja.mp4 i zdjęcie hero w public/images/ –
 * jeśli któregoś brakuje, strona pokazuje zamienniki.
 */

/** Adres konfiguratora 3D (od klienta, 21.12.2026). Pusty → przyciski prowadzą do sekcji #kurs. */
const PLANNER_URL = "https://planner3d.indoorplayconcept.com/";
/** Film instruktażowy – wersja skompresowana od klienta (1280×720, 15 s, 2 MB); w jego kodzie public/Start.mp4. */
const VIDEO_FILE = "video/ipc-planner-3d-instrukcja.mp4";
const VIDEO_URL = `/${VIDEO_FILE}`;
/** Zdjęcie laptopa z IPC Planner 3D – w kodzie klienta wklejone jako base64, u nas plik WebP (1670×942). */
const PLANNER_PREVIEW = { src: "/ipc-planner-3d-podglad.webp", width: 1670, height: 942 };
/** Zdjęcie w tle hero z paczki klienta (1600×900; w jego kodzie „Design your own indoor playground with IPC Planner 3D.png”). */
const HERO_IMAGE_FILE = "images/zaprojektuj-wlasna-strefe-zabaw/hero.webp";
/** Link do instrukcji / playlisty YouTube z kodu klienta. */
const YOUTUBE_URL = "https://www.youtube.com/playlist?list=PLQHmvIGdJpL4";

const STEP_ICONS: LucideName[] = ["ruler", "box", "wallet"];

/** Zasoby klienta leżą w public/ – sprawdzamy przy budowaniu, czy są, i w razie braku pokazujemy zamienniki. */
const inPublic = (file: string) => existsSync(path.join(process.cwd(), "public", file));

/**
 * Przycisk do konfiguratora w ostatecznym wyglądzie (decyzja klienta z 3.12.2026: „ukryj to, jakby było wszystko gotowe”).
 * Dopóki PLANNER_URL jest pusty, prowadzi do sekcji z filmem „Zobacz, jak działa IPC Planner 3D”; po wpisaniu adresu – do konfiguratora.
 */
function PlannerCta({ children }: { children: ReactNode }) {
  return (
    <a href={PLANNER_URL || "#kurs"} className={styles.btnPrimary}>
      {children}
      <LucideIcon name="arrow-up-right" size={16} />
    </a>
  );
}

function YoutubeButton({ label, className }: { label: string; className?: string }) {
  return (
    <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className={[styles.btnYoutube, className].filter(Boolean).join(" ")}>
      <LucideIcon name="play" size={16} />
      {label}
      <LucideIcon name="arrow-up-right" size={16} />
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export function PlannerView({ lang = "pl" }: { lang?: Lang }) {
  const v = getSite(lang).plannerView ?? plannerView;
  const hasVideo = inPublic(VIDEO_FILE);
  const hasHeroImage = inPublic(HERO_IMAGE_FILE);
  return (
    <div className={styles.page}>
      <section className={styles.hero} data-has-image={hasHeroImage || undefined}>
        {hasHeroImage && <Image src={encodeURI(`/${HERO_IMAGE_FILE}`)} alt="" fill priority sizes="100vw" className={styles.heroImage} />}
        <div className={styles.heroInner}>
          <p className={styles.heroKicker}>IPC PLANNER 3D</p>
          <h1 className={styles.heroTitle}>{v.heroTitle}</h1>
          <p className={styles.heroLead}>{v.heroLead}</p>
          <div className={styles.heroActions}>
            <PlannerCta>{v.openPlanner}</PlannerCta>
            <a href="#kurs" className={styles.btnSecondary}>
              {v.howItWorks} <LucideIcon name="play" size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Główna prezentacja – pod zdjęciem hero */}
      <section className={`${styles.section} ${styles.sectionFirst}`}>
        <div className={`${styles.container} ${styles.introGrid}`}>
          <div>
            <Eyebrow>IPC PLANNER 3D</Eyebrow>
            <h2 className={styles.h2}>{v.introTitle}</h2>
            <p className={styles.textLg}>{v.introText}</p>
            <div className={styles.introActions}>
              <PlannerCta>{v.startProject}</PlannerCta>
              <YoutubeButton label={v.watchYoutube} />
            </div>
            <p className={styles.textSm}>{v.introNote}</p>
          </div>
          <div className={styles.preview}>
            <Image
              src={PLANNER_PREVIEW.src}
              alt={v.previewAlt}
              width={PLANNER_PREVIEW.width}
              height={PLANNER_PREVIEW.height}
              sizes="(max-width: 1024px) 100vw, 560px"
              className={styles.previewImage}
            />
          </div>
        </div>
      </section>

      {/* Trzy kroki */}
      <hr className={styles.rule} />
      <section className={styles.section}>
        <div className={styles.container}>
          <Eyebrow>{v.stepsEyebrow}</Eyebrow>
          <h2 className={`${styles.h2} ${styles.h2Steps}`}>{v.stepsTitle}</h2>
          <div className={styles.stepsGrid}>
            {v.steps.map(({ title, text }, i) => (
              <div key={title} className={styles.stepCard}>
                <div className={styles.stepTop}>
                  <LucideIcon name={STEP_ICONS[i]} size={36} strokeWidth={1.6} className={styles.stepIcon} />
                  <span className={styles.stepNumber}>{`0${i + 1}`}</span>
                </div>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <hr className={styles.rule} />
      <section className={styles.section}>
        <div className={`${styles.container} ${styles.faqGrid}`}>
          <div>
            <Eyebrow>{v.faqEyebrow}</Eyebrow>
            <h2 className={styles.h2}>{v.faqTitle}</h2>
            <p className={styles.text}>{v.faqText}</p>
            <p className={styles.checkLine}>
              <LucideIcon name="circle-check-big" size={20} className={styles.checkIcon} />
              <span>{v.faqCheck}</span>
            </p>
          </div>
          <div className={styles.faqList}>
            {v.faq.map((item) => (
              <Disclosure
                key={item.q}
                className={styles.faqItem}
                summaryClassName={styles.faqSummary}
                bodyClassName={styles.faqBody}
                summary={
                  <>
                    <span>{item.q}</span>
                    <LucideIcon name="chevron-down" size={20} className={styles.faqChevron} />
                  </>
                }
              >
                <p>{item.a}</p>
              </Disclosure>
            ))}
          </div>
        </div>
      </section>

      {/* Prezentacja: film + YouTube */}
      <hr className={styles.rule} />
      <section className={styles.section}>
        <div className={styles.container}>
          <div id="kurs" className={styles.kursBox}>
            <div>
              <Eyebrow>{v.videoEyebrow}</Eyebrow>
              <h2 className={styles.h2Sm}>{v.videoTitle}</h2>
              <p className={styles.text}>{v.videoText}</p>
              <YoutubeButton label={v.watchYoutube} className={styles.kursBtn} />
            </div>
            <div className={styles.videoBox}>
              {hasVideo ? (
                <video src={VIDEO_URL} className={styles.video} controls playsInline preload="metadata" aria-label={v.videoLabel}>
                  {v.videoUnsupported}
                </video>
              ) : (
                <div className={styles.videoPlaceholder}>
                  <LucideIcon name="play" size={40} />
                  <span>{v.videoSoon}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <hr className={styles.rule} />
      <section className={`${styles.section} ${styles.sectionLast}`}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <LucideIcon name="monitor" size={40} className={styles.ctaIcon} />
            <h2 className={styles.h2}>{v.ctaTitle}</h2>
            <p className={styles.ctaText}>{v.ctaText}</p>
            <div className={styles.ctaActions}>
              <PlannerCta>{v.startProject}</PlannerCta>
              <AppLink href={v.contactUrl} className={styles.btnSecondary}>
                {v.needHelp} <LucideIcon name="arrow-right" size={16} />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
