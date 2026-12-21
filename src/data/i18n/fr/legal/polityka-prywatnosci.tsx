import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna – przeniesiona 1:1 z oryginalnej strony fr (/fr/politique-de-confidentialite/).
// Linki e-mail w oryginale fr nie mają atrybutu href (martwe) – przeniesione bez href.

const EMAIL = "hello@indoorplayconcept.com";

export const privacySections: LegalSection[] = [
  {
    title: "1. Informations générales",
    body: (
      <>
        <p>Date de dernière mise à jour : 31.12.2025</p>
        <p>
          La présente Politique de confidentialité décrit les règles de
          traitement des données personnelles par Indoor Play Concept dans le
          cadre de ses activités, incluant la réalisation, l’installation et le
          service d’aires de jeux intérieures en Europe, ainsi que dans le cadre
          de l’utilisation du site internet, des contacts par téléphone et
          e-mail, et de la coopération commerciale.
        </p>
      </>
    ),
  },
  {
    title: "2. Responsable du traitement",
    body: (
      <>
        <p>Le responsable du traitement des données personnelles est :</p>
        <p>
          <strong>Indoor Play Concept</strong>
          <br />
          Aleje Jana Pawła II 13/220A, 37-450 Stalowa Wola, Polska
          <br />
          N° TVA : PL8672111678
          <br />
          Tél. : +48 663 960 969
          <br />
          e-mail: <a>{EMAIL}</a>
          <br />
          Horaires de contact : lun–ven 8:00–16:00
        </p>
      </>
    ),
  },
  {
    title: "3. Quelles données pouvons-nous traiter",
    body: (
      <>
        <p>
          Selon la relation et la finalité, nous pouvons notamment traiter :
        </p>
        <ul>
          <li>
            <p>
              des données d’identification et de contact (par exemple prénom,
              nom, fonction, nom de l’entreprise, e-mail, téléphone),
            </p>
          </li>
          <li>
            <p>
              des données de facturation (par exemple adresse, NIP/TVA,
              informations de facturation),
            </p>
          </li>
          <li>
            <p>
              des données liées à l’exécution du service (par exemple lieu
              d’installation, accords de projet et de service, correspondance),
            </p>
          </li>
          <li>
            <p>
              des données issues de la correspondance et des échanges (contenu
              des demandes, accords),
            </p>
          </li>
          <li>
            <p>
              des données techniques liées à l’utilisation du site (par exemple
              adresse IP, identifiants de cookies, journaux serveur), si vous
              utilisez le Site.
            </p>
          </li>
        </ul>
        <p>
          La fourniture des données est volontaire, mais peut être nécessaire
          pour conclure ou exécuter un contrat, préparer une offre, traiter une
          demande ou respecter des obligations légales.
        </p>
      </>
    ),
  },
  {
    title: "4. Finalités et bases légales du traitement",
    body: (
      <>
        <p>
          Nous traitons les données aux fins suivantes et sur les bases légales
          suivantes :
        </p>
        <ol>
          <li>
            <p>
              Contact et traitement des demandes (téléphone, e-mail, formulaire,
              correspondance)
              <br />
              Base légale : article 6, paragraphe 1, point f du RGPD (intérêt
              légitime du responsable consistant à communiquer et traiter les
              demandes) ou article 6, paragraphe 1, point b du RGPD lorsque les
              actions visent à conclure un contrat.
            </p>
          </li>
          <li>
            <p>
              Préparation d’une offre, conclusion et exécution d’un contrat
              (réalisation, installation, service)
              <br />
              Base légale : article 6, paragraphe 1, point b du RGPD (contrat ou
              mesures précontractuelles).
            </p>
          </li>
          <li>
            <p>
              Règlements, comptabilité, taxes (émission de factures, tenue de la
              documentation)
              <br />
              Base légale : article 6, paragraphe 1, point c du RGPD (obligation
              légale).
            </p>
          </li>
          <li>
            <p>
              <strong>
                Faire valoir des droits et se défendre contre des réclamations
                (par exemple litiges, réclamations)
              </strong>
              <br />
              Base légale : article 6, paragraphe 1, point f du RGPD (intérêt
              légitime du responsable).
            </p>
          </li>
          <li>
            <p>
              Marketing de nos propres services (par exemple envoi
              d’informations commerciales aux clients ayant fourni des données
              dans le cadre de la coopération)
              <br />
              Base légale : article 6, paragraphe 1, point f du RGPD (intérêt
              légitime) ou article 6, paragraphe 1, point a du RGPD
              (consentement) si requis, ainsi que les dispositions relatives aux
              communications électroniques (si applicables).
            </p>
          </li>
          <li>
            <p>
              Exploitation et sécurisation du Site (statistiques, sécurité,
              prévention des abus)
              <br />
              Base légale : article 6, paragraphe 1, point f du RGPD (intérêt
              légitime).
            </p>
          </li>
        </ol>
      </>
    ),
  },
  {
    title: "5. Destinataires des données",
    body: (
      <>
        <p>
          Les données peuvent être transmises à des entités qui nous assistent
          dans la conduite de nos activités, uniquement dans la mesure
          nécessaire, notamment:
        </p>
        <ul>
          <li>
            <p>aux prestataires informatiques et d’hébergement,</p>
          </li>
          <li>
            <p>aux fournisseurs de messagerie et d’outils de communication,</p>
          </li>
          <li>
            <p>au cabinet comptable et aux conseillers,</p>
          </li>
          <li>
            <p>
              aux sous-traitants et partenaires réalisant des services (par
              exemple installation, service, transport), si cela est nécessaire
              à l’exécution du contrat,
            </p>
          </li>
          <li>
            <p>aux sociétés de messagerie et de transport,</p>
          </li>
          <li>
            <p>aux autorités publiques compétentes lorsque la loi l’exige.</p>
          </li>
        </ul>
        <p>
          Nous concluons, lorsque cela est requis, des accords de sous-traitance
          (traitement des données) avec les entités qui traitent des données
          pour notre compte.
        </p>
      </>
    ),
  },
  {
    title: "6. Transfert de données en dehors de l’Espace économique européen",
    body: (
      <p>
        En principe, nous traitons les données au sein de l’EEE. Si, en raison
        des outils que nous utilisons (par exemple messagerie, hébergement,
        analyse), un transfert de données en dehors de l’EEE a lieu, nous
        mettrons en place des garanties appropriées exigées par le RGPD,
        notamment les clauses contractuelles types.
      </p>
    ),
  },
  {
    title: "7. Durée de conservation des données",
    body: (
      <>
        <p>
          Nous conservons les données pendant une durée dépendant de la
          finalité:
        </p>
        <ul>
          <li>
            <p>
              données relatives aux contrats et à l’exécution des services :
              pendant la durée du contrat puis pendant le délai de prescription
              des réclamations,
            </p>
          </li>
          <li>
            <p>
              documents comptables et fiscaux : pendant la durée exigée par la
              loi,
            </p>
          </li>
          <li>
            <p>
              données traitées sur la base du consentement : jusqu’au retrait du
              consentement ou à l’atteinte de la finalité.
            </p>
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "8. Droits des personnes concernées",
    body: (
      <>
        <p>Vous avez le droit de:</p>
        <ul>
          <li>
            <p>accéder à vos données,</p>
          </li>
          <li>
            <p>rectifier vos données,</p>
          </li>
          <li>
            <p>effacer vos données,</p>
          </li>
          <li>
            <p>limiter le traitement,</p>
          </li>
          <li>
            <p>obtenir la portabilité de vos données,</p>
          </li>
          <li>
            <p>
              vous opposer au traitement (lorsque la base est l’intérêt
              légitime),
            </p>
          </li>
          <li>
            <p>
              retirer votre consentement à tout moment (si le traitement est
              fondé sur le consentement), sans affecter la licéité du traitement
              effectué avant le retrait.
            </p>
          </li>
        </ul>
        <p>
          Pour exercer vos droits, contactez-nous : <a>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "9. Droit d’introduire une réclamation",
    body: (
      <p>
        Si vous estimez que nous traitons vos données de manière illégale, vous
        avez le droit d’introduire une réclamation auprès d’une autorité de
        contrôle. En Pologne, il s’agit du Président de l’Office de protection
        des données personnelles (UODO).
      </p>
    ),
  },
  {
    title: "10. Prise de décision automatisée et profilage",
    body: (
      <p>
        Nous ne prenons pas de décisions vous concernant fondées exclusivement
        sur un traitement automatisé, y compris le profilage, qui produiraient
        des effets juridiques ou vous affecteraient de manière significative de
        façon similaire.
      </p>
    ),
  },
  {
    title: "11. Sécurité",
    body: (
      <p>
        Nous appliquons des mesures techniques et organisationnelles appropriées
        afin de protéger les données contre la perte, l’accès non autorisé, la
        modification ou la divulgation.
      </p>
    ),
  },
  {
    title: "12. Modifications de la Politique de confidentialité",
    body: (
      <p>
        Nous pouvons mettre à jour la Politique de confidentialité en cas de
        changements dans la législation, la technologie ou nos modalités de
        fonctionnement. La version en vigueur est publiée sur le Site.
      </p>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału fr). */
export const privacyPage: LegalPageContent = {
  title: "Politique de confidentialité",
  subtitle: "Protection et traitement de vos données",
  lead: "Découvrez comment nous protégeons vos données personnelles.",
  image: "/images/strony-prawne/hero.avif",
  sections: privacySections,
};
