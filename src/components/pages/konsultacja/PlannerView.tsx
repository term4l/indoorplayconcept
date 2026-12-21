import Image from "next/image";
import type { ReactNode } from "react";
import { AppLink } from "@/components/AppLink";
import { Disclosure } from "@/components/Disclosure";
import { LucideIcon, type LucideName } from "@/components/LucideIcon";
import styles from "./Planner.module.css";

/*
 * Podstrona IPC Planner 3D (/pl/zaprojektuj-wlasna-strefe-zabaw/) – port pliku Konsultacja.jsx od klienta
 * (wersja z 26.11.2026: sekcja prezentacji ze zdjęciem laptopa, film w sekcji „kurs” z przyciskiem YouTube).
 * Tailwind → CSS modules, framer-motion (Reveal) pominięte, ikony Lucide z LucideIcon.tsx.
 * Zasoby z paczki klienta (3.12.2026): film public/video/ipc-planner-3d-instrukcja.mp4 i zdjęcie hero w public/images/ –
 * jeśli któregoś brakuje, strona pokazuje zamienniki.
 */

/** Adres konfiguratora 3D (od klienta, 21.12.2026). Pusty → przyciski prowadzą do sekcji #kurs. */
const PLANNER_URL = "https://planner3d.indoorplayconcept.com/";
/** Film instruktażowy – wersja skompresowana od klienta (1280×720, 15 s, 2 MB); w jego kodzie public/Start.mp4. */
export const VIDEO_FILE = "video/ipc-planner-3d-instrukcja.mp4";
const VIDEO_URL = `/${VIDEO_FILE}`;
/** Zdjęcie laptopa z IPC Planner 3D – w kodzie klienta wklejone jako base64, u nas plik WebP (1670×942). */
const PLANNER_PREVIEW = { src: "/ipc-planner-3d-podglad.webp", width: 1670, height: 942 };
/** Zdjęcie w tle hero z paczki klienta (1600×900; w jego kodzie „Design your own indoor playground with IPC Planner 3D.png”). */
export const HERO_IMAGE_FILE = "images/zaprojektuj-wlasna-strefe-zabaw/hero.webp";
/** W kodzie klienta `?view=kontakt` (widok w jego aplikacji); u nas strona kontaktu. */
const CONTACT_URL = "/pl/kontakt/";
/** Link do instrukcji / playlisty YouTube z kodu klienta. */
const YOUTUBE_URL = "https://www.youtube.com/playlist?list=PLQHmvIGdJpL4";

const steps: { icon: LucideName; number: string; title: string; text: string }[] = [
  { icon: "ruler", number: "01", title: "Podaj wymiary", text: "Wprowadź długość, szerokość i wysokość swojego lokalu." },
  { icon: "box", number: "02", title: "Ułóż atrakcje", text: "Wybierz elementy sali zabaw, parku trampolin lub toru Ninja." },
  { icon: "wallet", number: "03", title: "Sprawdź cenę", text: "Oglądaj projekt w 2D/3D i kontroluj orientacyjny koszt wyposażenia." },
];

const faq = [
  {
    q: "Czy muszę umieć projektować?",
    a: "Nie. Zacznij od wymiarów pomieszczenia, a następnie dodawaj elementy z katalogu i sprawdzaj układ w 2D oraz 3D.",
  },
  {
    q: "Czy muszę znać budżet?",
    a: "Nie. Możesz rozpocząć projektowanie bez ustalonej kwoty i na bieżąco sprawdzać orientacyjny koszt dobieranego wyposażenia.",
  },
  {
    q: "Czy to pełna cena otwarcia obiektu?",
    a: "Nie. Szacunkowe ceny w Plannerze nie muszą uwzględniać wszystkich kosztów inwestycji, takich jak adaptacja lokalu, transport, montaż czy odbiory.",
  },
  {
    q: "A jeśli potrzebuję pomocy IPC?",
    a: "Możesz zacząć od własnej koncepcji i omówić ją z IPC lub skontaktować się z nami bezpośrednio.",
  },
];

/**
 * Przycisk do konfiguratora w ostatecznym wyglądzie (decyzja klienta z 3.12.2026: „ukryj to, jakby było wszystko gotowe”).
 * Dopóki PLANNER_URL jest pusty, prowadzi do sekcji z filmem „Zobacz, jak działa IPC Planner 3D”; po wpisaniu adresu – do konfiguratora.
 */
function PlannerCta({ children = "Idź do konfiguratora 3D" }: { children?: ReactNode }) {
  return (
    <a href={PLANNER_URL || "#kurs"} className={styles.btnPrimary}>
      {children}
      <LucideIcon name="arrow-up-right" size={16} />
    </a>
  );
}

