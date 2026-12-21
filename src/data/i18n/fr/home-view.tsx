/** Teksty strony głównej (/fr/) – z oryginału fr; struktura jak src/data/content/home-view.tsx. */
import type { ReactNode } from "react";
import type { ArrangementScale } from "@/data/content/home";

export type Arrangement = {
  scale: ArrangementScale;
  eyebrow: string;
  title: string;
  body: ReactNode;
  alt: string;
};

const arrangements: Arrangement[] = [
  {
    scale: "s",
    eyebrow: "petites aires de jeux",
    title: "Petits espaces (30 à 100 m²)",
    alt: "Concept 3D d’une petite aire de jeux dans un établissement de restauration",
    body: (
      <>
        <p>
          Une zone de jeu compacte est un ajout discret qui attire naturellement les familles avec de jeunes enfants.
          Les enfants bénéficient d’un espace sûr pour jouer, tandis que les parents profitent confortablement de votre
          offre dans un restaurant, un café ou tout lieu de service. C’est une stratégie simple et efficace : les
          enfants jouent, les parents restent plus longtemps, consomment davantage et reviennent plus souvent. Un{" "}
          <b>fabricant de parcs de jeux intérieurs</b> vous aide à optimiser cet effet.
        </p>
        <p>
          Sur 30 à 100 m², vous pouvez créer une zone modulaire et attractive qui prend peu de place tout en offrant
          mouvement et plaisir aux enfants. C’est un investissement qui fonctionne presque de lui-même : il augmente le
          temps de présence, stimule les ventes et attire les familles, sans nécessiter d’attraction phare ni de
          marketing intensif. Avec un <b>fabricant de parcs de jeux intérieurs</b>, cette zone devient un levier
          concret.
        </p>
        <p>
          Dans ce format, l’aire de jeux est un outil business : ce n’est pas l’attraction principale du lieu, mais elle
          soutient efficacement le chiffre d’affaires en apportant confort et sécurité aux familles, avec un retour sur
          investissement mesurable. Un <b>fabricant de parcs de jeux intérieurs</b> vous aide à rendre ce ROI tangible.
        </p>
      </>
    ),
  },
  {
    scale: "m",
    eyebrow: "aires de jeux de taille moyenne",
    title: "Lieux moyens (100 à 700 m²)",
    alt: "Concept 3D d’une aire de jeux de taille moyenne",
    body: (
      <>
        <p>
          À cette échelle, les structures peuvent fonctionner avec succès comme lieux de divertissement autonomes, et
          elles s’intègrent aussi très bien dans un complexe plus large, en générant des revenus indépendamment des
          autres éléments de l’investissement. Un <b>fabricant de parcs de jeux intérieurs</b> dimensionne le projet
          pour cette rentabilité.
        </p>
        <p>
          Pour ce type de projets, il vaut la peine de planifier une stratégie d’extension dès le départ afin que le
          lieu reste attractif et continue d’attirer des visiteurs, sans risque de lassitude locale. Ajouter
          régulièrement de nouveaux modules ou attractions renforce la fidélité et maintient une forte fréquentation.
          Un <b>fabricant de parcs de jeux intérieurs</b> peut préparer cette évolution de façon modulaire.
        </p>
        <p>
          Sur 100 à 700 m², il est possible de concevoir un large éventail d’attractions sportives et de loisirs, des
          zones de mouvement actif aux espaces thématiques. La forme finale du projet dépend surtout de la hauteur du
          bâtiment, mais à cette échelle les contraintes sont bien plus faibles que dans les lieux plus petits. Un{" "}
          <b>fabricant de parcs de jeux intérieurs</b> exploite mieux la hauteur et les flux.
        </p>
        <p>
          Avant de choisir un emplacement, assurez-vous que le bâtiment offre suffisamment de places de stationnement,
          un accès pratique aux transports publics et une infrastructure capable de gérer efficacement un grand nombre
          de visiteurs. Un <b>fabricant de parcs de jeux intérieurs</b> peut aussi valider les besoins opérationnels.
        </p>
        <p>
          Ce sont des facteurs clés qui influencent le confort des visiteurs et donc un retour sur investissement plus
          stable et plus rapide. Un <b>fabricant de parcs de jeux intérieurs</b> tient compte de ces points dès l’audit.
        </p>
      </>
    ),
  },
  {
    scale: "xl",
    eyebrow: "grandes aires de jeux",
    title: "Grands halls (700 à 2000+ m²)",
    alt: "Concept 3D d’un grand hall de divertissement FEC",
    body: (
      <>
        <p>
          Les grands halls de 700 à 2000+ m² sont des investissements d’envergure nationale, capables de devenir une
          icône de divertissement et de prestige, d’attirer des clients depuis une large zone et de générer une
          fréquentation régulière. Un <b>fabricant de parcs de jeux intérieurs</b> structure l’offre pour cette
          ambition.
        </p>
        <p>
          Dès la phase de planification, il est nécessaire de créer un master plan incluant un mix attractif de zones
          pour enfants, ados et adultes, de l’espace pour des extensions futures, ainsi que l’intégration de systèmes
          modernes de gestion, de files d’attente et d’analytics. Un <b>fabricant de parcs de jeux intérieurs</b>{" "}
          coordonne ces éléments.
        </p>
        <p>
          Ce type d’installation exige des flux de circulation bien planifiés, une grande capacité, une infrastructure
          back office étendue et des normes de sécurité au plus haut niveau, afin d’assurer une exploitation fluide et
          le confort des visiteurs. Un <b>fabricant de parcs de jeux intérieurs</b> sécurise l’opérationnel dès la
          conception.
        </p>
        <p>
          À cette échelle, il est aussi crucial d’intégrer l’architecture du bâtiment dès la conception et de prévoir
          des espaces fonctionnels, comme des vestiaires et des zones de casiers, ce qui élève nettement le niveau de
          service. Un <b>fabricant de parcs de jeux intérieurs</b> traduit cela en parcours visiteurs efficaces.
        </p>
        <p>
          Pour se démarquer de la concurrence, les éléments premium comptent aussi : attractions interactives,
          scénographie et design soignés, marque unique et expérience client complète, soutenue par une stratégie
          marketing et un cadre événementiel prestigieux. Un <b>fabricant de parcs de jeux intérieurs</b> peut créer
          cette cohérence de marque.
        </p>
      </>
    ),
  },
];

