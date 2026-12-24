import type { ReactNode } from "react";
import { CategoryView } from "@/components/CategoryView";
import { JsonLd } from "@/components/JsonLd";
import { MagazineView } from "@/components/MagazineView";
import { ArticleLayout } from "@/components/pages/article/ArticleLayout";
import { DostawcyView } from "@/components/pages/dostawcy/DostawcyView";
import { FaqView } from "@/components/pages/faq/FaqView";
import { HomeView } from "@/components/pages/home/HomeView";
import { KalkulatorRoiView } from "@/components/pages/kalkulator-roi/KalkulatorRoiView";
import { KarieraView } from "@/components/pages/kariera/KarieraView";
import { KontaktView } from "@/components/pages/kontakt/KontaktView";
import { PlannerView } from "@/components/pages/konsultacja/PlannerView";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { MapaStronyView } from "@/components/pages/mapa-strony/MapaStronyView";
import { MediaView } from "@/components/pages/media/MediaView";
import { ONasView } from "@/components/pages/o-nas/ONasView";
import { ProcesWspolpracyView } from "@/components/pages/proces-wspolpracy/ProcesWspolpracyView";
import { ProjectLayout } from "@/components/pages/project/ProjectLayout";
import { Projekty3dView } from "@/components/pages/sale-zabaw-projekty-3d/Projekty3dView";
import { ServicePage } from "@/components/pages/services/ServicePage";
import { StrefaKlientaView } from "@/components/pages/strefa-klienta/StrefaKlientaView";
import { ServiceView } from "@/components/pages/zgloszenie-serwisowe/ServiceView";
import { getSite } from "@/data/i18n";
import {
  ARTICLE_KEYS,
  LEGAL_KEYS,
  PROJECT_KEYS,
  SERVICE_KEYS,
  type ArticleKey,
  type LegalKey,
  type ProjectKey,
  type ServiceKey,
  type SiteContent,
} from "@/data/i18n/types";
import type { PageKey } from "@/data/pages";
import type { Lang } from "@/lib/locale";
import { pageJsonLd } from "@/lib/seo";

/*
 * Rejestr widoków stron dla wersji językowych (src/app/(intl)/[lang]/[...slug]/page.tsx i [lang]/page.tsx).
 * Strony PL mają własne pliki w src/app/(pl)/pl/** i NIE korzystają z tego rejestru – ich HTML ma zostać bez zmian.
 *
 * Każdy widok dostaje `lang` i bierze treść z getSite(lang) (lub dostaje ją tu jako props).
 * Klucz = klucz rejestru PL (src/data/pages.ts). `canRender` mówi, które strony da się już wyrenderować
 * w innym języku – generateStaticParams generuje tylko te (reszta czeka na treść w src/data/i18n/<lang>/**).
 */

type Renderer = (lang: Lang, page: number) => ReactNode | undefined;

/** Opcjonalne moduły treści SiteContent, których obecność warunkuje renderowanie strony. */
type ContentModule = keyof Pick<
  SiteContent,
  | "home"
  | "oNas"
  | "faq"
  | "kariera"
  | "media"
  | "kontakt"
  | "projectsCatalog"
  | "similarProjects"
  | "homeView"
  | "oNasView"
  | "faqView"
  | "karieraView"
  | "mediaView"
  | "dostawcyView"
  | "strefaKlientaView"
  | "zgloszenieSerwisoweView"
  | "kalkulatorRoiView"
  | "projekty3dView"
  | "plannerView"
  | "procesWspolpracyView"
  | "formsView"
>;

/** Widok renderowany tylko, gdy język ma wszystkie wymagane moduły (inaczej undefined = brak strony). */
const when =
  (modules: ContentModule[], render: (lang: Lang, page: number) => ReactNode): Renderer =>
  (lang, page) =>
    modules.every((m) => Boolean(getSite(lang)[m])) ? render(lang, page) : undefined;

const isLegal = (key: PageKey): key is LegalKey => (LEGAL_KEYS as readonly string[]).includes(key);
const isService = (key: PageKey): key is ServiceKey => (SERVICE_KEYS as readonly string[]).includes(key);
const isArticle = (key: PageKey): key is ArticleKey => (ARTICLE_KEYS as readonly string[]).includes(key);
const isProject = (key: PageKey): key is ProjectKey => (PROJECT_KEYS as readonly string[]).includes(key);

