/** Teksty widoku Zgłoszenie serwisowe (/fr/demande-de-service/) – z oryginału fr; struktura jak src/data/content/zgloszenie-serwisowe-view.tsx. */
import type { ServiceFormLabels } from "@/data/content/zgloszenie-serwisowe-view";

export const zgloszenieSerwisoweView = {
  hero: {
    image: "/images/zgloszenie-serwisowe/hero.webp",
    kicker: "Demande de service",
    title: "Signaler un service Soft Play",
    lead: "Envoyez nous des informations et des photos. Sur la base des éléments, nous préparerons un premier diagnostic, un devis et la date disponible la plus proche.",
  },
  accordion: {
    title: "Pourquoi Indoor Play Concept pour le service des aires de jeux intérieures ?",
    body: (
      <>
        <p>
          Nous sommes une équipe de spécialistes du service des aires de jeux intérieures (Soft Play). Nous combinons
          l’expérience de fabrication et le savoir faire de montage, ce qui nous permet de diagnostiquer rapidement les
          problèmes, de réaliser des réparations durables et de tout documenter conformément aux normes EN 1176 / EN
          1177. Notre objectif est simple : la sécurité, la continuité d’exploitation et un minimum d’arrêts pour votre
          site.
        </p>
        <h3>Ce que nous réparons et entretenons</h3>
        <ul>
          <li>
            <strong>Remplacement des filets, housses, mousses et cordes</strong> : ajustement des couleurs et du
            grammage, confection sur mesure.
          </li>
          <li>
            <strong>Réparation de la structure</strong> : assemblages, ancrages, profilés, insonorisation, compléments
            des éléments de protection.
          </li>
          <li>
            <strong>Service des attractions</strong> : toboggans, obstacles, ponts, parcours d’obstacles, zones pour
            tout petits.
          </li>
          <li>
            <strong>Contrôles périodiques et audit de sécurité</strong> avec rapport et liste de recommandations.
          </li>
          <li>
            <strong>Pièces de rechange</strong> : livraison rapide, y compris pour les installations plus anciennes
            (service multi marques).
          </li>
        </ul>
        <h3>Comment nous travaillons</h3>
        <p>
          Nous proposons un service Soft Play sous garantie et hors garantie, des interventions urgentes ainsi que des
          actions en dehors des heures d’ouverture. Pour les clients B2B, nous préparons un SLA avec un délai de réponse
          garanti, et après la visite vous recevez un rapport de service avec une documentation photo ainsi qu’un
          chiffrage des éventuelles pièces. Avant notre venue, nous demandons des photos ou une vidéo : cela accélère le
          diagnostic et réduit le coût.
        </p>
        <h3>Pourquoi c’est rentable</h3>
        <p>
          Un entretien régulier réduit le risque de panne, améliore l’expérience des visiteurs et protège les revenus
          lors des pics de fréquentation. En tant que fabricant et installateur, nous savons planifier le service Soft
          Play afin de préserver la cohérence des couleurs, l’esthétique et la sécurité, sans arrêts inutiles.
        </p>
        <h3>Pour qui</h3>
        <p>
          Nous accompagnons les salles de jeux, centres commerciaux, hôtels, parcs d’attractions et opérateurs de
          réseaux. Quelle que soit l’ampleur, du remplacement rapide d’une housse jusqu’au contrôle complet EN
          1176/1177, nous apportons une solution qui rétablit réellement le bon fonctionnement et la sécurité.
        </p>
      </>
    ),
  },
  buttons: {
    whatsappHref: "https://wa.me/48663960969",
    whatsapp: "Demander sur WhatsApp",
    toForm: "Accéder au formulaire",
  },
  formSection: {
    heading: "Formulaire de demande de service",
    intro: "Remplissez les champs ci-dessous…",
  },
  contact: {
    heading: "Vous avez des questions ou vous préférez en parler ?",
    contact: "Contact",
    projects: "Découvrez nos projets 3D",
  },
  links: {
    whatsapp: "https://wa.me/48663960969",
    // 1:1 z oryginału fr (adres z szablonu wtyczki; PL używa biuro@) – patrz uwagi/braki/fr-widoki.md
    mail: "mailto:biuro@indoorplayconcept.com?subject=Pi%C3%A8ces%20jointes%20pour%20la%20demande%20de%20service",
    phone: "tel:+48663960969",
  },
  form: {
    submit: "Envoyer la demande",
    success: "Demande envoyée. Merci ! Nous vous répondrons dès que possible.",
    contact: {
      heading: "Coordonnées",
      name: { label: "Nom et prénom*", placeholder: "Jean Dupont" },
      phone: { label: "Téléphone*", placeholder: "+48 ..." },
      email: { label: "E-mail*", placeholder: "votre@mail.com" },
    },
    venue: {
      heading: "Site & localisation",
      venue: { label: "Nom du site*", placeholder: "ex. FunPark Zielona" },
      city: { label: "Ville*", placeholder: "Ville" },
      postalCode: { label: "Code postal", placeholder: "Code postal" },
      country: { label: "Pays", placeholder: "ex. Pologne / Allemagne / USA" },
      address: { label: "Adresse (rue, n°)", placeholder: "Rue, numéro" },
    },
    map: {
      heading: "Accès & parking — indiquez sur la carte",
      help: "Cliquez sur la carte pour ajouter des repères :",
      hint: (
        <>
          Astuce : après ajout, vous pouvez <strong>faire glisser</strong> l’épingle à l’emplacement exact.
        </>
      ),
      parking: "Parking service",
      entrance: "Entrée technique",
      clearParking: "Supprimer le parking",
      clearEntrance: "Supprimer l’entrée",
      current: "Actuellement : {mode}",
      parkingStatus: "Parking : {value}",
      entranceStatus: "Entrée : {value}",
      aria: "Carte : cliquez pour ajouter un repère",
      zoomIn: "Zoom avant",
      zoomOut: "Zoom arrière",
    },
    issue: {
      heading: "Description du problème",
      issue: { label: "Que se passe-t-il ?*", placeholder: "Décrivez brièvement la panne…" },
      priority: {
        label: "Priorité*",
        options: [
          { value: "standard", label: "Standard (≤120h)" },
          { value: "high", label: "Élevé" },
          { value: "critical", label: "Critique (sécurité)" },
        ],
      },
      date: "Date souhaitée",
      time: "Heure",
    },
    files: {
      heading: "Photos / vidéo (max. 12 fichiers)",
      add: "Ajouter des fichiers",
      whatsapp: "Envoyer via WhatsApp",
      mail: "Envoyer par e-mail",
      remove: "supprimer",
      skipped: "{skipped} fichier(s) ignoré(s) : 4 Mo maximum au total et {max} fichiers. Envoyez les fichiers plus volumineux par e-mail ou via WhatsApp.",
      note: "Idéalement : une photo de loin (contexte), un gros plan de la panne et une courte vidéo (si applicable).",
    },
    consent: "Je consens à être contacté(e) pour traiter cette demande de service et au traitement de mes données conformément à la politique de confidentialité.",
    call: "Appeler",
    aside: {
      heading: "Qu’est-ce qui accélère le traitement ?",
      checklist: [
        "Photos/vidéo avec description de l’emplacement de la panne",
        "Noms des modules, niveau, repères les plus proches",
        "Mention du dernier contrôle ou des réparations précédentes",
        "Créneaux préférés (nuit, tôt le matin, après la fermeture)",
        "Infos d’accès technique (entrée, ascenseur, etc.)",
      ],
      note: (
        <>
          La demande via <strong>WhatsApp</strong> est gratuite et généralement la plus rapide…
        </>
      ),
    },
  } satisfies ServiceFormLabels,
};
