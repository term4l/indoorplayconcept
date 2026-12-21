/** Teksty widoku Dostawcy (/fr/collaboration-2/) – z oryginału fr; struktura jak src/data/content/dostawcy-view.tsx. */
import type { DostawcyCard, DostawcyTextField } from "@/data/content/dostawcy-view";

export const dostawcyView = {
  intro: {
    kicker: "Collaboration",
    title: "Devenez notre fournisseur",
    lead: "Nous recherchons des partenaires de production qui prennent la qualité, la sécurité et le respect des délais aussi au sérieux que nous.",
    image: "/images/dostawcy/hero.webp",
  },
  why: {
    heading: "Pourquoi collaborer avec nous",
    items: [
      {
        title: "Demande constante",
        text: "Nous réalisons des projets pour des investisseurs en Pologne et dans l’UE. Nous recherchons des fournisseurs éprouvés de composants pour aires de jeux intérieures.",
      },
      {
        title: "Standards clairs",
        text: "Nous travaillons sur la base de normes et de checklists (notamment EN 1176), ce qui rend la collaboration prévisible.",
      },
      {
        title: "Approche partenariale",
        text: "Nous recherchons des solutions dans l’ensemble du secteur. Si votre produit apporte une réelle valeur à l’investisseur, nous l’intégrerons volontiers.",
      },
    ] satisfies DostawcyCard[],
  },
  steps: {
    heading: "Comment se déroule la collaboration",
    items: [
      {
        title: "1) Candidature",
        text: "Envoyez des informations sur votre entreprise, vos capacités de production et vos certificats. Ajoutez des photos ou un portfolio.",
      },
      {
        title: "2) Vérification",
        text: "Nous vérifions la conformité aux exigences (matériaux, tolérances, conception, normes, lead time, MOQ).",
      },
      {
        title: "3) Phase pilote",
        text: "Nous commençons par une petite série ou des échantillons. Lorsque la qualité et les délais sont au rendez-vous, nous vous ajoutons à notre base de fournisseurs réguliers.",
      },
    ] satisfies DostawcyCard[],
  },
  invite: {
    heading: "Invitation pour les fabricants et les fournisseurs",
    title: "Produisez-vous des solutions susceptibles d’apporter de la valeur ?",
    text: "Si vous pensez que vos produits ou composants répondent à des standards élevés de qualité et de sécurité et qu’ils contribuent à améliorer la durabilité, l’ergonomie ou l’esthétique de nos réalisations, présentez-nous votre offre. Nous nous intéressons notamment à:",
    interests: [
      "éléments structurels et fixations,",
      "mousses, tissus, filets,",
      "éléments en plastique, caoutchouc, contreplaqué, acier et aluminium,",
      "éclairage, modules interactifs, modules sensoriels,",
      "revêtements, finitions, accessoires de montage.",
      "des attractions que nous pouvons considérer comme pertinentes pour nos projets.",
    ],
  },
  form: {
    heading: "Candidature fournisseur",
    submit: "envoyer une demande",
    success: "Merci ! Votre candidature a bien été envoyée – nous vous répondrons après vérification.",
    textFields: [
      { name: "name", label: "Nom de l’entreprise", autoComplete: "organization" },
      { name: "email", label: "Adresse e-mail", type: "email", autoComplete: "email" },
      { name: "phone", label: "Téléphone", type: "tel", autoComplete: "tel" },
      // "website" jest zajęte przez honeypot formularza, stąd "www".
      { name: "www", label: "Site web / catalogue en ligne", autoComplete: "url" },
      { name: "region", label: "Zone de livraison (PL/UE/autres)" },
      { name: "categories", label: "Catégories de produits (p. ex. mousses, métal, filets)" },
      { name: "moq", label: "MOQ/modèle de tarification (p. ex. pièces/mètre linéaire/m2)" },
      { name: "certificates", label: "Certificats/normes (p. ex. EN 1176, ISO 9001)" },
      { name: "portfolio", label: "Lien vers le portfolio/photos (Drive/WeTransfer)", full: true },
    ] satisfies DostawcyTextField[],
    capabilities: {
      label: "Capacités de production (matériaux, tolérances, dimensions, capacités, lead time)",
      placeholder: "Capacités de production (matériaux, tolérances, dimensions, capacités, lead time)",
    },
    message: {
      label: "Décrivez brièvement la collaboration proposée : ce que vous apportez, vos atouts, des réalisations exemples.",
      placeholder: "Décrivez brièvement la collaboration proposée : ce que vous apportez, vos atouts, des réalisations exemples.",
    },
    consent: "J’accepte d’être contacté au sujet de la demande. Nous utiliserons les données uniquement pour répondre.",
    note: <>Ou écrivez directement à : hello@indoorplayconcept.com</>,
  },
  faq: {
    heading: "Questions fréquentes",
    items: [
      {
        title: "Que recherchons-nous ?",
        text: "La qualité, la reproductibilité et le respect des délais. Nous privilégions les fournisseurs capables de proposer des améliorations et de prendre en compte l’ensemble du cycle de vie du produit.",
      },
      {
        title: "Comment évaluons-nous ?",
        text: "Échantillons, références, conformité aux normes, flexibilité des séries, transparence des prix et lead time. Nous commençons par une phase pilote.",
      },
      {
        title: "Et ensuite ?",
        text: "Après vérification, nous vous ajoutons à notre base de fournisseurs réguliers et vous invitons à répondre aux demandes de devis pour les prochains projets.",
      },
    ] satisfies DostawcyCard[],
  },
};
