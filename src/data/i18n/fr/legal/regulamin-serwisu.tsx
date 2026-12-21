import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść prawna – przeniesiona 1:1 z oryginalnej strony fr (/fr/conditions-dutilisation-du-site/).
// Linki e-mail w oryginale fr nie mają atrybutu href (martwe) – przeniesione bez href.

const EMAIL = "hello@indoorplayconcept.com";

export const termsSections: LegalSection[] = [
  {
    title: "Introduction",
    body: (
      <>
        <p>Date de dernière mise à jour : 4 octobre 2025</p>
        <p>
          Les présentes conditions (« Conditions ») définissent les règles
          d’utilisation du site{" "}
          <a href="http://www.indoorplayconcept.com">
            www.indoorplayconcept.com
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "1. Dispositions générales",
    body: (
      <ul>
        <li>
          Le propriétaire du site est Indoor Play Concept, Aleje Jana Pawła II
          13/220A, 37-450 Stalowa Wola, Pologne.
        </li>
        <li>
          L’utilisation du site implique l’acceptation des présentes Conditions.
        </li>
        <li>
          Contact : <a>{EMAIL}</a>
        </li>
      </ul>
    ),
  },
  {
    title: "2. Portée des services et fonctionnalités",
    body: (
      <ul>
        <li>
          Le site a un caractère informatif et de présentation et concerne la
          conception, la production et l’installation d’aires de jeux
          intérieures.
        </li>
        <li>
          Nous mettons à disposition des formulaires : contact, recrutement
          (Carrière) et fournisseurs (Fournisseurs) pour transmettre des
          demandes et des offres.
        </li>
        <li>
          Le site ne propose pas de vente en ligne ni de paiements
          électroniques.
        </li>
      </ul>
    ),
  },
  {
    title: "3. Règles d’utilisation du site",
    body: (
      <ul>
        <li>
          Utilisez le site conformément à la loi, aux bonnes mœurs et aux
          présentes Conditions.
        </li>
        <li>
          Il est interdit de publier des contenus illégaux, offensants,
          publicitaires (spam) ou portant atteinte aux droits de tiers.
        </li>
        <li>
          Sont interdites les actions susceptibles de perturber le
          fonctionnement du site (par exemple, tentatives d’attaque, scripts
          d’automatisation).
        </li>
        <li>
          L’utilisation des données de contact à des fins marketing nécessite
          l’accord préalable du propriétaire du site.
        </li>
      </ul>
    ),
  },
  {
    title: "4. Responsabilité",
    body: (
      <ul>
        <li>
          Nous nous efforçons de veiller à ce que les informations figurant sur
          le site soient à jour et fiables ; toutefois, des omissions ou des
          changements après publication peuvent survenir.
        </li>
        <li>
          Le site peut contenir des liens vers des sites externes. Nous ne
          sommes pas responsables des contenus ni des politiques de
          confidentialité des tiers.
        </li>
        <li>
          Les contenus du site sont fournis à titre informatif et ne constituent
          pas une offre au sens du Code civil.
        </li>
      </ul>
    ),
  },
  {
    title: "5. Droits d’auteur",
    body: (
      <ul>
        <li>
          Les éléments du site (textes, graphiques, photos, projets, vidéos)
          sont protégés par le droit d’auteur. Titulaire des droits : Indoor
          Play Concept, IPC Rafał Nowicki, ou les concédants de licence.
        </li>
        <li>
          La copie et la diffusion des contenus sans accord écrit sont
          interdites, sauf mention expresse contraire.
        </li>
      </ul>
    ),
  },
  {
    title: "6. Données personnelles et contact",
    body: (
      <>
        <p>
          Les règles relatives au traitement des données personnelles et aux
          cookies sont décrites dans la Politique de confidentialité et la
          Politique relative aux cookies.
        </p>
        <p>
          Pour toute question relative au site, veuillez nous contacter :{" "}
          <a>{EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    title: "7. Modifications des Conditions et droit applicable",
    body: (
      <ul>
        <li>
          Indoor Play Concept se réserve le droit de modifier les présentes
          Conditions ; la nouvelle version s’applique à compter de sa
          publication sur le site.
        </li>
        <li>Pour les questions non réglées, le droit polonais s’applique.</li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału fr). */
export const termsPage: LegalPageContent = {
  title: "Conditions d’utilisation du site",
  subtitle: "Règles d’utilisation du site",
  lead: "Des règles claires, des responsabilités et des droits pour les utilisateurs.",
  image: "/images/strony-prawne/hero.avif",
  sections: termsSections,
};
