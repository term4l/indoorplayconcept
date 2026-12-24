/** Wersja PL złożona z istniejących modułów src/data/** – wzorzec dla pozostałych języków. */
import * as footer from "@/data/footer";
import * as magazine from "@/data/magazine";
import * as navigation from "@/data/navigation";
import { pages } from "@/data/pages";
import { personsFor } from "../persons";
import * as faq from "@/data/content/faq";
import * as home from "@/data/content/home";
import * as kariera from "@/data/content/kariera";
import * as kontakt from "@/data/content/kontakt";
import * as media from "@/data/content/media";
import * as oNas from "@/data/content/o-nas";
import * as projectsCatalog from "@/data/content/sale-zabaw-projekty-3d";
import * as similarProjects from "@/data/content/projects/similar";
import { montazContent } from "@/data/content/montaz-sal-zabaw";
import { przebudowaContent } from "@/data/content/przebudowa";
import { serwisContent } from "@/data/content/serwis-sal-zabaw";
import { accessibilityPage } from "@/data/content/legal/deklaracja-dostepnosci";
import { cookiesPage } from "@/data/content/legal/polityka-plikow-cookies";
import { privacyPage } from "@/data/content/legal/polityka-prywatnosci";
import { termsPage } from "@/data/content/legal/regulamin-serwisu";
import { kidsAreaWewnetrznyPlacZabawWRestauracji } from "@/data/content/projects/kids-area-wewnetrzny-plac-zabaw-w-restauracji";
import { malpiGajDzieciecySwiatWRestauracji } from "@/data/content/projects/malpi-gaj-dzieciecy-swiat-w-restauracji";
import { malpiGajPodwodnySwiatWSilowni } from "@/data/content/projects/malpi-gaj-podwodny-swiat-w-silowni";
import { malpiGajWHoteluPastelowyRaj } from "@/data/content/projects/malpi-gaj-w-hotelu-pastelowy-raj";
import { malpiGajWKregielniNiebieskaZabawa } from "@/data/content/projects/malpi-gaj-w-kregielni-niebieska-zabawa";
import { salaZabawPinkowoWRestauracji } from "@/data/content/projects/sala-zabaw-pinkowo-w-restauracji";
import { salaZabawWHoteluWulkan } from "@/data/content/projects/sala-zabaw-w-hotelu-wulkan";
import { tematycznaSalaZabawZamek } from "@/data/content/projects/tematyczna-sala-zabaw-zamek";
import { wewnetrznaSalaZabaw } from "@/data/content/projects/wewnetrzna-sala-zabaw";
import { wewnetrzneSaleZabaw } from "@/data/content/projects/wewnetrzne-sale-zabaw";
import { wewnetrznyPlacZabawWHotelu } from "@/data/content/projects/wewnetrzny-plac-zabaw-w-hotelu";
import { wewnetrznyPlacZabawWKregielni } from "@/data/content/projects/wewnetrzny-plac-zabaw-w-kregielni";
import { wewnetrznyPlacZabawWRestauracjiPotworek } from "@/data/content/projects/wewnetrzny-plac-zabaw-w-restauracji-potworek";
import { content as audyt } from "@/data/content/articles/audyt-sali-zabaw-przed-serwisem";
import { content as branding } from "@/data/content/articles/branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja";
import { content as edukacja } from "@/data/content/articles/edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj";
import { content as interaktywne } from "@/data/content/articles/interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez";
import { content as jakZaplanowac } from "@/data/content/articles/jak-zaplanowac-family-entertainment-center";
import { content as jakZaprojektowac } from "@/data/content/articles/jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych";
import { content as kolory } from "@/data/content/articles/kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania";
import { content as lokalizacja } from "@/data/content/articles/lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy";
import { content as marketing } from "@/data/content/articles/marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow";
import { content as modelBiznesowy } from "@/data/content/articles/model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz";
import { content as modernizacja } from "@/data/content/articles/modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i";
import { content as bezEkranow } from "@/data/content/articles/sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze";
import { content as salaWHotelu } from "@/data/content/articles/sala-zabaw-w-hotelu";
import { content as serwisProcedura } from "@/data/content/articles/serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego";
import { content as trampoliny } from "@/data/content/articles/trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore";
import { content as szkoly } from "@/data/content/articles/wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze";
import { content as zarzadzanie } from "@/data/content/articles/zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie";
import { dostawcyView } from "@/data/content/dostawcy-view";
import { faqView } from "@/data/content/faq-view";
import { formsView } from "@/data/content/forms-view";
import { homeView } from "@/data/content/home-view";
import { kalkulatorRoiView } from "@/data/content/kalkulator-roi-view";
import { karieraView } from "@/data/content/kariera-view";
import { mediaView } from "@/data/content/media-view";
import { oNasView } from "@/data/content/o-nas-view";
import { plannerView } from "@/data/content/planner-view";
import { procesWspolpracyView } from "@/data/content/proces-wspolpracy";
import { projekty3dView } from "@/data/content/projekty-3d-view";
import { strefaKlientaView } from "@/data/content/strefa-klienta-view";
import { zgloszenieSerwisoweView } from "@/data/content/zgloszenie-serwisowe-view";
import type { SiteContent } from "../types";
import { ui } from "./ui";

