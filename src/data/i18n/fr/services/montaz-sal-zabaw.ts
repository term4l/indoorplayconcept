import type { ServicePageContent } from "@/components/pages/services/types";

const BLUE = "#0ea5e9";
const WHITE = "#ffffff";

export const montazContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/montaz-sal-zabaw/hero.webp",
    imagePosition: "0 0",
    kicker: "installation de parcs de jeux intérieurs",
    h1: "kicker",
    kickerStyle: "label",
    title:
      "Installation de parcs de jeux intérieurs pour un système de parc de jeux intérieur",
    titleSize: 45,
    leadColor: "#e5e7eb",
    leadSizeMobile: 14,
    lead: "L’installation de parcs de jeux intérieurs est l’étape où le concept devient réalité. Nous assurons une installation de parcs de jeux intérieurs précise, une documentation complète et une réception sans stress. Nous nous occupons de tout.",
  },
  sections: [
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          title: "Nos atouts pour l’installation de parcs de jeux intérieurs",
          sizeMobile: 23,
        },
        {
          type: "stats",
          items: [
            { label: "Installations", value: 150, suffix: "+" },
            {
              label:
                "Délai de réponse du service pendant la période de garantie",
              value: 72,
              suffix: "h",
            },
            { label: "Garantie", value: 24, suffix: "mois" },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          title:
            "Pourquoi choisir IPC pour l’installation de parcs de jeux intérieurs ?",
          sizeMobile: 23,
        },
        {
          type: "cards",
          titleSizeMobile: 15,
          descSizeMobile: 14,
          cols: 3,
          tone: "solid",
          descColor: "var(--c-soft)",
          items: [
            {
              icon: { name: "star" },
              title: "Qualité premium",
              text: "Des composants à durabilité renforcée, un ajustement soigné et une finition esthétique, comme standard de l’installation de parcs de jeux intérieurs.",
            },
            {
              icon: { name: "clock" },
              title: "Réalisation rapide",
              text: "L’installation de parcs de jeux intérieurs est planifiée à l’avance et réalisée par étapes, pour un délai plus court sans compromis sur la qualité.",
            },
            {
              icon: { name: "users", color: WHITE },
              title: "Équipe discrète",
              text: "Lors de l’installation de parcs de jeux intérieurs, nous respectons l’espace du site, en travaillant discrètement, proprement et en parfaite coordination avec le personnel.",
            },
          ],
        },
        {
          type: "cards",
          cols: [3, 2],
          tone: "solid",
          iconSize: 24,
          titleSize: 21,
          titleSizeMobile: 20,
          descSizeMobile: 14,
          items: [
            {
              icon: { name: "compass" },
              title: "Démarrage fluide",
              text: "Un planning adapté à chaque projet, des comptes rendus réguliers et un contact 1:1. Installation de parcs de jeux intérieurs conforme à EN 1176/1177 et documentation complète après travaux.",
              tone: "fade",
              stats: [
                { value: "Optimal", label: "planning" },
                { value: "1:1", label: "avec le projet" },
                { value: "Complète", label: "documentation" },
              ],
            },
            {
              icon: { name: "shieldThin", color: WHITE },
              title: "Moins de risques",
              text: "Installation de parcs de jeux intérieurs conforme au projet et aux normes EN 1176/1177. Tous les éléments sont testés pour la durabilité et la sécurité d’utilisation.",
            },
          ],
        },
        {
          type: "cards",
          cols: 2,
          tone: "solid",
          iconSize: 24,
          titleSize: 21,
          titleSizeMobile: 20,
          descSizeMobile: 14,
          items: [
            {
              icon: { name: "fileCheckSolid", color: WHITE },
              title: "Documentation et réception",
              text: "À l’issue de l’installation de parcs de jeux intérieurs, nous remettons un dossier complet de documents, certificats et fiches produit, prêt pour audit ou inspection.",
            },
            {
              icon: { name: "clock" },
              title: "Installation hors horaires",
              text: "Si le planning du site l’exige, nous réalisons l’installation de parcs de jeux intérieurs de nuit ou en équipes tournantes, en garantissant une sécurité totale.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: "heading",
          title: "Processus d’installation de parcs de jeux intérieurs",
          size: 45,
          subtitle:
            "Cinq étapes, de la logistique à la remise des certificats pour l’installation de parcs de jeux intérieurs.",
        },
        {
          type: "cards",
          cols: 5,
          tone: "plain",
          iconSize: 24,
          titleSize: 21,
          titleSizeMobile: 18,
          descSizeMobile: 12,
          items: [
            {
              icon: { name: "clipboardList", color: BLUE },
              title: "Logistique et livraison",
              text: "Nous analysons les options logistiques et coordonnons les livraisons avec les autres équipes présentes sur site afin d’éviter les interférences. Pour l’installation de parcs de jeux intérieurs, les matériaux sont stockés dans des zones convenues avec l’investisseur ou la personne responsable.",
            },
            {
              icon: { name: "wrenchSmall", color: BLUE },
              title: "Installation principale",
              text: "Nous installons la structure complète en la fixant au sol et aux points porteurs clés, afin d’assurer une stabilité et une sécurité maximales lors de l’installation de parcs de jeux intérieurs.",
            },
            {
              icon: { name: "circleCheck", color: BLUE },
              title: "Finitions et détails",
              text: "Nous travaillons rapidement, avec une précision totale, en respectant chaque détail du projet et les éléments convenus au contrat dans le cadre de l’installation de parcs de jeux intérieurs.",
            },
            {
              icon: { name: "shield", color: BLUE },
              title: "Tests et réception",
              text: "Dans la plupart des cas, nous terminons l’installation de parcs de jeux intérieurs la veille de la réception prévue, afin que l’inspection se déroule sereinement et efficacement.",
            },
            {
              icon: { name: "fileCheck", color: BLUE },
              title: "Documentation et remise",
              text: "La documentation est remise à l’investisseur lors de la réception. Dès obtention du certificat, nous le transmettons immédiatement au client et, sur demande, nous aidons également à l’analyse des risques, dans le cadre de l’installation de parcs de jeux intérieurs.",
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
          title: "Installation de parcs de jeux intérieurs en pratique",
          subtitle:
            "D’après notre expérience, une installation de parcs de jeux intérieurs bien organisée ne se résume pas à la rapidité. C’est aussi la précision, la communication et la sécurité qui permettent à l’investisseur d’avoir l’esprit tranquille.",
          subtitleColor: "#bababa",
        },
        {
          type: "listCards",
          items: [
            {
              title: "Nos standards de travail",
              list: [
                "Nous réalisons toujours l’installation de parcs de jeux intérieurs selon le projet validé, sans improvisation.",
                "Nous documentons chaque étape de l’installation de parcs de jeux intérieurs par des photos, sur demande du client.",
                "Notre équipe d’installation est permanente, sans sous-traitants aléatoires, pour garantir une qualité constante de l’installation de parcs de jeux intérieurs.",
                "Après l’installation de parcs de jeux intérieurs, nous laissons le site propre et prêt pour la réception.",
              ],
            },
            {
              title: "Pourquoi les investisseurs nous font confiance",
              list: [
                "Contact continu avec un coordinateur dès le premier jour de l’installation de parcs de jeux intérieurs.",
                "Un planning transparent et des récapitulatifs quotidiens pendant l’installation de parcs de jeux intérieurs.",
                "Des horaires adaptés au rythme du site, pour une installation de parcs de jeux intérieurs en phase avec l’exploitation.",
                "Sécurité et conformité EN 1176/1177 confirmées par la documentation après l’installation de parcs de jeux intérieurs.",
              ],
            },
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: "heading",
          title: "Comment nous apportons de la sérénité à l’investisseur",
        },
        {
          type: "prose",
          as: "h2",
          size: 17,
          sizeMobile: 15,
          paragraphs: [
            "Chaque installation de parcs de jeux intérieurs est réalisée dans le respect des règles de sécurité et des bonnes pratiques en vigueur dans le pays où nous intervenons. Quel que soit le lieu, nous agissons de manière responsable envers les personnes, l’espace et le temps.",
            "Nous veillons au confort et à la récupération de notre équipe, car une équipe reposée signifie plus de précision, plus de vigilance et moins d’incidents lors de l’installation de parcs de jeux intérieurs. Chaque journée est planifiée pour maintenir le rythme sans pression ni compromis sur la qualité.",
            "Après l’installation de parcs de jeux intérieurs, nous laissons le site propre. Les déchets, emballages et protections sont évacués conformément aux règles de recyclage et aux réglementations environnementales locales.",
            "Avant de démarrer l’installation de parcs de jeux intérieurs, nous fournissons à l’investisseur des consignes claires: préparation du site, points de raccordement et zones de sécurité. Ainsi, l’installation se déroule sans surprises.",
          ],
        },
        {
          type: "prose",
          sizeMobile: 15,
          color: "var(--c-soft)",
          paragraphs: [
            [
              {
                em: "Nous pensons qu’une installation de parcs de jeux intérieurs professionnelle ne consiste pas seulement à assembler une structure, mais à adopter une culture de travail où chaque détail et chaque personne comptent.",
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
          title:
            "Questions fréquentes sur l’installation de parcs de jeux intérieurs",
          sizeMobile: 23,
        },
        {
          type: "faq",
          plain: true,
          questionSize: 19,
          questionColor: "#e5e7eb",
          questionSizeMobile: 13,
          columns: [
            [
              {
                question:
                  "Combien de temps dure l’installation de parcs de jeux intérieurs pour un système soft play ?",
                answer:
                  "Cela dépend de l’ampleur et de la complexité du projet, généralement de quelques à plusieurs jours, après validation préalable du planning d’installation de parcs de jeux intérieurs.",
              },
              {
                question:
                  "Réalisez-vous l’installation de parcs de jeux intérieurs dans un site en activité ?",
                answer:
                  "Oui. Nous réalisons l’installation de parcs de jeux intérieurs par étapes et en coordination avec le personnel; si nécessaire, nous intervenons en dehors des heures de pointe.",
              },
              {
                question:
                  "Quels documents vais-je recevoir après l’installation de parcs de jeux intérieurs ?",
                answer:
                  "Un dossier complet: notices, fiches produit, procès-verbaux de réception et documents de conformité pour audit ou inspection après l’installation de parcs de jeux intérieurs.",
              },
              {
                question:
                  "L’installation de parcs de jeux intérieurs est-elle conforme aux normes EN 1176/1177 ?",
                answer:
                  "Oui. L’installation de parcs de jeux intérieurs est réalisée selon EN 1176/1177 et les éléments utilisés disposent de tests de résistance.",
              },
              {
                question:
                  "Comment préparer le site pour l’installation de parcs de jeux intérieurs ?",
                answer:
                  "Prévoir un accès dégagé, définir une zone de stockage, assurer l’alimentation électrique et désigner une personne de contact pendant l’installation de parcs de jeux intérieurs.",
              },
            ],
            [
              {
                question:
                  "Aidez-vous à l’analyse des risques pour l’installation de parcs de jeux intérieurs ?",
                answer:
                  "Oui, sur demande, nous accompagnons la préparation de l’analyse des risques et de la documentation pour les organismes de certification, dans le cadre de l’installation de parcs de jeux intérieurs.",
              },
              {
                question:
                  "Qu’en est-il de la propreté après l’installation de parcs de jeux intérieurs ?",
                answer:
                  "Oui. Nous travaillons par étapes et en coordination avec le personnel; si nécessaire, nous intervenons en dehors des heures de pointe afin que l’installation de parcs de jeux intérieurs se déroule dans de bonnes conditions.",
              },
              {
                question:
                  "Quelle est la garantie et le délai de réponse du service après l’installation de parcs de jeux intérieurs ?",
                answer:
                  "En standard 24 mois, selon le contrat. Le délai de réponse du service est jusqu’à 72 h après signalement, sous réserve de disponibilité des pièces détachées après l’installation de parcs de jeux intérieurs.",
              },
              {
                question:
                  "De quoi dépend le prix de l’installation de parcs de jeux intérieurs ?",
                answer:
                  "De la taille et de la complexité du projet, des conditions logistiques et du calendrier. Nous préparons un devis après un bref échange pour l’installation de parcs de jeux intérieurs.",
              },
              {
                question:
                  "Qui coordonne les travaux sur site lors de l’installation de parcs de jeux intérieurs ?",
                answer:
                  "Un coordinateur dédié assure un contact 1:1, des récapitulatifs quotidiens et des mises à jour du planning pendant l’installation de parcs de jeux intérieurs. Pour les projets plus importants, le propriétaire d’Indoor Play Concept supervise personnellement l’installation sur site.",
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
          title:
            "Vous n’avez pas trouvé la réponse à vos questions sur l’installation de parcs de jeux intérieurs ?",
          align: "center",
        },
        {
          type: "prose",
          sizeMobile: 14,
          align: "center",
          narrow: true,
          paragraphs: [
            "Contactez-nous, nous vous conseillerons volontiers sur le planning, la logistique de l’installation de parcs de jeux intérieurs ou les documents nécessaires à la réception. Si le service après-vente et les contrôles techniques vous intéressent, consultez notre service.",
          ],
        },
        {
          type: "buttons",
          buttons: [
            {
              label: "Accéder au contact",
              href: "/fr/contact-3/",
              arrow: true,
            },
            {
              label: "Voir le service",
              href: "/fr/service-et-maintenance-des-espaces-soft-play/",
              arrow: true,
            },
          ],
        },
      ],
    },
  ],
};
