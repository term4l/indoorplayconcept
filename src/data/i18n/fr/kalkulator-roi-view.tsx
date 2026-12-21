/** Teksty widoku Kalkulator ROI (/fr/calculateur-roi/) – z oryginału fr; struktura jak src/data/content/kalkulator-roi-view.tsx. */
import type { RoiCalculatorLabels } from "@/data/content/kalkulator-roi-view";

export const kalkulatorRoiView = {
  hero: {
    image: "/images/kalkulator-roi/hero.webp",
    kicker: "CALCULATEUR ROI",
    title: "Calculateur de retour sur investissement",
    lead: "Saisissez vos propres hypothèses. Consultez les revenus, les coûts estimés et le délai de retour sur investissement indicatif.",
  },
  intro: {
    heading: "Quel est le retour sur investissement (ROI) d’une aire de jeux indoor ?",
    readMore: { more: "lire la suite", less: "réduire la description" },
    description: (
      <>
        <p>
          Le retour sur investissement (ROI, Return on Investment) est l’un des sujets les plus importants pour tout
          investisseur qui prévoit d’ouvrir une aire de jeux indoor. En pratique, le ROI indique à quelle vitesse les
          fonds consacrés à la construction et à l’équipement du site commencent à être récupérés grâce aux revenus
          générés par les visiteurs. Chez Indoor Play Concept, nous aidons depuis des années les entrepreneurs et les
          investisseurs à évaluer le potentiel de ce type d’investissement, en concevant des zones de jeux qui allient
          fonctionnalité, sécurité et rentabilité.
        </p>
        <p>
          Le calculateur ROI d’Indoor Play Concept est un outil simple qui permet d’estimer combien de temps il faudra
          pour récupérer votre investissement dans votre aire de jeux. À partir de données telles que la population dans
          la zone de chalandise, le pourcentage de visiteurs, le prix du billet ou les coûts fixes, vous pouvez
          rapidement vérifier si le projet envisagé est rentable et dans quel délai il commencera à générer des
          bénéfices.
        </p>
        <div role="heading" aria-level={2}>
          Ce qui influence le ROI
        </div>
        <p>De nombreux facteurs influencent le résultat du ROI :</p>
        <ul>
          <li>l’emplacement du site et le nombre de visiteurs potentiels,</li>
          <li>le prix du billet ainsi que les sources de revenus additionnelles (anniversaires, restauration, automates),</li>
          <li>le coût du loyer, les salaires du personnel et les frais d’exploitation,</li>
          <li>la saisonnalité ainsi que la manière dont le marketing est mené,</li>
          <li>la durabilité et la qualité des matériaux utilisés dans les structures soft play.</li>
        </ul>
        <p>
          En tant que fabricant d’aires de jeux indoor, Indoor Play Concept fournit non seulement des structures
          professionnelles, mais aussi le savoir-faire permettant d’augmenter la rentabilité de l’investissement. Grâce
          à notre expérience en conception, production et montage d’aires de jeux, nous pouvons conseiller sur
          l’optimisation de la surface, le choix des attractions adaptées et l’équilibre entre les coûts d’exploitation
          et les revenus.
        </p>
        <div role="heading" aria-level={2}>
          En combien de temps l’investissement est-il amorti
        </div>
        <p>
          Un investissement bien planifié dans une aire de jeux peut être amorti en quelques années, et une conception
          adaptée des zones d’anniversaire, d’un cafe ou d’espaces thématiques peut réduire sensiblement ce délai. Le ROI
          n’est pas seulement une question de chiffres, c’est une image réelle de la manière dont un projet réfléchi se
          traduit par une activité stable autour d’une zone familiale.
        </p>
        <p>
          Les statistiques montrent que jusqu’à 34 % des entreprises ne mesurent pas régulièrement leur ROI, et
          qu’environ 30 % seulement des marketeurs savent évaluer de manière fiable le retour des actions. Pendant ce
          temps, les entreprises qui suivent le ROI obtiennent une meilleure performance et prennent plus rapidement de
          bonnes décisions.
        </p>
        <div role="heading" aria-level={2}>
          Pourquoi il vaut la peine d’utiliser le calculateur
        </div>
        <p>
          C’est précisément pourquoi il vaut la peine de consacrer un moment à compléter le calculateur. Il vous aidera
          à voir le potentiel de votre parc, à éviter des hypothèses erronées et à prendre des décisions fondées sur des
          faits. Votre succès est notre succès, plus vous maîtrisez les chiffres, plus vous construisez l’avenir avec
          confiance.
        </p>
        <p>
          Commencez par l’analyse. Vérifiez quels résultats votre idée donne dans notre calculateur ROI, puis parlons du
          concept.
        </p>
      </>
    ),
  },
  interpret: {
    heading: "Comment interpréter les résultats",
    text: "Le calculateur fournit un résultat indicatif basé sur vos données. Considérez-le comme un point de départ pour discuter du budget et du modèle d’exploitation. Les résultats dépendent du marché local et de l’organisation du travail.",
    notes: (
      <>
        <p>Population et visiteurs : pour un nouveau site, généralement 2-5 % de la population par mois. À vérifier localement.</p>
        <p>Revenu par enfant : billet + dépenses additionnelles (restauration, automates, anniversaires).</p>
        <p>Coûts de personnel : dépendent des plannings et de la surface. Tenez compte des pauses, des formations et de la saisonnalité.</p>
        <p>Leasing : le plus souvent 5-7 ans ; son coût influe sur le délai de retour sur investissement.</p>
      </>
    ),
    tips: {
      heading: "Conseils pratiques",
      items: [
        "Analysez l’affluence du week-end et en semaine – adaptez les horaires d’ouverture.",
        "Planifiez les contrôles techniques à l’avance (EN 1176/1177).",
        "Suivez les avis clients – de petits ajustements apportent souvent un grand effet.",
        "Combinez l’offre d’anniversaire avec la restauration – cela simplifie la décision des parents.",
      ],
    },
  },
  assumptions: {
    heading: "Hypothèses de base",
    text: "Saisissez vos données et observez comment le résultat évolue. Le calculateur recalcule tout automatiquement.",
  },
  results: {
    heading: "Résultats du calcul",
    cta: "Parlons de vos hypothèses",
    note: "Les résultats sont indicatifs. Ensemble, nous validerons le potentiel local et le modèle d’exploitation optimal.",
  },
  calculator: {
    format: { locale: "fr-FR", paybackUnavailable: "Indisponible (résultat négatif)", monthsSuffix: "mois" },
    rangeTitle: "De {min} à {max}",
    investment: {
      heading: "Investissement",
      city: { label: "Ville du projet", placeholder: "ex. Varsovie" },
      cityHelp: "La ville sera incluse dans le résultat envoyé par e-mail.",
    },
    revenue: { heading: "Revenus" },
    birthdays: {
      heading: "Anniversaires (revenu supplémentaire)",
      help: (
        <>
          Indiquez le nombre de fêtes par <strong>mois</strong>.
        </>
      ),
    },
    costs: { heading: "Coûts" },
    fields: {
      population: { label: "Population (personnes à portée)", placeholder: "ex. 100000" },
      visitors_percent: { label: "Taux de visiteurs / mois (%)", placeholder: "ex. 3" },
      ticket_price: { label: "Prix du billet", placeholder: "ex. 30" },
      additional_revenue: { label: "Revenu supplémentaire par enfant", placeholder: "ex. 10" },
      parties_per_month: { label: "Fêtes d'anniversaire / mois", placeholder: "ex. 26" },
      kids_per_party: { label: "Enfants par fête (moy.)", placeholder: "ex. 12" },
      birthday_ticket: { label: "Billet anniversaire / enfant", placeholder: "ex. 49" },
      birthday_upsell: { label: "Dépenses supplémentaires / enfant", placeholder: "ex. 15" },
      area: { label: "Surface / m²", placeholder: "ex. 200" },
      rent_per_m2: { label: "Loyer / m²", placeholder: "ex. 10" },
      staff_hourly: { label: "Coût du personnel / h", placeholder: "ex. 25" },
      daily_hours: { label: "Heures d'ouverture / jour", placeholder: "ex. 10" },
      employees: { label: "Nombre d’employés", placeholder: "ex. 3" },
      working_days: { label: "Jours ouvrés / mois", placeholder: "ex. 26" },
      utilities: { label: "Coûts des charges / mois", placeholder: "ex. 2000" },
      equipment_cost: { label: "Coût de construction et d’équipement", placeholder: "ex. 400000" },
      lease_months: { label: "Durée du leasing (mois)", placeholder: "ex. 60" },
      annual_interest: { label: "Taux d’intérêt annuel (%)", placeholder: "ex. 6" },
    },
    results: {
      visitors: "Visiteurs / mois",
      revenue: "Revenu mensuel (total)",
      birthdays: "dont anniversaires : {value}",
      costs: "Coûts mensuels totaux",
      profit: "Résultat mensuel",
      payback: "Durée de retour estimée",
    },
    email: {
      heading: "Envoyer le résultat par e-mail",
      placeholder: "Votre e-mail",
      aria: "Votre e-mail",
      send: "Envoyer le résultat",
      consent: {
        text: "Je consens au traitement de mes données personnelles afin de traiter ma demande conformément à la",
        linkLabel: "Politique de confidentialité",
        suffix: ".",
      },
      invalid: "Veuillez saisir une adresse e-mail valide.",
      noConsent: "Veuillez cocher la case de consentement au traitement des données.",
      sending: "Envoi en cours…",
      sent: "Envoyé ! Vérifiez votre boîte e-mail.",
      failed: "L’envoi du message a échoué. Veuillez réessayer plus tard.",
    },
  } satisfies RoiCalculatorLabels,
};