function YoutubeButton({ className }: { className?: string }) {
  return (
    <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className={[styles.btnYoutube, className].filter(Boolean).join(" ")}>
      <LucideIcon name="play" size={16} />
      Obejrzyj instrukcję na YouTube
      <LucideIcon name="arrow-up-right" size={16} />
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

type Props = {
  /** Czy film istnieje w public/ (sprawdzane przy budowaniu). */
  hasVideo: boolean;
  /** Czy zdjęcie hero istnieje w public/. */
  hasHeroImage: boolean;
};

export function PlannerView({ hasVideo, hasHeroImage }: Props) {
  return (
    <div className={styles.page}>
      <section className={styles.hero} data-has-image={hasHeroImage || undefined}>
        {hasHeroImage && <Image src={encodeURI(`/${HERO_IMAGE_FILE}`)} alt="" fill priority sizes="100vw" className={styles.heroImage} />}
        <div className={styles.heroInner}>
          <p className={styles.heroKicker}>IPC PLANNER 3D</p>
          <h1 className={styles.heroTitle}>Zaprojektuj własną salę zabaw w 3D</h1>
          <p className={styles.heroLead}>
            Projektowanie sal zabaw online bez oczekiwania na pierwszy projekt. W IPC Planner 3D zaplanujesz także park trampolin lub
            tor Ninja i sprawdzisz orientacyjne ceny wyposażenia.
          </p>
          <div className={styles.heroActions}>
            <PlannerCta />
            <a href="#kurs" className={styles.btnSecondary}>
              Zobacz, jak to działa <LucideIcon name="play" size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Główna prezentacja – pod zdjęciem hero */}
      <section className={`${styles.section} ${styles.sectionFirst}`}>
        <div className={`${styles.container} ${styles.introGrid}`}>
          <div>
            <Eyebrow>IPC PLANNER 3D</Eyebrow>
            <h2 className={styles.h2}>Zaprojektuj swoją salę zabaw, park trampolin lub strefę Ninja</h2>
            <p className={styles.textLg}>
              Wprowadź wymiary lokalu, dobierz atrakcje i zbuduj własny układ w 2D lub 3D. Na bieżąco sprawdzaj orientacyjny koszt
              wyposażenia i rozwijaj projekt we własnym tempie.
            </p>
            <div className={styles.introActions}>
              <PlannerCta>Rozpocznij projekt</PlannerCta>
              <YoutubeButton />
            </div>
            <p className={styles.textSm}>Projekt stanowi wstępną koncepcję i przed realizacją wymaga weryfikacji technicznej.</p>
          </div>
          <div className={styles.preview}>
            <Image
              src={PLANNER_PREVIEW.src}
              alt="Laptop z IPC Planner 3D i projektem sali zabaw"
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
          <Eyebrow>TO PROSTE</Eyebrow>
          <h2 className={`${styles.h2} ${styles.h2Steps}`}>Projekt sali zabaw 3D w trzech krokach</h2>
          <div className={styles.stepsGrid}>
            {steps.map(({ icon, number, title, text }) => (
              <div key={number} className={styles.stepCard}>
                <div className={styles.stepTop}>
                  <LucideIcon name={icon} size={36} strokeWidth={1.6} className={styles.stepIcon} />
                  <span className={styles.stepNumber}>{number}</span>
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
            <Eyebrow>PYTANIA INWESTORÓW</Eyebrow>
            <h2 className={styles.h2}>Co warto wiedzieć przed startem?</h2>
            <p className={styles.text}>Nie musisz mieć gotowego projektu ani określonego budżetu. Zacznij od pomysłu, a szczegóły możesz później omówić z IPC.</p>
            <p className={styles.checkLine}>
              <LucideIcon name="circle-check-big" size={20} className={styles.checkIcon} />
              <span>Projektowanie sal zabaw, parków trampolin i torów Ninja — w jednym narzędziu.</span>
            </p>
          </div>
          <div className={styles.faqList}>
            {faq.map((item) => (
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
              <Eyebrow>PREZENTACJA IPC PLANNER 3D</Eyebrow>
              <h2 className={styles.h2Sm}>Zobacz, jak działa IPC Planner 3D</h2>
              <p className={styles.text}>
                Przygotowaliśmy film instruktażowy, który krok po kroku pokazuje, jak łatwo i samodzielnie korzystać z IPC Planner 3D.
                Dzięki intuicyjnej obsłudze możesz bez specjalistycznej wiedzy projektować sale zabaw, parki trampolin i strefy Ninja,
                swobodnie rozmieszczać atrakcje, korzystać z widoków 2D i 3D oraz na bieżąco sprawdzać orientacyjne ceny wyposażenia.
                Obejrzyj nasz film na YouTube i przekonaj się, jak proste może być samodzielne projektowanie z IPC Planner 3D.
              </p>
              <YoutubeButton className={styles.kursBtn} />
            </div>
            <div className={styles.videoBox}>
              {hasVideo ? (
                <video src={VIDEO_URL} className={styles.video} controls playsInline preload="metadata" aria-label="Prezentacja IPC Planner 3D">
                  Twoja przeglądarka nie obsługuje odtwarzania wideo.
                </video>
              ) : (
                <div className={styles.videoPlaceholder}>
                  <LucideIcon name="play" size={40} />
                  <span>Film instruktażowy w przygotowaniu</span>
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
            <h2 className={styles.h2}>Masz lokal? Stwórz swój projekt.</h2>
            <p className={styles.ctaText}>Uruchom IPC Planner 3D, zaplanuj układ atrakcji i sprawdź orientacyjny koszt wyposażenia.</p>
            <div className={styles.ctaActions}>
              <PlannerCta>Rozpocznij projekt</PlannerCta>
              <AppLink href={CONTACT_URL} className={styles.btnSecondary}>
                Potrzebuję pomocy IPC <LucideIcon name="arrow-right" size={16} />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
