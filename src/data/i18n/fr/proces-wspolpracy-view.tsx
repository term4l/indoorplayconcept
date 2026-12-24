/** Proces współpracy (fr, forma „vous”) – tłumaczenie z PL (src/data/content/proces-wspolpracy.tsx), 24.12.2026; strony nie było w oryginale. */
import { localizeCooperation } from "@/data/content/proces-wspolpracy";
import { pages } from "./pages";

export const procesWspolpracyView = localizeCooperation({
  contactUrl: pages.kontakt!.path,
  ui: {
    heroKicker: "Indoor Play Concept • La première étape",
    heroTitle: "Votre chemin vers",
    heroTitleAccent: "votre propre projet",
    heroLead:
      "Chaque investisseur part d’un point différent. Choisissez la réponse qui décrit le mieux votre situation. Découvrez les différentes possibilités et décidez vous-même comment vous souhaitez commencer à collaborer avec IPC.",
    mapLabel: "Carte de la collaboration • choisissez votre parcours",
    reset: "Recommencer",
    startTitle: "Je suis investisseur",
    startHint: "Cliquez pour commencer",
    startHintActive: "Choisissez l’un des parcours ci-dessous",
    step: "Étape",
    stepStage: "À quelle étape en êtes-vous ?",
    stepBudget: "Savez-vous déjà combien vous souhaitez investir ?",
    stepNeeds: "Qu’est-ce qui répond le mieux à vos besoins ?",
    stepExpressPlanner: "Commencez par IPC Planner 3D",
    stepExpressKit: "Choisissez maintenant votre kit de réalisation",
    openPlanner: "Ouvrir IPC Planner 3D",
    chosenPath: "Le parcours que vous avez choisi",
    whatNext: "Et ensuite ?",
    downloadPdf: "Télécharger le document PDF",
    downloadingPdf: "Téléchargement du PDF...",
    docReadyPlanner: "Le téléchargement du document a été lancé. Vous pouvez maintenant ouvrir IPC Planner 3D et commencer la conception.",
    docReadyContact:
      "Le téléchargement du document a été lancé. Remplissez les champs du PDF, enregistrez le fichier et envoyez-le à IPC afin que nous puissions discuter ensemble des prochaines étapes.",
    startDesigning: "Commencer la conception",
    talkAboutProject: "Parlons de votre projet",
    pdfError: "Le document PDF n’a pas pu être téléchargé. Réessayez dans un instant ou écrivez-nous.",
    chooseAnother: "Choisir une autre possibilité",
    startOver: "Reprendre depuis le début",
  },
  budget: {
    defined: { title: "J’ai un montant défini", teaser: "Je sais quelle somme je souhaite consacrer à la réalisation." },
    estimate: { title: "Je veux connaître les coûts", teaser: "J’ai besoin de savoir combien mon investissement peut coûter." },
  },
  paths: {
    building: {
      title: "J’ai un bâtiment",
      intro:
        "Vous avez un bâtiment ou un local sur lequel vous détenez un titre juridique, ainsi qu’une première vision d’une aire de jeux intérieure, d’un parc de trampolines ou d’une zone Ninja. La décision d’investir est déjà prise — vous cherchez maintenant un prestataire éprouvé à qui confier la réalisation.",
      needs: (
        <>
          <p>
            C’est le moment de vérifier comment exploiter au mieux l’espace : adapter la disposition des zones et les attractions aux
            dimensions, à la hauteur et aux contraintes techniques du bâtiment.
          </p>
          <p>
            <strong>Préparez la documentation technique du bâtiment</strong> — plans, coupes, dimensions et informations sur les
            installations. Elle vous aidera à élaborer un concept réaliste et à éviter de prévoir des solutions irréalisables dans ce lieu.
          </p>
        </>
      ),
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Je veux élaborer moi-même un premier concept.",
          lead: "Vous avez l’espace et votre propre vision, mais avant d’entrer dans les détails, vous voulez voir comment les attractions peuvent s’intégrer dans le bâtiment.",
          body: "Vous avez besoin d’un outil pour définir les dimensions de la salle, disposer les éléments et comparer différentes idées sans attendre les premières visualisations. IPC Planner 3D permet de créer un premier agencement 2D/3D, de vérifier la disposition des attractions et de consulter le coût indicatif des éléments. C’est un point de départ pour la suite des échanges avec notre équipe, et non un projet d’exécution finalisé.",
          tasks: [
            "Préparez les dimensions et la hauteur de l’espace.",
            "Indiquez les principales contraintes du bâtiment.",
            "Essayez plusieurs dispositions d’attractions et enregistrez la variante choisie.",
          ],
          cta: "Accéder à IPC Planner 3D",
        },
        "paid-design": {
          title: "Projet sur commande",
          teaser: "J’ai besoin que des spécialistes élaborent le projet.",
          lead: "Vous avez un bâtiment, mais vous ne souhaitez pas choisir vous-même les attractions ni analyser tout l’agencement de l’espace.",
          body: "Vous avez besoin d’un concept élaboré par des professionnels, qui tienne compte du caractère du lieu, des attentes du public, de l’espace disponible et du budget. Dans le cadre des travaux de conception payants, il est possible de définir l’étendue de l’étude, le nombre de variantes, les délais et les règles de modification. Les détails et le prix sont convenus individuellement avant le début des travaux.",
          tasks: [
            "Envoyez le plan et les dimensions du bâtiment.",
            "Précisez les tranches d’âge, les types d’attractions et le budget.",
            "Convenez avec IPC de l’étendue et des conditions du projet.",
          ],
          cta: "Se renseigner sur un projet",
        },
        "design-agreement": {
          title: "Contrat de conception",
          teaser: "Je suis prêt à convenir des conditions formelles de la conception.",
          lead: "Votre espace est déjà défini et vous avez décidé de passer des discussions à une commande formelle des travaux de conception.",
          body: "Vous avez besoin d’étapes de collaboration clairement décrites : étendue du projet, délais, rémunération, documents de départ, mode de validation du concept et règles de modification. Le contrat de conception organise les obligations réciproques et précise le résultat des travaux. Avant la signature, nous préciserons ensemble ces conditions.",
          tasks: [
            "Préparez les coordonnées de l’investisseur et l’emplacement du site.",
            "Convenez de l’étendue et du calendrier de la documentation.",
            "Discutez des conditions du contrat avec IPC.",
          ],
          cta: "Parler du contrat",
        },
        video: {
          title: "Visioconférence",
          teaser: "Je veux discuter des possibilités du bâtiment lors d’une réunion en ligne.",
          lead: "Vous avez un bâtiment et des questions auxquelles il est plus facile de répondre en examinant l’espace ensemble.",
          body: "Vous avez besoin d’un échange rapide sur les dimensions, la hauteur, les attractions possibles, le budget et les prochaines étapes. La réunion en ligne aidera à déterminer quelles informations manquent encore, quelles variantes méritent d’être envisagées et si une visite sur place ou d’autres travaux de conception seront nécessaires.",
          tasks: ["Préparez un plan ou des photos du site.", "Notez vos questions les plus importantes.", "Indiquez la date que vous préférez pour l’échange."],
          cta: "Planifier une visioconférence",
        },
        "site-paid": {
          title: "Visite sur place sur commande",
          teaser: "J’ai besoin d’un examen du site sur place.",
          lead: "Vous avez un bâtiment, mais le plan et les photos ne suffisent pas pour évaluer ses possibilités de façon fiable.",
          body: "Vous avez besoin d’une visite sur place pour discuter ensemble des dimensions, de l’accès, des obstacles structurels et des conditions du montage prévu. La visite sur commande est une prestation distincte, dont nous fixons l’étendue, le coût et la date avant le déplacement. Elle ne remplace ni les réceptions obligatoires ni les expertises du bâtiment.",
          tasks: ["Indiquez l’adresse et les informations de base sur le bâtiment.", "Signalez les points à vérifier.", "Convenez de la date et des conditions de la visite."],
          cta: "Se renseigner sur une visite",
        },
      },
    },
    "no-building": {
      title: "Je cherche un local",
      intro:
        "Vous avez déjà choisi un local ou un bâtiment et vous êtes sur le point de signer le bail ou l’acte d’achat. La décision d’investir est presque prise. Vous savez que la préparation du projet demande du temps et que des modifications tardives peuvent entraîner des coûts supplémentaires — c’est pourquoi vous voulez commencer à planifier suffisamment tôt.",
      needs:
        "C’est le bon moment pour vérifier la documentation du local choisi : plans, hauteurs, installations et contraintes techniques. Vous pourrez ainsi évaluer les possibilités de disposition des attractions et préparer un concept fondé sur les paramètres réels du bâtiment. Des vérifications précoces faciliteront les décisions suivantes et réduiront le risque de corrections coûteuses après la signature.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Je veux vérifier la disposition des attractions dans le local choisi.",
          lead: "Vous avez un local précis en vue et voulez vérifier les dispositions possibles des attractions avant de finaliser la location ou l’achat.",
          body: "Vous avez besoin de vérifier si vos idées conviennent au local choisi. Dans IPC Planner 3D, vous pouvez reproduire les dimensions de l’espace, disposer les attractions, comparer les variantes et connaître le coût indicatif des éléments. Il vous sera ainsi plus facile de fixer vos priorités avant de signer. Le concept doit ensuite être vérifié au regard de la documentation et des conditions techniques du bâtiment.",
          tasks: [
            "Réfléchissez aux attractions les plus importantes.",
            "Saisissez les dimensions du local choisi et testez la disposition des attractions.",
            "Enregistrez la variante choisie pour la suite des échanges.",
          ],
          cta: "Commencer par IPC Planner 3D",
        },
        "paid-design": {
          title: "Projet sur commande",
          teaser: "Je veux commander un projet pour un local que je prévois de louer ou d’acheter.",
          lead: "Vous avez choisi un local et souhaitez commander un concept avant de prendre des engagements définitifs.",
          body: "L’élaboration payante d’un concept permettra de définir la disposition des zones, le choix des attractions et l’étendue des travaux prévus pour le local indiqué. Il vaut la peine de commencer suffisamment tôt : la préparation du projet et les éventuelles corrections demandent du temps, et les modifications peuvent entraîner des coûts supplémentaires. Nous convenons individuellement de l’étendue, du résultat et du prix des travaux ; les solutions définitives exigent une vérification des paramètres techniques du bâtiment.",
          tasks: ["Décrivez la clientèle visée.", "Indiquez les attractions souhaitées et vos principales priorités.", "Convenez de l’étendue du premier concept."],
          cta: "Se renseigner sur un concept",
        },
        video: {
          title: "Visioconférence",
          teaser: "Je veux discuter du local choisi avant de signer le contrat.",
          lead: "Vous êtes sur le point de louer ou d’acheter un local et souhaitez discuter de ses possibilités avant de prendre la décision finale.",
          body: "Pendant la visioconférence, nous pouvons examiner le plan du local choisi, sa hauteur, ses contraintes techniques, les attractions prévues et le calendrier de préparation du projet. Nous déterminerons quelles informations il convient encore de vérifier avant la signature du bail ou de l’acte d’achat. Cet échange ne remplace pas une évaluation technique du bâtiment.",
          tasks: [
            "Préparez une courte description de votre idée.",
            "Indiquez l’emplacement et le montant prévu de l’investissement.",
            "Préparez le plan, des photos et les données techniques disponibles du local.",
          ],
          cta: "Planifier un premier échange",
        },
      },
    },
    modernization: {
      title: "Modernisation",
      intro: "Vous exploitez déjà un site de loisirs ou possédez une structure existante et souhaitez la réaménager, la rafraîchir ou l’agrandir avec de nouvelles attractions.",
      needs: "Vous devez évaluer l’état de l’équipement actuel, l’espace disponible, l’impact des changements sur le fonctionnement du site et l’étendue des éventuels travaux de montage.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Je veux planifier moi-même les nouvelles attractions.",
          lead: "Vous connaissez déjà votre site et avez des idées de changements, mais vous voulez d’abord les visualiser.",
          body: "Vous avez besoin d’un moyen simple de préparer un premier agencement des nouveaux éléments et de montrer à votre équipe ce que vous prévoyez de changer. IPC Planner 3D permet de construire un concept 2D/3D et d’obtenir une liste indicative des éléments. Avant la réalisation de la modernisation, une vérification distincte de la compatibilité, des fixations et de la sécurité de la structure existante est indispensable.",
          tasks: ["Rassemblez les dimensions de la zone existante.", "Choisissez les éléments à conserver et à remplacer.", "Préparez un concept des changements à examiner ensemble."],
          cta: "Ouvrir IPC Planner 3D",
        },
        "paid-design": {
          title: "Projet sur commande",
          teaser: "Je veux confier à IPC la préparation du projet de modernisation.",
          lead: "Vous prévoyez de réaménager ou d’agrandir une structure existante et préférez confier l’élaboration du concept à des spécialistes.",
          body: "Vous avez besoin d’un projet de modification qui tienne compte de l’agencement actuel du site, des éléments à conserver, des nouvelles attractions et de l’étendue prévue des travaux. Sur la base de la documentation disponible et de vos attentes, nous conviendrons de l’étendue de l’étude payante, de son prix et de son calendrier. Avant la réalisation, une vérification supplémentaire de l’état, des fixations et de la sécurité de la structure existante peut être nécessaire — le concept seul ne remplace pas une telle évaluation.",
          tasks: [
            "Préparez des photos, les dimensions et la documentation disponible de la structure existante.",
            "Indiquez les éléments que vous souhaitez conserver, remplacer ou ajouter.",
            "Décrivez le résultat attendu, l’étendue des changements et le budget indicatif, si vous le connaissez.",
          ],
          cta: "Se renseigner sur un projet de modernisation",
        },
        video: {
          title: "Visioconférence",
          teaser: "Je veux discuter du réaménagement en ligne avec IPC.",
          lead: "Vous savez ce que vous voulez changer, mais vous avez besoin d’échanger sur l’étendue et les possibilités techniques de la modernisation.",
          body: "Pendant la visioconférence, nous pouvons examiner ensemble les photos, les dessins disponibles et la description des problèmes. Nous déterminerons si les informations suffisent pour préparer l’étape suivante ou si des mesures supplémentaires ou un examen du site sont nécessaires. Une évaluation à distance ne remplace pas les contrôles techniques obligatoires.",
          tasks: ["Préparez des photos et les dimensions de la zone.", "Indiquez ce qui doit rester et ce qui doit être remplacé.", "Décrivez la période souhaitée pour les travaux."],
          cta: "Planifier une visioconférence",
        },
        "site-opportunity": {
          title: "Visite sur place à l’occasion d’un autre déplacement",
          teaser: "Je peux attendre une visite d’IPC lors d’un autre déplacement.",
          lead: "Vous prévoyez une modernisation, mais vous n’avez pas besoin d’un examen immédiat sur place et vous êtes flexible sur la date.",
          body: "Si notre équipe réalise des travaux dans votre région, nous pouvons vérifier s’il est possible de combiner les visites. Une telle date dépend du calendrier réel et n’est pas garantie. Avant d’en convenir, nous confirmerons l’étendue de l’examen et les éventuels coûts ; vous pourrez ainsi juger s’il vaut la peine d’attendre ou si une visite dédiée est préférable.",
          tasks: ["Envoyez l’emplacement du site.", "Décrivez l’étendue de l’examen dont vous avez besoin.", "Indiquez dans quelle mesure la date de la modernisation est flexible."],
          cta: "Demander une date qui convient",
        },
        "site-paid": {
          title: "Visite sur place sur commande",
          teaser: "J’ai besoin d’une visite sur place organisée spécialement.",
          lead: "Votre modernisation nécessite un examen de la structure existante, des mesures ou une consultation directement sur le site.",
          body: "Vous avez besoin d’organiser un déplacement dédié d’IPC, indépendant d’autres réalisations. Lors de l’examen convenu, nous pouvons recueillir les informations nécessaires à la suite de l’évaluation des changements prévus et à l’organisation des travaux. Nous conviendrons de l’étendue, de la date et du coût de la visite avant la commande. Les évaluations spécialisées et les réceptions, si elles sont requises, sont convenues séparément.",
          tasks: ["Indiquez l’adresse du site et vos coordonnées.", "Envoyez des photos et une description de l’équipement existant.", "Définissez les priorités et une date proposée pour la visite."],
          cta: "Commander une visite sur place",
        },
      },
    },
    research: {
      title: "Première exploration",
      intro: "Vous vous intéressez à un investissement dans un espace de loisirs, mais vous n’avez pas encore de plan précis, de bâtiment ni de budget.",
      needs: "Pour commencer, vous avez besoin de voir les types d’attractions possibles et de comprendre de quoi dépendent l’échelle et le coût indicatif du projet.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Je veux découvrir les possibilités et tester mes propres idées.",
          lead: "Vous découvrez le secteur et ne souhaitez pas encore vous engager sur l’étendue précise de l’investissement.",
          body: "Vous avez besoin d’explorer librement à quoi peut ressembler une aire de jeux intérieure, un parc de trampolines ou une zone Ninja. IPC Planner 3D permet d’expérimenter avec l’agencement et de découvrir les prix indicatifs des éléments. Vous pouvez le considérer comme une première source d’inspiration, sans obligation de commander un projet. Plus tard, quand votre idée sera plus précise, il sera plus facile de parler d’un investissement réel.",
          tasks: ["Choisissez le type de site qui vous intéresse.", "Testez des exemples d’agencements et d’attractions.", "Notez vos questions et vos idées pour l’étape suivante."],
          cta: "Commencer votre projet",
        },
      },
    },
    express: {
      title: "Parcours de collaboration express",
      intro:
        "Vous voulez réaliser une aire de jeux intérieure, un parc de trampolines ou une zone Ninja à des conditions encore plus avantageuses ? Vous créez le projet et organisez le montage vous-même, tandis qu’IPC fournit les matériaux, la documentation et l’assistance. Ensemble, nous limitons les coûts de réalisation.",
      needs:
        "Vous n’avez pas besoin d’indiquer de budget. Commencez par IPC Planner 3D et vérifiez votre idée ainsi que les prix indicatifs. Choisissez ensuite un kit complet de matériaux pour une réalisation autonome. Vous prenez en charge une partie des tâches, nous apportons l’appui technique et le savoir-faire — la collaboration de deux partenaires indépendants peut ainsi être nettement plus avantageuse.",
      endpoints: {
        planner: {
          title: "IPC Planner 3D",
          teaser: "Je veux vérifier moi-même les possibilités et préparer le projet.",
          lead: "Vous voulez commencer sans indiquer de budget et décider vous-même de l’aspect de votre investissement.",
          body: "Dans IPC Planner 3D, vous pouvez saisir les dimensions de l’espace, disposer les attractions en vue 2D/3D et vérifier le coût indicatif des éléments choisis. Vous préparerez ainsi un concept à transmettre à IPC comme point de départ pour convenir du kit complet de matériaux, de la documentation et de l’étendue de l’assistance. Vous n’avez pas besoin de commander un projet séparé dès le début.",
          tasks: [
            "Préparez les dimensions et les informations de base sur l’espace.",
            "Disposez vous-même les attractions et enregistrez la variante choisie.",
            "Transmettez le projet à IPC lorsque vous serez prêt à commander les matériaux.",
          ],
          cta: "Ouvrir IPC Planner 3D",
        },
        "express-kit": {
          title: "Kit complet pour une réalisation autonome",
          teaser: "Je veux commander les matériaux, la documentation et l’assistance au montage d’IPC.",
          lead: "Nous unissons nos forces : vous planifiez et organisez vous-même le montage, et IPC fournit les matériaux et l’assistance. Cette répartition des tâches permet de réduire nettement les coûts de l’ensemble de la réalisation.",
          body: "Vous recevez un kit complet de matériaux avec toute la documentation, et un coordinateur en ligne vous accompagne pendant le montage. Si nécessaire, vous pouvez également commander la visite d’un spécialiste sur place. Nous proposons des conditions d’achat attractives, et les Revendeurs bénéficient de conditions de collaboration négociées individuellement. Vous n’avez pas besoin d’indiquer de budget. Le prix final dépend du kit choisi et des conditions convenues.",
          tasks: [
            "Envoyez votre projet réalisé dans IPC Planner 3D ou décrivez la structure prévue.",
            "Indiquez le lieu de livraison et l’étendue des matériaux nécessaires.",
            "Convenez de la documentation, de l’assistance du coordinateur en ligne et des éventuelles visites sur place.",
          ],
          cta: "Commencer votre projet",
        },
      },
    },
  },
});
