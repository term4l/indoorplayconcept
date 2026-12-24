/**
 * Pakiet treści „es” – WYGENEROWANY przez scratchpad/i18n/tools/gen-index.mjs z plików istniejących w tym katalogu
 * (kształt jak src/data/i18n/pl/index.ts). Po dodaniu modułu uruchom generator ponownie zamiast edytować ręcznie.
 */
import { personsFor } from "../persons";
import type { SiteContent } from "../types";
import { pages } from "./pages";
import { ui } from "./ui";
import * as navigation from "./navigation";
import * as footer from "./footer";
import * as magazine from "./magazine";
import * as home from "./home";
import * as oNas from "./o-nas";
import * as faq from "./faq";
import * as kariera from "./kariera";
import * as media from "./media";
import * as kontakt from "./kontakt";
import * as projectsCatalog from "./sale-zabaw-projekty-3d";
import * as similarProjects from "./projects/similar";
import { montazContent } from "./services/montaz-sal-zabaw";
import { serwisContent } from "./services/serwis-sal-zabaw";
import { przebudowaContent } from "./services/przebudowa";
import { privacyPage } from "./legal/polityka-prywatnosci";
import { cookiesPage } from "./legal/polityka-plikow-cookies";
import { termsPage } from "./legal/regulamin-serwisu";
import { accessibilityPage } from "./legal/deklaracja-dostepnosci";
import { content as article0 } from "./articles/audyt-sali-zabaw-przed-serwisem";
import { content as article1 } from "./articles/branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja";
import { content as article2 } from "./articles/edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj";
import { content as article3 } from "./articles/interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez";
import { content as article4 } from "./articles/jak-zaplanowac-family-entertainment-center";
import { content as article5 } from "./articles/jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych";
import { content as article6 } from "./articles/kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania";
import { content as article7 } from "./articles/lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy";
import { content as article8 } from "./articles/marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow";
import { content as article9 } from "./articles/model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz";
import { content as article10 } from "./articles/modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i";
import { content as article11 } from "./articles/sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze";
import { content as article12 } from "./articles/sala-zabaw-w-hotelu";
import { content as article13 } from "./articles/serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego";
import { content as article14 } from "./articles/trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore";
import { content as article15 } from "./articles/wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze";
import { content as article16 } from "./articles/zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie";
import { wewnetrznaSalaZabaw } from "./projects/wewnetrzna-sala-zabaw";
import { wewnetrzneSaleZabaw } from "./projects/wewnetrzne-sale-zabaw";
import { tematycznaSalaZabawZamek } from "./projects/tematyczna-sala-zabaw-zamek";
import { salaZabawWHoteluWulkan } from "./projects/sala-zabaw-w-hotelu-wulkan";
import { malpiGajWHoteluPastelowyRaj } from "./projects/malpi-gaj-w-hotelu-pastelowy-raj";
import { wewnetrznyPlacZabawWHotelu } from "./projects/wewnetrzny-plac-zabaw-w-hotelu";
import { malpiGajPodwodnySwiatWSilowni } from "./projects/malpi-gaj-podwodny-swiat-w-silowni";
import { malpiGajDzieciecySwiatWRestauracji } from "./projects/malpi-gaj-dzieciecy-swiat-w-restauracji";
import { malpiGajWKregielniNiebieskaZabawa } from "./projects/malpi-gaj-w-kregielni-niebieska-zabawa";
import { wewnetrznyPlacZabawWKregielni } from "./projects/wewnetrzny-plac-zabaw-w-kregielni";
import { salaZabawPinkowoWRestauracji } from "./projects/sala-zabaw-pinkowo-w-restauracji";
import { kidsAreaWewnetrznyPlacZabawWRestauracji } from "./projects/kids-area-wewnetrzny-plac-zabaw-w-restauracji";
import { wewnetrznyPlacZabawWRestauracjiPotworek } from "./projects/wewnetrzny-plac-zabaw-w-restauracji-potworek";
import { dostawcyView } from "./dostawcy-view";
import { faqView } from "./faq-view";
import { formsView } from "./forms-view";
import { homeView } from "./home-view";
import { kalkulatorRoiView } from "./kalkulator-roi-view";
import { karieraView } from "./kariera-view";
import { mediaView } from "./media-view";
import { oNasView } from "./o-nas-view";
import { plannerView } from "./planner-view";
import { procesWspolpracyView } from "./proces-wspolpracy-view";
import { projekty3dView } from "./projekty-3d-view";
import { strefaKlientaView } from "./strefa-klienta-view";
import { zgloszenieSerwisoweView } from "./zgloszenie-serwisowe-view";

export const site: SiteContent = {
  lang: "es",
  htmlLang: "es-ES",
  ogLocale: "es_ES",
  pages,
  persons: personsFor("es", "es-ES"),
  ui,
  navigation,
  footer,
  magazine,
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
    "przebudowa": przebudowaContent,
  },
  legal: {
    "polityka-prywatnosci": privacyPage,
    "polityka-plikow-cookies": cookiesPage,
    "regulamin-serwisu": termsPage,
    "deklaracja-dostepnosci": accessibilityPage,
  },
  articles: {
    "audyt-sali-zabaw-przed-serwisem": article0,
    "branding-sali-zabaw-jak-stworzyc-marke-ktora-rodziny-zapamietuja": article1,
    "edukacja-przez-zabawe-jak-dobrze-zaprojektowana-sala-wspiera-rozwoj": article2,
    "interaktywne-atrakcje-do-sali-zabaw-jak-zwiekszyc-liczbe-powrotow-bez": article3,
    "jak-zaplanowac-family-entertainment-center": article4,
    "jak-zaprojektowac-dochodowe-family-entertainment-center-10-kluczowych": article5,
    "kolory-w-sali-zabaw-jak-dobrac-swiatlo-i-materialy-bez-przebodzcowania": article6,
    "lokalizacja-fec-jak-ocenic-rynek-i-budynek-przed-podpisaniem-umowy": article7,
    "marketing-sali-zabaw-plan-dzialan-od-koncepcji-do-regularnych-powrotow": article8,
    "model-biznesowy-fec-jak-budowac-przychody-wykraczajace-poza-sprzedaz": article9,
    "modernizacja-sali-zabaw-kiedy-dodawac-atrakcje-tematyczne-i": article10,
    "sala-zabaw-bez-ekranow-jak-ruch-relacje-i-przygoda-wygrywaja-ze": article11,
    "sala-zabaw-w-hotelu": article12,
    "serwis-sali-zabaw-procedura-materialy-i-dokumentacja-bezpiecznego": article13,
    "trampoliny-ninja-park-czy-laser-tag-jak-wybrac-atrakcje-fec-ktore": article14,
    "wspolpraca-ze-szkolami-i-przedszkolami-jak-wypelnic-fec-w-dni-robocze": article15,
    "zarzadzanie-sala-zabaw-co-decyduje-o-wyniku-po-pierwszym-sezonie": article16,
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
  dostawcyView,
  faqView,
  formsView,
  homeView,
  kalkulatorRoiView,
  karieraView,
  mediaView,
  oNasView,
  projekty3dView,
  strefaKlientaView,
  plannerView,
  procesWspolpracyView,
  zgloszenieSerwisoweView,
};
