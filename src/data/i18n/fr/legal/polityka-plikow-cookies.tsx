import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna – przeniesiona 1:1 z oryginalnej strony fr (/fr/politique-relative-aux-cookies/).

export const cookiesSections: LegalSection[] = [
  {
    title: "1. Que sont les cookies",
    body: (
      <>
        <p>Date de dernière mise à jour : 31.12.2025</p>
        <p>
          Les cookies sont de petits fichiers texte enregistrés sur l’appareil
          de l’utilisateur (ordinateur, téléphone, tablette) lors de la
          navigation sur un site internet. Les cookies peuvent soutenir le
          fonctionnement du Site, améliorer sa sécurité et son confort
          d’utilisation, et permettre l’analyse du trafic.
        </p>
      </>
    ),
  },
  {
    title: "2. Qui utilise des cookies",
    body: (
      <>
        <p>Les cookies peuvent être déposés par :</p>
        <ul>
          <li>Indoor Play Concept (cookies internes),</li>
          <li>des tiers, si le Site utilise leurs outils (cookies tiers).</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. À quoi servent les cookies",
    body: (
      <>
        <p>
          Sur le Site, les cookies peuvent être utilisés aux fins suivantes :
        </p>
        <ol>
          <li>
            <p>
              Cookies nécessaires : assurent le bon fonctionnement du Site et de
              ses fonctions essentielles.
            </p>
          </li>
          <li>
            <p>
              Cookies fonctionnels : mémorisent les paramètres et les choix de
              l’utilisateur (par exemple les préférences).
            </p>
          </li>
          <li>
            <p>
              Cookies analytiques : aident à comprendre comment les utilisateurs
              utilisent le Site (statistiques, amélioration des performances).
            </p>
          </li>
          <li>
            <p>
              Cookies marketing : peuvent servir à afficher des contenus adaptés
              ou à mener des actions publicitaires, si de tels outils sont
              utilisés.
            </p>
          </li>
        </ol>
        <p>
          Les catégories effectivement utilisées dépendent de la configuration
          du Site et des consentements accordés.
        </p>
      </>
    ),
  },
  {
    title: "4. Base d’utilisation des cookies et consentement",
    body: (
      <>
        <ul>
          <li>
            <p>
              Les cookies nécessaires peuvent être utilisés sans consentement,
              car ils sont indispensables au fonctionnement du Site.
            </p>
          </li>
          <li>
            <p>
              Pour les cookies analytiques, fonctionnels et marketing, lorsque
              la loi l’exige, nous les utilisons sur la base du consentement de
              l’utilisateur exprimé via le bandeau cookies ou les paramètres de
              confidentialité.
            </p>
          </li>
        </ul>
        <p>
          Vous pouvez retirer votre consentement à tout moment ou modifier vos
          paramètres cookies sur le Site (si un panneau de réglages est
          disponible) ou dans les paramètres de votre navigateur.
        </p>
      </>
    ),
  },
  {
    title: "5. Cookies tiers",
    body: (
      <p>
        Si nous utilisons sur le Site des outils externes (par exemple
        analytiques ou marketing), leurs fournisseurs peuvent déposer leurs
        propres cookies et traiter des données selon leurs propres règles,
        notamment conformément à leurs politiques de confidentialité. Cela
        concerne en particulier les outils de statistiques, de mesure d’audience
        ou de campagnes publicitaires, s’ils sont déployés sur le Site (Google
        Search Console, GA4, Microsoft Clarity).
      </p>
    ),
  },
  {
    title: "6. Comment gérer les cookies dans le navigateur",
    body: (
      <>
        <p>
          Vous pouvez gérer vous-même les cookies dans les paramètres de votre
          navigateur, notamment les bloquer ou les supprimer. Notez que la
          désactivation de certains cookies peut affecter le fonctionnement du
          Site.
        </p>
        <p>
          Les instructions se trouvent dans les paramètres des navigateurs, par
          exemple :
        </p>
        <ul>
          <li>Google Chrome</li>
          <li>Mozilla Firefox</li>
          <li>Microsoft Edge</li>
          <li>Safari</li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Journaux du serveur",
    body: (
      <p>
        Lors de l’utilisation du Site, nos systèmes peuvent enregistrer
        automatiquement des journaux (par exemple adresse IP, heure de la
        requête, informations sur le navigateur) à des fins techniques,
        administratives et de sécurité. Ces données sont utilisées
        principalement pour assurer le bon fonctionnement du Site et le protéger
        contre les abus.
      </p>
    ),
  },
  {
    title: "8. Modifications de la Politique cookies",
    body: (
      <p>
        La Politique cookies peut être mise à jour en cas d’évolutions
        technologiques ou juridiques. La version en vigueur est publiée sur le
        Site.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału fr). */
export const cookiesPage: LegalPageContent = {
  title: "Politique relative aux cookies",
  subtitle: "Protection et traitement des cookies",
  lead: "Découvrez comment nous protégeons vos données personnelles.",
  image: "/images/strony-prawne/hero.avif",
  sections: cookiesSections,
};
