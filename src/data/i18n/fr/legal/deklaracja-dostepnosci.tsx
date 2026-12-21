import type { LegalSection } from "@/components/pages/legal/LegalPage";
import type { LegalPageContent } from "@/data/i18n/types";

// Treść deklaracji – przeniesiona 1:1 z oryginalnej strony fr (/fr/declaration-daccessibilite/).

export const accessibilitySections: LegalSection[] = [
  {
    title: "Introduction",
    body: (
      <>
        <p>
          La présente déclaration concerne le site indoorplayconcept.com,
          exploité par Indoor Play Concept (IPC Rafał Nowicki). Nous visons à
          garantir l’accessibilité numérique conformément aux recommandations
          WCAG 2.1 au niveau AA.
        </p>
        <p>Date de publication de la déclaration : 1 août 2024</p>
        <p>Date de dernière mise à jour : 4 octobre 2025</p>
      </>
    ),
  },
  {
    title: "Statut de conformité",
    body: (
      <p>
        Le site est partiellement conforme aux recommandations WCAG 2.1 au
        niveau AA. Ci-dessous, nous listons les limitations connues que nous
        prévoyons d’améliorer prochainement.
      </p>
    ),
  },
  {
    title: "Limitations d’accessibilité connues",
    body: (
      <>
        <ul>
          <li>
            Curseur « avant/après » : absence de prise en charge complète au
            clavier et absence d’attributs ARIA pour le rôle de curseur.
          </li>
          <li>
            Fenêtres modales : absence de piège de focus (focus trap) et
            descriptions ARIA incomplètes.
          </li>
          <li>
            Lien « Passer au contenu » : il n’existe actuellement pas de
            raccourci permettant d’éviter la navigation répétitive.
          </li>
          <li>
            Focus visible : sur certains éléments, il peut être moins bien
            perceptible.
          </li>
          <li>
            Animations : certaines animations ne respectent pas le réglage «
            Réduire les animations ».
          </li>
          <li>
            Contraste des petits textes : certaines petites mentions présentent
            un contraste insuffisant.
          </li>
        </ul>
        <p>
          Ces limitations n’affectent pas l’accès aux contenus essentiels. Nous
          travaillons à les améliorer progressivement.
        </p>
      </>
    ),
  },
  {
    title: "Périmètre du site et informations techniques",
    body: (
      <ul>
        <li>Le site est responsive et adapté aux appareils mobiles.</li>
        <li>
          Les contenus sont structurés de manière sémantique (titres,
          aria-labels).
        </li>
        <li>
          Les images disposent de textes alternatifs lorsque cela est possible.
        </li>
        <li>Les formulaires comportent des libellés de champs explicites.</li>
        <li>Navigateurs pris en charge : Chrome, Edge, Firefox, Safari.</li>
      </ul>
    ),
  },
  {
    title: "Méthodologie d’évaluation de la conformité",
    body: (
      <p>
        L’évaluation initiale a été réalisée en interne : examen de la
        sémantique HTML, de la navigation au clavier, des balises ARIA, du
        contraste et du comportement des fenêtres modales. Au fur et à mesure de
        l’évolution du site, nous prévoyons des revues périodiques et des tests
        avec des utilisateurs.
      </p>
    ),
  },
  {
    title: "Signalement des problèmes et contact",
    body: (
      <>
        <p>
          Si vous rencontrez des difficultés lors de l’utilisation du site,
          veuillez nous contacter:
        </p>
        <ul>
          <li>E-mail: hello@indoorplayconcept.com</li>
          <li>
            Téléphone: <a href="tel:+48663960969">+48 663 960 969</a>
          </li>
        </ul>
        <p>
          Merci d’indiquer l’adresse de la sous-page, une description du
          problème et vos coordonnées. Nous répondons généralement sous 14 jours
          ouvrés.
        </p>
        <p>
          Nous sommes une entité privée – cette déclaration est volontaire. Nous
          mettons à disposition un canal de contact alternatif (téléphone ou
          e-mail) si un contenu spécifique s’avère inaccessible.
        </p>
      </>
    ),
  },
  {
    title: "Aménagements et modes d’accès alternatifs",
    body: (
      <ul>
        <li>
          Sur demande, nous pouvons fournir le contenu sous une forme plus
          simple par e-mail.
        </li>
        <li>
          Nous décrivons les supports graphiques par écrit dans notre message de
          réponse.
        </li>
        <li>
          Pour les vidéos, nous fournissons une transcription sur demande.
        </li>
      </ul>
    ),
  },
];

/** Hero + sekcje strony (teksty hero 1:1 z oryginału fr). */
export const accessibilityPage: LegalPageContent = {
  title: "Déclaration d’accessibilité",
  subtitle: (
    <>
      Accessibilité du site <br />
      indoorplayconcept.com
    </>
  ),
  lead: "Nous souhaitons que chacun – y compris les personnes en situation de handicap – puisse utiliser notre site confortablement. Ci-dessous, nous décrivons l’état de conformité et la manière de signaler les problèmes.",
  image: "/images/play-magazine/marketing-sali-zabaw.avif",
  sections: accessibilitySections,
};