export const site: SiteContent = {
  lang: "pl",
  htmlLang: "pl-PL",
  ogLocale: "pl_PL",
  pages,
  persons: personsFor("pl", "pl-PL"),
  navigation,
  footer,
  magazine,
  ui,
  home,
  oNas,
  faq,
  kariera,
  media,
  kontakt,
  projectsCatalog,
  similarProjects,
  services: {
    "montaz-sal-zabaw": montazContent,
    "serwis-sal-zabaw": serwisContent,
    przebudowa: przebudowaContent,
  },
  legal: {
    "polityka-prywatnosci": privacyPage,
    "polityka-plikow-cookies": cookiesPage,
    "regulamin-serwisu": termsPage,
    "deklaracja-dostepnosci": accessibilityPage,
  },
  articles: {
    "audyt-sali-zabaw-przed-serwisem": audyt,
    "branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja": branding,
    "edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj": edukacja,
    "interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez": interaktywne,
    "jak-zaplanowac-family-entertainment-center": jakZaplanowac,
    "jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych": jakZaprojektowac,
    "kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania": kolory,
    "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy": lokalizacja,
    "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow": marketing,
    "model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz": modelBiznesowy,
    "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i": modernizacja,
    "sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze": bezEkranow,
    "sala-zabaw-w-hotelu": salaWHotelu,
    "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego": serwisProcedura,
    "trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore": trampoliny,
    "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze": szkoly,
    "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie": zarzadzanie,
  },
  projectPages: {
    "wewnetrzna-sala-zabaw": wewnetrznaSalaZabaw,
    "wewnetrzne-sale-zabaw": wewnetrzneSaleZabaw,
    "tematyczna-sala-zabaw-zamek": tematycznaSalaZabawZamek,
    "sala-zabaw-w-hotelu-wulkan": salaZabawWHoteluWulkan,
    "malpi-gaj-w-hotelu-pastelowy-raj": malpiGajWHoteluPastelowyRaj,
    "wewnetrzny-plac-zabaw-w-hotelu": wewnetrznyPlacZabawWHotelu,
    "malpi-gaj-podwodny-swiat-w-silowni": malpiGajPodwodnySwiatWSilowni,
    "malpi-gaj-dzieciecy-swiat-w-restauracji": malpiGajDzieciecySwiatWRestauracji,
    "malpi-gaj-w-kregielni-niebieska-zabawa": malpiGajWKregielniNiebieskaZabawa,
    "wewnetrzny-plac-zabaw-w-kregielni": wewnetrznyPlacZabawWKregielni,
    "sala-zabaw-pinkowo-w-restauracji": salaZabawPinkowoWRestauracji,
    "kids-area-wewnetrzny-plac-zabaw-w-restauracji": kidsAreaWewnetrznyPlacZabawWRestauracji,
    "wewnetrzny-plac-zabaw-w-restauracji-potworek": wewnetrznyPlacZabawWRestauracjiPotworek,
  },
  homeView,
  oNasView,
  faqView,
  karieraView,
  mediaView,
  dostawcyView,
  strefaKlientaView,
  plannerView,
  procesWspolpracyView,
  zgloszenieSerwisoweView,
  kalkulatorRoiView,
  projekty3dView,
  formsView,
};