/** Strony-listy emitują własny JSON-LD (z adresem bieżącej strony listy) – renderPage nie dodaje drugiego. */
const LIST_KEYS: readonly PageKey[] = ["play-magazine", "category-wewnetrzne-place-zabaw"];

const renderers: Partial<Record<PageKey, Renderer>> = {
  home: when(["home", "homeView", "projekty3dView", "formsView"], (lang) => <HomeView lang={lang} />),
  "o-nas": when(["oNas", "oNasView"], (lang) => <ONasView lang={lang} />),
  faq: when(["faq", "faqView"], (lang) => <FaqView lang={lang} />),
  kariera: when(["kariera", "karieraView"], (lang) => <KarieraView lang={lang} />),
  media: when(["media", "mediaView", "formsView"], (lang) => <MediaView lang={lang} />),
  dostawcy: when(["dostawcyView", "formsView"], (lang) => <DostawcyView lang={lang} />),
  "strefa-klienta": when(["strefaKlientaView"], (lang) => <StrefaKlientaView lang={lang} />),
  "zgloszenie-serwisowe": when(["zgloszenieSerwisoweView", "formsView"], (lang) => <ServiceView lang={lang} />),
  "kalkulator-roi": when(["kalkulatorRoiView", "formsView"], (lang) => <KalkulatorRoiView lang={lang} />),
  "sale-zabaw-projekty-3d": when(["projekty3dView", "projectsCatalog", "formsView"], (lang) => <Projekty3dView lang={lang} />),
  "zaprojektuj-wlasna-strefe-zabaw": when(["plannerView"], (lang) => <PlannerView lang={lang} />),
  "proces-wspolpracy": when(["procesWspolpracyView"], (lang) => <ProcesWspolpracyView lang={lang} />),
  kontakt: when(["kontakt"], (lang) => <KontaktView content={getSite(lang).kontakt} />),
  // Mapa strony dla ludzi – dane ze stopki, rejestru i magazynu języka (wymagane moduły SiteContent), etykiety z ui.sitemap.
  "mapa-strony": (lang) => <MapaStronyView lang={lang} />,
  "play-magazine": (lang, page) => <MagazineView lang={lang} page={page} />,
  "category-wewnetrzne-place-zabaw": (lang, page) => <CategoryView lang={lang} page={page} />,
};

function renderBody(key: PageKey, lang: Lang, page: number): ReactNode | undefined {
  const site = getSite(lang);
  if (isLegal(key)) {
    const content = site.legal[key];
    return content && <LegalPage {...content} />;
  }
  if (isService(key)) {
    const content = site.services[key];
    return content && <ServicePage content={content} />;
  }
  if (isArticle(key)) {
    const content = site.articles[key];
    return content && <ArticleLayout slug={key} content={content} lang={lang} />;
  }
  if (isProject(key)) {
    const data = site.projectPages[key];
    // Slider „Podobne projekty” wymaga katalogu i formularza zapytania w języku strony.
    const ready = data && site.similarProjects && site.projekty3dView && site.formsView;
    return ready ? <ProjectLayout data={data} lang={lang} /> : undefined;
  }
  return renderers[key]?.(lang, page);
}

/** Czy strona o tym kluczu ma w danym języku zarówno wpis SEO, jak i treść do wyrenderowania. */
export function canRender(key: PageKey, lang: Lang): boolean {
  const site = getSite(lang);
  if (!site.pages[key]) return false;
  return renderBody(key, lang, 1) !== undefined;
}

/** Pełna strona: JSON-LD (jak w plikach PL) + widok. undefined = brak treści w tym języku. */
export function renderPage(key: PageKey, lang: Lang, page = 1, path?: string): ReactNode | undefined {
  const body = renderBody(key, lang, page);
  if (body === undefined) return undefined;
  if (LIST_KEYS.includes(key)) return body;
  return (
    <>
      <JsonLd data={pageJsonLd(key, { lang, path })} />
      {body}
    </>
  );
}
