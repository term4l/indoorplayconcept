// FAQ pour les investisseurs (/fr/faq-pour-les-investisseurs/) – 1:1 z oryginału fr (dwie kolumny akordeonów).

export type FaqEntry = { question: string; answer: string };

export const faqIntro = [
  "Chaque nouvel investissement dans une aire de jeux commence par des questions – sur les normes, la documentation, le déroulement du projet et la meilleure façon de se préparer à l’ouverture.",
  "Dans cette FAQ, nous avons réuni des conseils pratiques issus du travail quotidien sur des réalisations soft play – de la conception et du chiffrage jusqu’aux réceptions, aux contrôles et à la mise en service.",
  "Sans marketing, mais avec de l’expérience – pour faciliter la planification de chaque étape et éviter les erreurs susceptibles de retarder l’ouverture du site.",
];

export const faqColumns: FaqEntry[][] = [
  [
    {
      question: "Par où commencer la planification d’une nouvelle aire de jeux ?",
      answer: "Définissez d’abord l’âge des utilisateurs, la surface et la hauteur du local. Sur cette base, nous sélectionnerons un concept, une première implantation et un budget.",
    },
    {
      question: "Combien de temps dure la réalisation d’un projet soft play ?",
      answer: "En moyenne 6 à 10 semaines : conception 2 à 3 semaines, production 3 à 5 semaines, montage 3 à 14 jours selon l’ampleur et l’accès au site.",
    },
    {
      question: "Dois-je disposer d’un projet d’architecte finalisé ?",
      answer: "Non. Un plan du local avec les dimensions et les hauteurs suffit. Notre équipe de conception préparera le concept et les plans de montage.",
    },
    {
      question: "Comment se déroule le processus de chiffrage ?",
      answer: "Sur la base des plans et d’un échange sur vos attentes, nous préparons un devis et une visualisation.",
    },
    {
      question: "Quelles normes s’appliquent à la construction d’une aire de jeux ?",
      answer: "Nous concevons et réalisons toutes les structures conformément aux normes EN 1176 et EN 1177 – les normes européennes de sécurité pour les équipements de loisirs.",
    },
    {
      question: "Des réceptions techniques sont-elles nécessaires ?",
      answer: "Oui. Après la fin du montage, chaque site passe une réception initiale effectuée par un organisme de certification. Après le contrôle de conformité à EN 1176/EN 1177, vous recevez un dossier complet pour l’assureur et pour vos archives.",
    },
    {
      question: "Quels documents recevrai-je après le montage ?",
      answer: "Rapport de réception initiale, certificats des matériaux, instructions d’utilisation, plan de contrôles et dossier as-built au format PDF.",
    },
    {
      question: "Aidez-vous à préparer le local ?",
      answer: "Oui. Avant le montage, nous envoyons des directives concernant le sol, l’éclairage, les prises électriques et la protection des murs. Cela permet un montage sans interruptions.",
    },
    {
      question: "Quelles sont les hauteurs minimales du local ?",
      answer: "Minimum recommandé : 300 cm. Pour des locaux plus bas, nous concevons un aménagement horizontal sans niveaux.",
    },
    {
      question: "Peut-on combiner le soft play avec un café ou un espace parents ?",
      answer: "Bien sûr. Nous aidons à planifier une implantation ergonomique – pour que les zones s’harmonisent visuellement et restent sûres pour les enfants.",
    },
  ],
  [
    {
      question: "Qu’en est-il de la garantie ?",
      answer: "Nous offrons standard 24 mois de garantie sur la structure et les éléments rembourrés.",
    },
    {
      question: "Proposez-vous une assistance après l’ouverture ?",
      answer: "Oui. Nous assurons la formation du personnel, un plan de contrôles quotidiens et un support de service pendant toute la durée d’exploitation.",
    },
    {
      question: "Comment planifier les contrôles après l’ouverture ?",
      answer: "Nous recommandons un contrôle tous les 6 ou 12 mois, selon l’intensité de fréquentation.",
    },
    {
      question: "Peut-on commander une conception sans engagement ?",
      answer: "Oui. Nous préparons un concept 2D avec un chiffrage – ce n’est qu’après validation que nous passons à la conception détaillée.",
    },
    {
      question: "Réalisez-vous des projets à l’étranger ?",
      answer: "Oui, nous livrons, montons et assurons la maintenance des structures dans tous les pays de l’Union européenne.",
    },
    {
      question: "Quels sont les coûts indicatifs de l’investissement ?",
      answer: "Le coût dépend прежде tout de la taille et de la complexité du projet – du nombre de niveaux, du type d’attractions et des finitions.",
    },
    {
      question: "Puis-je voir des réalisations en fonctionnement ?",
      answer: "Oui. Vous pouvez visiter certaines réalisations soft play afin de voir nos structures et notre niveau de finition dans des sites en activité.",
    },
    {
      question: "Comment se déroulent le transport et le montage ?",
      answer: "Nous livrons tous les éléments prêts à être assemblés. L’équipe de montage IPC réalise l’installation.",
    },
    {
      question: "Aidez-vous à promouvoir un nouveau site ?",
      answer: "Oui, nous pouvons fournir des photos et des vidéos du montage ou aider à préparer des supports pour l’ouverture.",
    },
    {
      question: "Et après l’ouverture ?",
      answer: "Nous vous accompagnons pendant les premiers mois – rappels de contrôles, accès au service et possibilité de modernisation lorsque la zone se développe.",
    },
  ],
];
