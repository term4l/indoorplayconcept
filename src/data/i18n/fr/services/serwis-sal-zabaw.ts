import type { ServicePageContent } from "@/components/pages/services/types";

const WHITE = "#ffffff";
const ROSE = "#f43f5e";
const ASK: { label: string; href: string } = {
  label: "Demander le forfait",
  href: "/fr/contact-3/",
};

export const serwisContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/serwis-sal-zabaw/hero.webp",
    kicker: "Service et maintenance des espaces soft play",
    h1: "kicker",
    kickerStyle: "labelBold",
    title: "Service et inspections Soft play",
    titleSize: 32,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    // Pogrubiona fraza jak w oryginale fr.
    lead: ["Le service de votre espace soft play garantit la continuité d’exploitation: réaction rapide, conformité à EN 1176/1177 et documentation de service complète dans le cadre de ", { strong: "Service et inspections Soft play" }, "."],
  },
  sections: [
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Le service protège votre investissement" },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Sécurité et conformité",
              text: "Contrôles réalisés selon EN 1176/1177, avec procès-verbaux et recommandations, prêts pour les audits et l’assureur.",
            },
            {
              icon: { name: "fileCheckSolid", color: WHITE },
              title: "Prévisibilité des coûts",
              text: "La détection précoce de l’usure et des pièces à remplacer réduit les arrêts coûteux et les réparations d’urgence dans votre espace soft play.",
            },
            {
              icon: { name: "clock" },
              title: "Image et revenus",
              text: "Une zone bien entretenue signifie la confiance des parents et une fréquentation stable. Nous intervenons rapidement pour ne pas bloquer les ventes.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Périmètre de nos services" },
        {
          type: "cards",
          titleColor: "#d4d4d4",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 2,
          tone: "glass",
          items: [
            {
              icon: { name: "clipboardList", color: WHITE },
              title: "Inspections périodiques",
              text: "Contrôle de la structure, des fixations, des filets, des mousses, des revêtements et de l’usure d’autres matériaux. Rapport PDF plus recommandations et priorités de réparation.",
              list: [
                "Tests fonctionnels et de sécurité",
                "Liste des pièces et devis des réparations",
                "Conformité à EN 1176/1177",
              ],
            },
            {
              icon: { name: "wrench", color: WHITE },
              title: "Entretien et réparations",
              text: "Remplacement des éléments usés, compléments de revêtements, retension des filets, resserrage des fixations, réparations mécaniques et esthétiques sur les systèmes soft play.",
              list: [
                "Pièces standard en stock",
                "Interventions hors heures d’ouverture",
                "Documentation après intervention",
              ],
            },
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Hygiène et désinfection",
              text: "Nettoyage des éléments rembourrés, des panneaux et des filets avec des produits professionnels adaptés aux sites soft play.",
              list: [
                "Plan d’hygiène adapté au site",
                "Produits certifiés",
                "Nettoyage des piscines à balles ou des bacs à mousse",
              ],
            },
            {
              icon: { name: "message", color: WHITE },
              title: "Modernisation et extension",
              text: "Conseil et installation de nouveaux modules (par exemple des panneaux interactifs), remplacement par des générations plus récentes, ajustement de l’agencement selon le flux des visiteurs dans les zones soft play.",
              list: [
                "Audit de l’attractivité de la zone",
                "Différentes options tarifaires",
                "Réalisation clé en main",
              ],
            },
            {
              icon: { name: "clock", color: "var(--c-blue)" },
              title: "Service d’urgence",
              text: "Nous intervenons généralement sous ≤ 120 h, et en cas critique une intervention sous 24 h est possible. Nous minimisons les arrêts et opérons dans toute l’Union européenne.",
              tone: "info",
              wide: true,
              titleColor: "#e5e7eb",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Standard de service" },
        {
          type: "prose",
          sizeMobile: 14,
          paragraphs: [
            "Nous classons chaque demande par priorité, ce qui vous garantit des délais de réaction et de réparation prévisibles.",
          ],
        },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              icon: { name: "alert", color: ROSE },
              title: "Sécurité et conformité",
              text: "Réaction immédiate en cas de risque pour la sécurité ou d’interruption de fonctionnement de la zone.",
              rows: [
                ["Réponse", "≤ 24h"],
                ["Réparation", "jusqu’à 48 h"],
                ["Disponibilité", "7 jours sur 7"],
              ],
            },
            {
              icon: { name: "clock", color: "#d1a81e" },
              title: "Demande standard",
              text: "Demandes courantes de réparation et d’entretien, sans risque pour la sécurité.",
              rows: [
                ["Réponse", "≤ 120h"],
                ["Réparation", "jusqu’à 72 h"],
                ["Disponibilité", "lun-ven"],
              ],
            },
            {
              icon: { name: "clipboardList", color: "#0ea5e9" },
              title: "Contrôle périodique",
              text: "Contrôles techniques planifiés conformes à EN 1176/1177 et au calendrier du client.",
              rows: [
                ["Fixation du rendez-vous", "à l’avance"],
                ["Temps sur site", "5 à 10 jours (typique)"],
                ["Documents", "Rapport PDF plus recommandations"],
              ],
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          title: "Pourquoi les propriétaires choisissent le service IPC",
        },
        {
          type: "cards",
          titleSizeMobile: 14,
          descSizeMobile: 13,
          cols: 3,
          tone: "glass",
          items: [
            {
              title:
                "Spécialisation dans les systèmes soft play et les parcs de trampolines",
              text: "Nous opérons uniquement dans notre secteur: soft play, parcs de trampolines, parcours ninja et structures modulaires. Nous connaissons ainsi chaque détail, chaque norme et les risques techniques potentiels avant même qu’ils n’apparaissent.",
            },
            {
              title: "Composants d’origine ou équivalents",
              text: "Nous privilégions les pièces d’origine issues de notre production. Si nous intervenons sur une installation d’un autre fabricant, nous sélectionnons des pièces de remplacement certifiées aux paramètres comparables, afin de préserver la sécurité et l’esthétique.",
            },
            {
              title: "Documentation et certificats",
              text: "Après chaque visite, vous recevez un dossier complet: procès-verbal de service, rapport photo et confirmation de conformité à EN 1176/1177, prêt pour l’audit et l’assureur.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Forfaits de service pour soft play" },
        {
          type: "cards",
          cols: 3,
          tone: "blue",
          titleSize: 22,
          titleSizeMobile: 17,
          items: [
            {
              title: "Basic",
              list: [
                "1 inspection par an",
                "Remise sur les pièces",
                "Réponse standard (≤ 96 h)",
              ],
              button: ASK,
            },
            {
              title: "Business",
              tone: "amber",
              list: [
                "2 inspections par an",
                "Formation du personnel",
                "Priorité au planning",
              ],
              button: ASK,
            },
            {
              title: "Premium",
              tone: "green",
              list: [
                "4 inspections par an",
                "Parcours de prise en charge prioritaire",
                "Service étendu",
              ],
              button: ASK,
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Quand commander un service?" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          titleSize: 16,
          titleWeight: 400,
          titleSizeMobile: 13,
          items: [
            {
              icon: { name: "wrenchSmall", color: "#0ea5e9" },
              title:
                "Vous constatez des fixations desserrées, des frottements ou des filets usés.",
            },
            {
              icon: { name: "shield", color: "#34d399" },
              title:
                "Des éléments perdent leur couleur, leur tension ou leur élasticité.",
            },
            {
              icon: { name: "clock", color: "#cabd1c" },
              title: "La dernière inspection remonte à plus de 12 mois.",
            },
            {
              icon: { name: "alert", color: ROSE },
              title: "Les enfants commencent à éviter certaines zones.",
            },
            {
              icon: { name: "clipboardList", color: WHITE },
              title:
                "Un audit ou un contrôle par un organisme certificateur approche.",
            },
            {
              icon: { name: "fileCheck", color: ROSE },
              title:
                "Vos clients commencent à remarquer l’état de l’équipement ou la propreté de la zone.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "FAQ: questions les plus fréquentes" },
        {
          type: "prose",
          sizeMobile: 13,
          color: "var(--c-soft)",
          paragraphs: [
            "Nous avons rassemblé les informations clés sur le service des installations soft play pour vous aider à mieux planifier les inspections et l’entretien. Notre équipe veille à la sécurité, au confort et à la tranquillité du propriétaire.",
          ],
        },
        {
          type: "faq",
          questionSize: 18,
          questionSizeMobile: 14,
          columns: [
            [
              {
                question: "À quelle fréquence commander une inspection?",
                answer:
                  "Au minimum 1 fois par an. En cas de forte fréquentation, nous recommandons 2 inspections par an.",
              },
              {
                question: "Dois-je fermer la zone pendant le service?",
                answer:
                  "Pas toujours. Dans la plupart des cas, il suffit de neutraliser une partie de la zone.",
              },
              {
                question: "À quelle vitesse pouvez-vous commencer?",
                answer:
                  "En mode standard sous ≤ 120 h. En cas d’urgence, nous proposons une intervention express.",
              },
              {
                question: "Proposez-vous un suivi de service régulier?",
                answer:
                  "Oui. Nous proposons des forfaits annuels avec inspections régulières et reporting en ligne.",
              },
              {
                question: "Le service inclut-il aussi le nettoyage?",
                answer:
                  "Oui. Nous proposons également un nettoyage complet de la structure et des zones de jeu.",
              },
            ],
            [
              {
                question: "Que vais-je recevoir à la fin des travaux?",
                answer:
                  "Un rapport PDF, un procès-verbal, une liste des pièces et des recommandations, le tout au format numérique et prêt pour l’audit.",
              },
              {
                question:
                  "Puis-je demander la réparation juste après l’inspection?",
                answer:
                  "Oui. Si possible, nos techniciens peuvent effectuer les réparations immédiatement après l’inspection.",
              },
              {
                question: "Comment se déroule une demande de service?",
                answer:
                  "Il suffit de remplir un court formulaire en ligne. Nous vous contacterons pour fixer la date de visite.",
              },
              {
                question:
                  "Puis-je obtenir de l’aide en dehors des heures de travail?",
                answer:
                  "Oui. Nous disposons d’une ligne d’urgence 24 h sur 24 pour les clients ayant un forfait de service.",
              },
              {
                question:
                  "Puis-je recevoir un rappel pour la prochaine inspection?",
                answer:
                  "Oui. Notre système rappelle automatiquement les échéances à venir.",
              },
            ],
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          title: "Demande de service pour un espace soft play: étape par étape",
        },
        {
          type: "steps",
          items: [
            {
              title: "Envoyez une demande ou appelez",
              subtitle: "Formulaire en ligne, téléphone ou WhatsApp.",
              body: [
                "Même la meilleure conversation ne remplace pas des photos. Elles nous permettent d’évaluer précisément non seulement l’élément endommagé, mais aussi tout le contexte. Ajoutez donc quelques photos ou une courte vidéo avec description et localisation.",
                "Plus vous nous donnez de détails, plus nous planifierons rapidement et précisément. Nous recommandons WhatsApp, le moyen le plus rapide et gratuit, sans frais d’appel.",
                "Si vous préférez, vous pouvez aussi envoyer votre demande par e-mail. Elle sera alors marquée prioritaire dans notre système et analysée parmi les premières au début de la journée.",
              ],
            },
            {
              title: "Diagnostic et plan",
              subtitle: "Analyse des éléments, devis et date de visite.",
              body: [
                "Nous analysons toutes les photos et tous les matériaux transmis afin de comprendre précisément l’ampleur du problème. Ensuite, nous préparons un devis des pièces et de la main-d’œuvre et nous vous envoyons le chiffrage avec une date d’intervention proposée.",
                "Après validation du devis, nous envoyons une facture pro forma à régler, lorsque vous ne bénéficiez pas de nos forfaits de service.",
                "Tout se fait par voie électronique afin de réduire au maximum le délai de réaction.",
              ],
            },
            {
              title: "Visite de service",
              subtitle: "Déroulement des travaux et communication client.",
              body: [
                "Vous recevez le plan de visite à l’avance par e-mail. Vous saurez ainsi précisément quelle zone sera neutralisée en premier et sur quels éléments nous nous concentrerons en priorité.",
                "Nos techniciens travaillent par étapes afin de ne pas bloquer l’ensemble de l’espace et de limiter les arrêts au minimum. Nous préparons toutes les pièces nécessaires avant l’arrivée de l’équipe grâce à l’analyse préalable des photos et des matériaux.",
                "Ainsi, la plupart des réparations sont effectuées immédiatement sur place, sans seconde visite et sans retards inutiles.",
              ],
            },
            {
              title: "Rapport, recommandations et facture finale",
              subtitle: "Documentation complète plus recommandations.",
              body: [
                [
                  "À la fin du service, vous recevez un rapport PDF complet avec la liste des opérations réalisées, des recommandations et un plan d’actions à venir dans le cadre de ",
                  { strong: "Service et inspections Soft play" },
                  ".",
                ],
                "Nous joignons également la facture finale et la documentation photo, afin que tout soit réuni au même endroit, prêt pour l’audit ou pour l’assureur.",
                "Le rapport inclut aussi une proposition de calendrier pour les prochaines inspections afin de maintenir la sécurité et la continuité d’exploitation.",
              ],
            },
          ],
          contacts: [
            { label: "Appelez", href: "tel:+48663960969", icon: "phone" },
            {
              label: "WhatsApp",
              href: "https://api.whatsapp.com/send/?phone=48663960969&text&type=phone_number&app_absent=0",
              icon: "whatsapp",
            },
            {
              label: "Déclarer un service",
              href: "/fr/demande-de-service/",
              icon: "arrowRight",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: "heading",
          title: "Vous n’avez pas trouvé la réponse à vos questions?",
          align: "center",
        },
        {
          type: "prose",
          align: "center",
          narrow: true,
          color: "var(--c-text)",
          paragraphs: [
            [
              "Contactez-nous. Nous vous conseillerons sur les inspections, les réparations et la modernisation de la structure. Si l’état de votre zone nécessite une intervention plus importante, c’est peut-être le bon moment pour améliorer le niveau et l’attractivité grâce à une modernisation complète. Nous vous aiderons à déterminer la meilleure solution pour votre établissement, avec ",
              { strong: "Service et inspections Soft play" },
              " comme base de planification.",
            ],
          ],
        },
        {
          type: "buttons",
          buttons: [
            { label: "Contactez-nous", href: "/fr/contact-3/", arrow: true },
            {
              label: "Découvrez à quoi ressemble une modernisation",
              href: "/fr/reamenagement-2/",
              arrow: true,
            },
          ],
        },
      ],
    },
  ],
};
