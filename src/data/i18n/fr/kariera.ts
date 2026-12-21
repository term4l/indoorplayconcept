// Treści strony /fr/carriere/ – 1:1 z oryginału fr.
import { pages } from "./pages";

export type CareerTile = { title: string; text: string };

export type JobOffer = {
  title: string;
  type: string;
  columns: { title: string; items: string[] }[];
  note: string;
};

export const careerHero = {
  kicker: "Carrière",
  title: "Rejoignez Indoor Play Concept",
  lead: "Nous concevons et construisons des aires de jeux intérieures. Nous recherchons des personnes qui veulent allier esthétique, sécurité et impact réel sur le produit final.",
  image: "/images/kariera/hero.webp",
};

export const whyUs: CareerTile[] = [
  {
    title: "Un impact concret",
    text: "Chaque équipe - de la conception au service client, jusqu’à l’installation - contribue au résultat final chez l’investisseur.",
  },
  {
    title: "Travail d’équipe",
    text: "Nous misons sur la collaboration et une circulation rapide de l’information - les décisions sont prises ensemble et chaque avis compte.",
  },
  {
    title: "Développement et stabilité",
    text: "Nous proposons des formations, des standards clairs et des conditions de collaboration stables, qui vous permettent de progresser dans votre spécialité.",
  },
];

export const recruitmentSteps: CareerTile[] = [
  { title: "1) Candidature", text: "Envoyez votre CV ou votre portfolio, ainsi que quelques mots sur vous." },
  { title: "2) Court échange", text: "30 minutes en ligne pour parler de votre expérience et de votre façon de travailler." },
  { title: "3) Mini-mission", text: "Un petit cas technico-créatif." },
];

const CLOSING_NOTE = "Si vous souhaitez travailler dans une équipe qui crée des espaces créatifs et sûrs pour les enfants - envoyez votre candidature.";

const customerServiceRequirements = (language: string) => [
  `Excellente maîtrise ${language} (oral et écrit).`,
  "Anglais à un niveau opérationnel - apprécié.",
  "Capacité à communiquer clairement et avec professionnalisme.",
  "Bonne organisation et sens du détail.",
  "Une expérience en service client est un atout.",
];

const customerServiceOffer = [
  "Un emploi stable et une évolution dans le B2B.",
  "Une formation d’intégration et le soutien de l’équipe.",
  "La possibilité de travailler en mode hybride.",
  "Des conditions attractives et des primes liées aux projets.",
  "Un contact quotidien avec des clients internationaux.",
];

export const jobOffers: JobOffer[] = [
  {
    title: "Designer 3D (aires de jeux)",
    type: "Temps plein",
    columns: [
      {
        title: "Missions",
        items: [
          "Modélisation en 3D des concepts et des implantations des zones de jeu.",
          "Préparation des plans techniques et des récapitulatifs.",
          "Sélection des matériaux et des couleurs selon la bibliothèque de l’entreprise.",
          "Collaboration avec la production et l’équipe de montage lors de la mise en œuvre.",
          "Vérification des solutions sous l’angle de la sécurité.",
        ],
      },
      {
        title: "Profil recherché",
        items: [
          "Expérience en modélisation 3D.",
          "Capacité à lire et à produire une documentation 2D.",
          "Sens de l’esthétique et de l’espace.",
          "Anglais, français, néerlandais ou allemand à un niveau opérationnel (une seule langue suffit).",
          "Atout: connaissance des normes du secteur (p. ex. EN 1176), travail des couleurs sans phototextures.",
          "Rigueur, respect des délais, esprit d’équipe.",
        ],
      },
      {
        title: "Nous offrons",
        items: [
          "Une collaboration stable et un impact réel sur le produit.",
          "Le matériel et les logiciels nécessaires.",
          "Le soutien d’une équipe expérimentée et des retours rapides.",
          "Un budget pour le développement et les formations.",
          "Des horaires flexibles en mode hybride.",
        ],
      },
    ],
    note: "Postulez si vous avez un portfolio présentant des implantations spatiales (pas uniquement des produits) - un lien vers Behance, Drive ou GitLab est bienvenu.",
  },
  {
    title: "Spécialiste du service client (néerlandais)",
    type: "Temps plein",
    columns: [
      {
        title: "Missions",
        items: [
          "Contact par e-mail et par téléphone avec des clients en Belgique et aux Pays-Bas.",
          "Accompagnement des investisseurs lors des demandes, des briefs et des offres.",
          "Coordination de tâches administratives simples et de la documentation.",
          "Collaboration étroite avec l’équipe de conception et l’équipe de montage.",
          "Développement de relations clients positives et durables.",
        ],
      },
      { title: "Profil recherché", items: customerServiceRequirements("du néerlandais") },
      { title: "Nous offrons", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Spécialiste du service client (allemand)",
    type: "Temps plein",
    columns: [
      {
        title: "Missions",
        items: [
          "Contact par e-mail et par téléphone avec des clients en Allemagne et en Autriche.",
          "Accompagnement des investisseurs lors des demandes et de la préparation des offres.",
          "Coordination de tâches administratives simples et de la documentation.",
          "Collaboration étroite avec l’équipe de conception et la logistique.",
          "Développement de relations clients positives et durables.",
        ],
      },
      { title: "Profil recherché", items: customerServiceRequirements("de l’allemand") },
      { title: "Nous offrons", items: customerServiceOffer },
    ],
    note: CLOSING_NOTE,
  },
  {
    title: "Spécialiste du service client (français)",
    type: "Temps plein",
    columns: [
      {
        title: "Missions",
        items: [
          "Contact par e-mail et par téléphone avec des clients en France et en Belgique.",
          "Accompagnement des investisseurs dans la préparation des demandes et des offres.",
          "Coordination des tâches administratives courantes.",
          "Collaboration étroite avec l’équipe de conception et l’équipe de montage.",
          "Développement de relations et suivi des clients francophones.",
        ],
      },
      {
        title: "Profil recherché",
        items: [
          "Excellente maîtrise du français (oral et écrit).",
          "Anglais ou polonais à un niveau opérationnel - apprécié.",
          "Sens du relationnel et grand professionnalisme.",
          "Bonne organisation et autonomie.",
          "Une expérience en service client est un atout.",
        ],
      },
      {
        title: "Nous offrons",
        items: [
          "Un emploi stable au sein d’une entreprise en croissance.",
          "Une formation d’intégration et un soutien continu de l’équipe.",
          "La possibilité de travailler à distance ou en hybride.",
          "Une rémunération attractive et des primes liées aux résultats.",
          "Un travail dans un environnement international.",
        ],
      },
    ],
    note: CLOSING_NOTE,
  },
];

/** Przyciski „Postuler maintenant” prowadzą w oryginale fr do /fr/contact-3/. */
export const APPLY_HREF = pages.kontakt!.path;
