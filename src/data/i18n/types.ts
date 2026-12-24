/**
 * Kontrakt treści jednej wersji językowej. Wersja PL (src/data/i18n/pl) składa się z istniejących modułów
 * src/data/** – pozostałe języki dostarczają moduły o IDENTYCZNYCH eksportach i typach (stąd `typeof import(...)`).
 *
 * Klucze stron (PageKey), slugi artykułów i projektów są WSPÓLNE dla wszystkich języków – to klucze rejestru PL.
 * Adres w danym języku daje `pages[key].path`.
 */
import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { ArticleContent } from "@/components/pages/article/types";
import type { ProjectPageData } from "@/data/content/projects/types";
import type { PageKey, PageSeo } from "@/data/pages";
import type { Lang } from "@/lib/locale";
import type { ReactElement, ReactNode } from "react";

export type { Lang };

/** Slugi (klucze PL) 17 artykułów Play Magazine – src/data/content/articles/<slug>.tsx. */
export const ARTICLE_KEYS = [
  "audyt-sali-zabaw-przed-serwisem",
  "branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja",
  "edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj",
  "interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez",
  "jak-zaplanowac-family-entertainment-center",
  "jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych",
  "kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania",
  "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy",
  "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow",
  "model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz",
  "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i",
  "sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze",
  "sala-zabaw-w-hotelu",
  "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego",
  "trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore",
  "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze",
  "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie",
] as const satisfies readonly PageKey[];
export type ArticleKey = (typeof ARTICLE_KEYS)[number];

/** Slugi (klucze PL) 13 stron projektów 3D – src/data/content/projects/<slug>.ts. */
export const PROJECT_KEYS = [
  "wewnetrzna-sala-zabaw",
  "wewnetrzne-sale-zabaw",
  "tematyczna-sala-zabaw-zamek",
  "sala-zabaw-w-hotelu-wulkan",
  "malpi-gaj-w-hotelu-pastelowy-raj",
  "wewnetrzny-plac-zabaw-w-hotelu",
  "malpi-gaj-podwodny-swiat-w-silowni",
  "malpi-gaj-dzieciecy-swiat-w-restauracji",
  "malpi-gaj-w-kregielni-niebieska-zabawa",
  "wewnetrzny-plac-zabaw-w-kregielni",
  "sala-zabaw-pinkowo-w-restauracji",
  "kids-area-wewnetrzny-plac-zabaw-w-restauracji",
  "wewnetrzny-plac-zabaw-w-restauracji-potworek",
] as const satisfies readonly PageKey[];
export type ProjectKey = (typeof PROJECT_KEYS)[number];

export const SERVICE_KEYS = ["montaz-sal-zabaw", "serwis-sal-zabaw", "przebudowa"] as const satisfies readonly PageKey[];
export type ServiceKey = (typeof SERVICE_KEYS)[number];

export const LEGAL_KEYS = ["polityka-prywatnosci", "polityka-plikow-cookies", "regulamin-serwisu", "deklaracja-dostepnosci"] as const satisfies readonly PageKey[];
export type LegalKey = (typeof LEGAL_KEYS)[number];

/** Strona prawna: hero (tytuł h1, podtytuł h2, lead, zdjęcie) + sekcje. */
export type LegalPageContent = {
  title: string;
  subtitle: ReactNode;
  lead: ReactNode;
  image: string;
  sections: LegalSection[];
};

/**
 * `typeof import(...)` utrwala literały (np. `categoryName: "wewnętrzne place zabaw"`), więc kształt modułu PL
 * rozszerzamy do typów bazowych (string/number/boolean), zachowując funkcje, elementy React i readonly.
 * Unie literałów (np. `icon: "phone" | "marker"` z typu IconName) zostają – to kody, nie teksty.
 */
type IsUnion<T, U = T> = [T] extends [never] ? false : T extends unknown ? ([U] extends [T] ? false : true) : never;
type WidenMember<T, Whole> = T extends string
  ? IsUnion<Extract<Whole, string>> extends true
    ? T
    : string
  : T extends number
    ? IsUnion<Extract<Whole, number>> extends true
      ? T
      : number
    : T extends boolean
      ? boolean
      : T extends (...args: never[]) => unknown
        ? T
        : T extends ReactElement | Promise<unknown>
          ? T
          : T extends readonly (infer U)[]
            ? T extends unknown[]
              ? Widen<U>[]
              : readonly Widen<U>[]
            : T extends object
              ? { [K in keyof T]: Widen<T[K]> }
              : T;
export type Widen<T> = WidenMember<T, T>;

