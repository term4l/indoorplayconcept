/** Teksty widoku „À propos de nous” (/fr/a-propos-de-nous/) – 1:1 z oryginału fr; struktura jak src/data/content/o-nas-view.tsx. */
import type { ReactNode } from "react";

export type IconBoxIcon = "puzzle" | "cog" | "users";

const boxes: { icon: IconBoxIcon; body: ReactNode }[] = [
  {
    icon: "puzzle",
    body: (
      <>
        <b>Indoor Play Concept </b>est une entreprise familiale née d’une conviction simple : chaque espace peut être
        unique si on l’aborde avec cœur et attention. Nous traitons chaque projet individuellement, en écoutant la
        vision de l’investisseur, car nous croyons que le dialogue et la compréhension des besoins sont la clé d’un bon
        projet. Nous ne promettons jamais l’impossible. Nous préférons parler avec honnêteté, même si cela implique un
        chemin plus exigeant. Pour nous, la parole tenue, la qualité et le respect des délais sont trois valeurs que
        nous ne sacrifions jamais.
      </>
    ),
  },
  {
    icon: "cog",
    body: (
      <>
        <b>Nous concevons, fabriquons et installons des aires de jeux intérieures soft play.</b> Tout ce que nous
        créons est réalisé chez nous, en Pologne, de l’idée au module final. Nous ne faisons pas les choses à moitié et
        nous n’utilisons pas de matériaux d’origine incertaine. Nous pensons que la sécurité et la robustesse ne sont
        pas un plus, mais la base. Nous avons réalisé des projets très variés, des petits espaces aux grandes zones,
        mais chacun a pour nous la même valeur. Quelle que soit l’ampleur du projet, chaque client est traité sur un
        pied d’égalité, car le respect de la collaboration ne dépend pas de la taille de l’investissement.
      </>
    ),
  },
  {
    icon: "users",
    body: (
      <>
        Avec le temps, nous avons compris que dans ce secteur, on ne peut pas rester immobile. C’est pourquoi nous
        évoluons en permanence : nous apprenons, testons de nouvelles solutions, affinons nos processus et cherchons de
        meilleures façons d’allier sécurité, esthétique et fonctionnalité. Notre devise est de toujours laisser une
        excellente impression. Une impression qui ne demande aucune explication, mais qui apporte sérénité et
        satisfaction d’un travail bien fait. Nous considérons un projet terminé seulement lorsque le client dispose de
        la documentation complète, des certifications et de la certitude qu’il peut compter sur nous. En réalité, nous
        savons que la collaboration ne se termine jamais, car de bonnes relations mènent toujours à de nouvelles
        histoires communes.
      </>
    ),
  },
];

export const oNasView = {
  intro: {
    kicker: "À propos de nous",
    title: "Découvrez Indoor Play Concept",
    lead: "Nous créons des aires de jeux sûres, innovantes et fiables. Découvrez notre mission, nos valeurs et notre équipe.",
  },
  whoWeAre: {
    heading: "Qui sommes-nous ?",
    boxes,
  },
  mission: { heading: "Notre mission" },
  why: { heading: "Pourquoi choisir IPC ?" },
  offer: { heading: "Ce que nous offrons" },
  safety: { heading: "Sécurité et qualité" },
  team: {
    eyebrow: "ÉQUIPE",
    heading: "Les personnes qui font Indoor Play Concept",
    imageTitle: "Indoor Play Concept Team (1)",
  },
  founder: {
    eyebrow: "FONDATEUR",
    heading: "Rafał Nowicki",
    imageTitle: "Rafał Nowicki",
  },
  cta: {
    heading: "Parlons de votre idée",
    text: "Si vous envisagez de créer ou de moderniser une aire de jeux, contactez-nous simplement. Nous serons ravis d’échanger sur les possibilités, de vous indiquer par où commencer et de réfléchir ensemble à ce qui a le plus de sens pour votre établissement. Sans engagement, mais avec une implication totale et une expertise concrète.",
    button: "Planifier un appel",
  },
};