export const homeView = {
  hero: {
    title: "fabricant de parcs de jeux intérieurs",
    kicker: "Coûts réalistes • Décisions partagées • Résultats atteignables",
    heading: (
      <>
        Fabricant de parcs de jeux intérieurs
        <br /> Solutions sur mesure pour votre activité
      </>
    ),
    sub: "Des cafés aux grands parcs FEC",
    lead: (
      <>
        Dans notre bibliothèque, vous trouverez des designs de structures soft play indoor de différentes tailles. En
        tant que <strong>fabricant de parcs de jeux intérieurs</strong>, nous créons aussi un concept d’aire de jeux
        adapté à votre budget et à votre espace, et nous présentons tous les coûts de manière transparente, option par
        option.
      </>
    ),
    cta: "Découvrez des projets exemples et leurs coûts de mise en œuvre",
  },
  projects: {
    eyebrow: "IPC, fabricant de parcs de jeux intérieurs, nos projets",
    title:
      "Produits et modules, nous les combinons en un système cohérent de parc de jeux indoor, conçu par un fabricant de parcs de jeux intérieurs",
    aside: "Décidez de ce dont vous avez besoin",
    cta: "Découvrez des projets créés par nos designers",
  },
  arrangements: {
    title: "Exemples d’aménagements, fabricant de parcs de jeux intérieurs des micro espaces aux grands FEC",
    aside: "Voyez comment exploiter le potentiel de votre lieu avec un fabricant de parcs de jeux intérieurs",
    carouselLabel: "Exemples d’aménagements",
    cta: "PROJETS ADAPTÉS À CETTE ÉCHELLE",
    mediaLabel: "Concept 3D",
    items: arrangements,
  },
  process: {
    title: "Processus de collaboration",
    aside:
      "Un parcours clair de l’audit au développement du lieu, décisions partagées et contrôle des coûts à chaque étape avec un fabricant de parcs de jeux intérieurs",
    carouselLabel: "Processus de collaboration",
    ctaText: (
      <>
        Commençons par un bref appel, après lequel vous recevrez une première option chiffrée sous 48 heures, préparée
        par un fabricant de parcs de jeux intérieurs.
      </>
    ),
    cta: "Voir le processus de collaboration",
  },
  faq: {
    title: "D’abord un diagnostic et des options, ensuite une décision partagée",
    aside: "Pas de surprises de coûts. Des réponses claires aux préoccupations les plus fréquentes",
    carouselLabel: "Questions fréquentes",
    cta: "Trouvez les réponses à vos questions",
  },
  caseStudies: {
    eyebrow: "fabricant de parcs de jeux intérieurs – nos réalisations",
    title: "Études de cas",
    before: {
      src: "/images/home/przed.webp",
      alt: "FEC Belgique — modernisation du parc de trampolines — avant",
    },
    after: {
      src: "/images/home/po.webp",
      alt: "FEC Belgique — modernisation du parc de trampolines — après",
    },
    cardTitle: "FEC Belgique — modernisation du parc de trampolines",
    tags: "Sécurité • nouvelles zones • offre plus diversifiée",
    body: (
      <>
        <p>
          <strong>Objectif de l’investisseur</strong> : améliorer la sécurité et renforcer l’attractivité de l’offre du
          parc de trampolines, dont l’aménagement était en partie incorrect. L’absence de sols sécurisés et le nombre
          limité d’attractions entraînaient une baisse de la satisfaction des visiteurs et rendaient difficile le
          maintien d’un avantage concurrentiel. Un <strong>fabricant de parcs de jeux intérieurs</strong> doit aussi
          traiter ces enjeux de sécurité et d’expérience.
        </p>
        <p>
          <strong>Notre solution</strong> : nous avons démonté une partie des trampolines existants et créé deux zones,
          l’une pour les plus petits et l’autre pour les enfants plus âgés. Nous avons introduit des jeux interactifs
          Rugged Interactive dans la zone des plus grands et ajouté un terrain de sport avec des modules interactifs
          ainsi qu’un AirCourt d’AirTrack Factory dans la zone trampolines. Cette approche s’inscrit dans la logique
          d’un <strong>fabricant de parcs de jeux intérieurs</strong> orienté performance.
        </p>
        <p>
          <strong>Résultat business</strong> : le site a gagné une offre complète et diversifiée, adaptée à différents
          groupes d’âge, a prolongé le temps de présence des visiteurs et a amélioré la rotation des clients. La
          modernisation a renforcé l’image du FEC comme un lieu sûr et innovant, soutenu par un{" "}
          <strong>fabricant de parcs de jeux intérieurs</strong> expérimenté.
        </p>
      </>
    ),
    cta: "Parlons d’un projet dans ce style avec un fabricant de parcs de jeux intérieurs",
  },
  testimonials: {
    title: "Avis de nos clients",
    aside: "Les résultats comptent plus que les déclarations",
    carouselLabel: "Avis de nos clients",
  },
  magazine: {
    title: "Play Magazine / Inspiration / Connaissances / Conseils",
    aside:
      "Restez informé : une source pratique de connaissances sur les aires de jeux, proposée par un fabricant de parcs de jeux intérieurs",
    cta: "Voir comment se préparer à l’investissement",
  },
  about: {
    title: "À propos de nous",
    aside:
      "Fabricant de parcs de jeux intérieurs et de zones soft play. Nous concevons, fabriquons et installons des solutions qui ont un impact réel sur la fréquentation, les anniversaires et les revenus",
    eyebrow: "leader du secteur des aires de jeux intérieures",
    cardTitle: "Indoor Play Concept",
    body: (
      <>
        <p>
          Nous concevons des espaces qui contribuent à votre succès. Nous combinons un design engageant, une
          construction sûre et un ROI mesurable. Nous commençons par un audit détaillé et un concept 3D avec chiffrage,
          puis nous assumons l’entière responsabilité de chaque étape, de la production à l’installation, jusqu’à la
          mise en service du site, en tant que <strong>fabricant de parcs de jeux intérieurs</strong>.
        </p>
        <p>
          Nous ne terminons pas la collaboration le jour de l’installation : nous vous accompagnons aussi après
          l’ouverture, en proposant service, conseil et assistance technique continue. Vous avez ainsi la certitude que
          votre aire de jeux reste moderne et rentable pendant des années, avec un{" "}
          <strong>fabricant de parcs de jeux intérieurs</strong> engagé.
        </p>
        <p>
          Vous investissez non seulement dans un projet, mais aussi dans une relation où nous sommes du même côté, du
          premier croquis jusqu’au support au quotidien, avec un <strong>fabricant de parcs de jeux intérieurs</strong>.
        </p>
      </>
    ),
    cta: "Découvrez qui nous sommes et comment nous travaillons comme fabricant de parcs de jeux intérieurs",
  },
  contact: {
    eyebrow: "Vous avez une question sur les aires de jeux ?",
    title:
      "Vous avez de l’espace disponible ? Transformez-le en investissement aux résultats attendus, avec un fabricant de parcs de jeux intérieurs",
    lead: "Planifiez un appel de 30 minutes. Nous définirons les priorités et vous conseillerons sur les actions à mener en premier.",
  },
};