/** Kształty modułów treści – identyczne z plikami PL (po rozszerzeniu literałów). */
export type HomeContent = Widen<typeof import("@/data/content/home")>;
export type ONasContent = Widen<typeof import("@/data/content/o-nas")>;
export type FaqContent = Widen<typeof import("@/data/content/faq")>;
export type KarieraContent = Widen<typeof import("@/data/content/kariera")>;
export type MediaContent = Widen<typeof import("@/data/content/media")>;
export type KontaktContent = Widen<typeof import("@/data/content/kontakt")>;
export type ProjectsCatalogContent = Widen<typeof import("@/data/content/sale-zabaw-projekty-3d")>;
export type SimilarProjectsContent = Widen<typeof import("@/data/content/projects/similar")>;
export type ServicePageContent = import("@/components/pages/services/types").ServicePageContent;

/**
 * Teksty widoków (nagłówki sekcji, przyciski, etykiety formularzy) wyniesione z komponentów – src/data/content/*-view.*.
 * Nazwa pola = nazwa eksportu modułu PL; inne języki dostarczają obiekt o tym samym kształcie.
 */
export type HomeViewContent = Widen<typeof import("@/data/content/home-view").homeView>;
export type ONasViewContent = Widen<typeof import("@/data/content/o-nas-view").oNasView>;
export type FaqViewContent = Widen<typeof import("@/data/content/faq-view").faqView>;
export type KarieraViewContent = Widen<typeof import("@/data/content/kariera-view").karieraView>;
export type MediaViewContent = Widen<typeof import("@/data/content/media-view").mediaView>;
export type DostawcyViewContent = Widen<typeof import("@/data/content/dostawcy-view").dostawcyView>;
export type StrefaKlientaViewContent = Widen<typeof import("@/data/content/strefa-klienta-view").strefaKlientaView>;
export type ZgloszenieSerwisoweViewContent = Widen<typeof import("@/data/content/zgloszenie-serwisowe-view").zgloszenieSerwisoweView>;
export type KalkulatorRoiViewContent = Widen<typeof import("@/data/content/kalkulator-roi-view").kalkulatorRoiView>;
export type Projekty3dViewContent = Widen<typeof import("@/data/content/projekty-3d-view").projekty3dView>;
export type PlannerViewContent = Widen<typeof import("@/data/content/planner-view").plannerView>;
export type ProcesWspolpracyViewContent = import("@/data/content/proces-wspolpracy").ProcesWspolpracyViewContent;
export type FormsViewContent = import("@/data/content/forms-view").FormsViewContent;

export type NavigationContent = Widen<typeof import("@/data/navigation")>;
export type FooterContent = Widen<typeof import("@/data/footer")>;
export type MagazineContent = Widen<typeof import("@/data/magazine")>;

/** Drobne teksty interfejsu (przyciski, etykiety, aria) – src/data/i18n/<lang>/ui.ts. */
export type UiStrings = Widen<typeof import("@/data/i18n/pl/ui").ui>;

/**
 * Pełna wersja językowa. Moduły stron są opcjonalne (`Partial`), żeby język mógł powstawać stopniowo –
 * brakująca strona daje 404, a skrypt kontrolny wypisuje, czego jeszcze nie ma. Rejestr, nawigacja,
 * stopka, magazyn i teksty UI są wymagane od razu.
 */
export type SiteContent = {
  lang: Lang;
  /** <html lang>, inLanguage w JSON-LD, np. „en-GB”. */
  htmlLang: string;
  ogLocale: string;
  /** Rejestr SEO; w językach innych niż PL brakuje stron istniejących tylko po polsku (np. Planner). */
  pages: Partial<Record<PageKey, PageSeo>>;
  /** Węzły Person (autorzy) do JSON-LD – klucz = @id. */
  persons: Record<string, object>;
  navigation: NavigationContent;
  footer: FooterContent;
  magazine: MagazineContent;
  ui: UiStrings;

  home?: HomeContent;
  oNas?: ONasContent;
  faq?: FaqContent;
  kariera?: KarieraContent;
  media?: MediaContent;
  kontakt?: KontaktContent;
  projectsCatalog?: ProjectsCatalogContent;
  similarProjects?: SimilarProjectsContent;
  services: Partial<Record<ServiceKey, ServicePageContent>>;
  legal: Partial<Record<LegalKey, LegalPageContent>>;
  articles: Partial<Record<ArticleKey, ArticleContent>>;
  projectPages: Partial<Record<ProjectKey, ProjectPageData>>;

  /** Teksty widoków wyniesione z komponentów (src/data/content/*-view.*) – opcjonalne jak moduły stron. */
  homeView?: HomeViewContent;
  oNasView?: ONasViewContent;
  faqView?: FaqViewContent;
  karieraView?: KarieraViewContent;
  mediaView?: MediaViewContent;
  dostawcyView?: DostawcyViewContent;
  strefaKlientaView?: StrefaKlientaViewContent;
  zgloszenieSerwisoweView?: ZgloszenieSerwisoweViewContent;
  kalkulatorRoiView?: KalkulatorRoiViewContent;
  projekty3dView?: Projekty3dViewContent;
  plannerView?: PlannerViewContent;
  procesWspolpracyView?: ProcesWspolpracyViewContent;
  /** Tematy maili, komunikaty i błędy formularzy (/api/forms) – wymagane przez wszystkie formularze. */
  formsView?: FormsViewContent;
};
