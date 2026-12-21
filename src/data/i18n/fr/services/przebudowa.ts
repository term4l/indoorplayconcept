import type { ServicePageContent } from "@/components/pages/services/types";

const GREEN = "#34d399";
const AMBER = "#fbbf24";
const ROSE = "#fb7185";
const SKY = "#38bdf8";

export const przebudowaContent: ServicePageContent = {
  hero: {
    type: "hero",
    image: "/images/przebudowa/hero.webp",
    kicker: "RÉAMÉNAGEMENT",
    h1: "title",
    kickerStyle: "plain",
    title: "Réaménagement et modernisation de votre salle de jeux",
    titleSize: 40,
    titleSizeMobile: 25,
    leadSizeMobile: 13,
    lead: "Modernisez votre zone de jeux : grâce au réaménagement de la salle de jeux, nous ajoutons des modules modernes, renforçons la sécurité et augmentons l’attractivité de votre investissement.",
  },
  sections: [
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          title: "Pourquoi réaliser un réaménagement de la salle de jeux ?",
        },
        {
          type: "prose",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            [
              "Avec le temps, toute zone de jeux s’use : les revêtements perdent leur couleur, les matériaux s’abîment par frottement et l’attrait de certains modules diminue au fur et à mesure que de nouvelles solutions plus avancées apparaissent sur le marché. C’est pourquoi, tous les quelques ans, il est utile d’envisager une modernisation. Un ",
              { strong: "réaménagement de la salle de jeux" },
              " ne signifie pas forcément un changement total : il suffit parfois de remplacer quelques éléments clés pour redonner de la fraîcheur au lieu et attirer de nouveaux visiteurs. Dans l’univers des loisirs pour enfants, les tendances évoluent vite : technologies interactives, parcours d’obstacles inspirés d’émissions TV, toboggans tunnels aux formes originales. Intégrer ces éléments via le ",
              { strong: "réaménagement de la salle de jeux" },
              " permet de se démarquer et de prolonger la durée de vie des installations existantes.",
            ],
            [
              "Le ",
              { strong: "réaménagement de la salle de jeux" },
              " est aussi l’occasion d’optimiser l’espace. Les zones de jeux sont souvent créées dans des bâtiments existants, où la surface est limitée. Avec le temps, en connaissant mieux les préférences de vos clients et en observant le comportement des enfants, vous pouvez repérer les zones qui génèrent des bouchons ou qui sont sous exploitées. En modernisant l’agencement et en combinant les modules dans de nouvelles configurations, le ",
              { strong: "réaménagement de la salle de jeux" },
              " augmente la capacité d’accueil, améliore la fluidité des déplacements et crée des zones thématiques adaptées à différents âges. Les parents surveillent plus facilement, et les enfants jouent de manière active et en toute sécurité.",
            ],
            [
              "L’aspect sécurité et la conformité aux normes en vigueur sont tout aussi importants. Les normes EN 1176/1177 sont régulièrement mises à jour et de nouvelles exigences peuvent imposer des adaptations des structures existantes. Le ",
              { strong: "réaménagement de la salle de jeux" },
              " est le meilleur moment pour appliquer les changements liés aux textes les plus récents et aux recommandations de l’organisme certificateur. La modernisation comprend notamment l’ajustement de la hauteur des barrières de protection, le renforcement de la structure, le remplacement des cordes et filets usés, ainsi que l’utilisation de nouveaux matériaux amortissants aux meilleures performances d’absorption d’énergie. Ainsi, grâce au ",
              { strong: "réaménagement de la salle de jeux" },
              ", vous avez la certitude que votre zone respecte les standards les plus élevés et peut accueillir des enfants de tout âge en toute sérénité.",
            ],
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Avantages de la modernisation" },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "sparkles" },
              title: "Nouvelles expériences pour les visiteurs",
              text: "en ajoutant des attractions récentes, le réaménagement de la salle de jeux surprend les habitués et encourage de nouveaux visiteurs. Des études montrent que des zones de jeux rénovées peuvent générer jusqu’à 35 % de fréquentation en plus la première année après modernisation.",
            },
            {
              icon: { name: "trendingUp", color: GREEN },
              title: "Augmentation des revenus",
              text: "les nouveautés dans l’offre permettent d’augmenter les tarifs et d’organiser des événements supplémentaires, comme des tournois sur parcours ninja ou des ateliers pour enfants. De plus, grâce au réaménagement de la salle de jeux, l’espace devient plus attractif pour les anniversaires et les groupes.",
            },
            {
              icon: { name: "cpu", color: SKY },
              title: "Adaptation aux tendances",
              text: "technologies interactives, modules sensoriels ou zones VR : ce sont des éléments qui attirent aujourd’hui les enfants et les ados. Le réaménagement de la salle de jeux vous permet de les intégrer sans supporter le coût d’une construction entièrement nouvelle.",
            },
            {
              icon: { name: "shieldCheck", color: GREEN },
              title: "Économies sur la maintenance",
              text: "le remplacement des composants usés et l’utilisation de nouveaux matériaux rendent la zone plus résistante. Cela réduit les coûts d’entretien et diminue le nombre de pannes nécessitant une intervention.",
            },
            {
              icon: { name: "layoutGrid", color: AMBER },
              title: "Meilleure utilisation de l’espace",
              text: "en revoyant l’agencement et en réorganisant les modules, vous pouvez dégager plus d’espace pour une zone de repos des parents ou créer un espace séparé pour les tout petits.",
            },
            {
              icon: { name: "gift", color: ROSE },
              title: "Pack de relance inclus",
              text: "vous recevez des supports promotionnels prêts à l’emploi (visuels, courtes vidéos, modèles de posts), un calendrier de campagne et une checklist de l’événement de réouverture. Résultat : démarrage rapide et hausse immédiate des visites, sans coûts supplémentaires.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Étendue des services de réaménagement" },
        {
          type: "cards",
          cols: 2,
          tone: "glass",
          iconSize: 35,
          descSize: 17,
          titleSizeMobile: 14,
          descSizeMobile: 13,
          items: [
            {
              icon: { name: "lightbulb", color: AMBER },
              title: "Analyse et conseils",
              text: "nous réalisons un diagnostic initial de la zone actuelle, identifions les éléments à remplacer et proposons des solutions pour augmenter l’attractivité. Nos conseils, dans le cadre du réaménagement de la salle de jeux, incluent aussi une estimation des coûts et des recommandations marketing.",
            },
            {
              icon: { name: "ruler", color: SKY },
              title: "Projet conceptuel",
              text: "nous créons des visualisations et plans 3D présentant de nouvelles configurations. Nous prenons en compte l’ergonomie, la sécurité, la capacité d’accueil et les préférences de votre cible pour un réaménagement de la salle de jeux cohérent.",
            },
            {
              icon: { name: "rotateCcw" },
              title: "Démontage et réemploi",
              text: "nous démontons les anciens modules de façon à réutiliser les pièces en bon état. Cela réduit les coûts et limite les déchets.",
            },
            {
              icon: { name: "hammer" },
              title: "Remplacement et montage",
              text: "nous installons de nouveaux modules, ajoutons des éléments interactifs modernes, remplaçons revêtements, cordes et filets. Les travaux sont réalisés dans le respect des normes EN 1176/1177, conformément au réaménagement de la salle de jeux.",
            },
            {
              icon: { name: "boxes", color: GREEN },
              title: "Modernisation du sol",
              text: "si nécessaire, nous posons de nouveaux tapis amortissants ou des matériaux antidérapants sur les plateformes, améliorant la sécurité et l’esthétique.",
            },
            {
              icon: { name: "layers", color: ROSE },
              title: "Rafraîchissement du design",
              text: "nous renouvelons la palette de couleurs, ajoutons des thèmes (pirates, espace, Far West), installons des éléments décoratifs et un éclairage LED pour créer une ambiance unique, en lien avec le réaménagement de la salle de jeux.",
            },
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: "heading",
          title: "Processus de modernisation étape par étape",
        },
        {
          type: "numbered",
          items: [
            [
              "Contact et estimation initiale. Contactez nous pour échanger sur vos besoins. Après un bref entretien, nous préparons une première estimation et proposons une date de visite sur site, comme point de départ du ",
              { strong: "réaménagement de la salle de jeux" },
              ".",
            ],
            [
              "Visite sur site et analyse détaillée. Nos spécialistes se déplacent pour prendre des mesures précises, évaluer l’état technique et identifier le potentiel de l’espace. À cette étape, nous cadrons vos attentes, inspirations et contraintes pour le ",
              { strong: "réaménagement de la salle de jeux" },
              ".",
            ],
            "Projet et planning. Nous élaborons plusieurs variantes avec devis détaillé et calendrier. Nous définissons l’ordre des étapes, le temps de démontage, de montage et des finitions.",
            [
              "Réalisation. Nous démontons l’existant, effectuons si besoin des réparations structurelles, puis installons de nouveaux modules et équipements. Nous veillons à la qualité et prolongeons les journées afin de réduire la durée d’indisponibilité, pendant le ",
              { strong: "réaménagement de la salle de jeux" },
              ".",
            ],
            "Tests et réception. Après les travaux, nous réalisons des tests de sécurité, formons votre équipe à l’utilisation des nouveaux équipements et remettons la documentation complète. Après la mise en service, nous restons disponibles pour la maintenance et les améliorations.",
          ],
        },
      ],
    },
    {
      blocks: [
        { type: "heading", title: "Packs de modernisation" },
        {
          type: "prose",
          sizeMobile: 13,
          paragraphs: [
            [
              "Chaque projet est différent. Nous proposons donc trois packs, adaptables à votre budget et à vos objectifs. Tous incluent un suivi technique et la conformité aux normes, dans la logique d’un ",
              { strong: "réaménagement de la salle de jeux" },
              ".",
            ],
          ],
        },
        {
          type: "cards",
          cols: 3,
          tone: "glass",
          titleSize: 19,
          titleSizeMobile: 15,
          descSizeMobile: 13,
          items: [
            {
              title: "Pack Rafraîchissement",
              text: "axé sur le remplacement des revêtements usés, des cordes et des éléments amortissants, une légère réorganisation, ainsi que l’ajout de nouvelles couleurs et décors. Idéal pour redonner un souffle sans transformation radicale.",
            },
            {
              title: "Pack Upgrade",
              text: "inclut l’ajout de nouveaux modules (par exemple parcours ninja, trampolines), la modification de la configuration, la modernisation du sol et le remplacement d’éléments structurels clés. Il permet une hausse marquée de l’attractivité et de la capacité d’accueil, avec un réaménagement de la salle de jeux plus ambitieux.",
            },
            {
              title: "Pack Total",
              text: "réaménagement complet avec démontage total et création d’un nouvel espace selon les tendances les plus récentes. Il comprend le projet conceptuel, l’ensemble des travaux de démontage et montage, ainsi que des installations multimédias. Idéal pour les sites visant une position dominante au niveau régional grâce à un réaménagement de la salle de jeux à fort impact.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", title: "Questions fréquentes", sizeMobile: 20 },
        {
          type: "faq",
          questionSize: 16,
          questionColor: "#e5e7eb",
          questionSizeMobile: 14,
          columns: [
            [
              {
                question:
                  "Combien de temps dure le réaménagement de la salle de jeux ?",
                answer:
                  "La durée dépend de l’ampleur des travaux. Un simple rafraîchissement peut être réalisé en quelques jours, tandis qu’un réaménagement complet avec nouveaux modules et changement d’agencement dure généralement environ deux semaines. Le planning est défini au cas par cas pour limiter les interruptions d’activité.",
              },
              {
                question: "Le site doit il être fermé pendant les travaux ?",
                answer: [
                  "Pas forcément. Dans de nombreux cas, nous pouvons neutraliser uniquement une partie de la zone et travailler par étapes. Pour des modernisations plus importantes, nous proposons des interventions de nuit ou hors heures de pointe afin de préserver la continuité d’exploitation, y compris durant le ",
                  { strong: "réaménagement de la salle de jeux" },
                  ".",
                ],
              },
              {
                question:
                  "Combien cela coûte t il et l’estimation est elle gratuite ?",
                answer: [
                  "La première estimation est gratuite. Après un bref échange et l’analyse de supports (photos ou vidéo), nous préparons un devis allant du rafraîchissement à l’upgrade complet. Vous choisissez ainsi le périmètre offrant le meilleur rapport résultats budget pour votre ",
                  { strong: "réaménagement de la salle de jeux" },
                  ".",
                ],
              },
              {
                question:
                  "Puis je répartir la modernisation en étapes pour ne pas perdre de revenus ?",
                answer:
                  "Oui. Le plan par étapes est le choix le plus fréquent : nous fermons seulement une partie et travaillons hors pics d’activité afin de limiter les arrêts. Nous déterminons l’ordre des étapes pour que chacune apporte un effet visible et un retour rapide.",
              },
              {
                question:
                  "Proposez vous un financement (mensualités ou leasing) ou la reprise de l’ancienne structure ?",
                answer:
                  "Nous aidons à mettre en place un leasing ou des mensualités, et pouvons accompagner la revente de l’installation actuelle (estimation, annonce, démontage). Cela réduit concrètement le coût d’accès à une zone plus attractive.",
              },
            ],
            [
              {
                question:
                  "Quels documents vais je recevoir après les travaux ?",
                answer:
                  "À la fin, nous remettons une documentation complète : procès verbal de réception, certificats des matériaux utilisés, notices d’utilisation et d’entretien des nouveaux modules, ainsi que le dossier de projet facilitant le futur service et d’éventuelles extensions.",
              },
              {
                question:
                  "Verrai je un projet 3D avant de prendre une décision ?",
                answer: [
                  "Oui. Nous préparons des visualisations 3D et des variantes d’agencement. Vous verrez comment évoluent les flux de visiteurs, les zones d’âge et les modules clés. Cela facilite la décision et la comparaison des options de ",
                  { strong: "réaménagement de la salle de jeux" },
                  ".",
                ],
              },
              {
                question:
                  "À quelle vitesse pouvez vous démarrer et combien de temps dure la réalisation ?",
                answer:
                  "Après validation du projet et du devis, nous réservons le créneau le plus proche pour l’équipe. Les petites modernisations se terminent en général en quelques jours, et les plus importantes en 2 à 4 semaines (par étapes, avec un impact minimal sur les ventes).",
              },
              {
                question:
                  "Quelles garanties après la modernisation (garantie et service) ?",
                answer:
                  "Vous recevez une garantie sur les travaux et composants, la documentation complète, ainsi que la possibilité d’adhérer à un pack service (contrôles, priorité d’intervention, remises sur pièces). Cela maintient un haut niveau de qualité et des revenus stables.",
              },
              {
                question: "Aidez vous au marketing après modernisation ?",
                answer:
                  "Oui. Nous mettons à disposition des photos et vidéos de la réalisation, des contenus pour les réseaux sociaux et des conseils promotionnels afin d’augmenter la fréquentation dès le lancement et d’accélérer les ventes.",
              },
            ],
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: "heading",
          title: "Contactez nous",
          align: "center",
          sizeMobile: 21,
        },
        {
          type: "prose",
          align: "center",
          size: 17,
          sizeMobile: 13,
          paragraphs: [
            [
              "Votre zone de jeux a besoin d’un rafraîchissement ? Que vous envisagiez de petites modifications ou une transformation complète, nous vous conseillons avec plaisir et préparons un devis personnalisé. Faites confiance à notre expérience et découvrez comment la modernisation peut renforcer l’attractivité de votre établissement, notamment via le ",
              { strong: "réaménagement de la salle de jeux" },
              ".",
            ],
            [
              "Vous hésitez encore ? Envisagez la vente de votre structure actuelle : nous pouvons aider à l’estimation, à la préparation de l’offre, au démontage et à la recherche d’un acheteur. Autrement, nous remplaçons votre structure par une nouvelle, et vous choisissez une solution dans notre base de projets 3D, en lien avec votre ",
              { strong: "réaménagement de la salle de jeux" },
              ".",
            ],
            "Si vous avez acheté la structure chez nous, vous bénéficiez d’une remise sur la modernisation ou le remplacement.",
          ],
        },
        {
          type: "buttons",
          buttons: [
            {
              label: "Parcourir les projets 3D",
              href: "/fr/3d-ontwerpen-voor-speelkamers/",
            },
            { label: "Contact", href: "/fr/contact-3/" },
            {
              label: "Prendre rendez vous pour une consultation",
              href: "/fr/consultation-2/",
            },
          ],
        },
      ],
    },
  ],
};
