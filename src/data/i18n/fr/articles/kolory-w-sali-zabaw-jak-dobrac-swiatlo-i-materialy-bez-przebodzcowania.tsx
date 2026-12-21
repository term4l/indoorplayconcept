// Treść wpisu przeniesiona 1:1 z oryginału (fr) – blok "post content".
import { AppLink } from "@/components/AppLink";
import type { ArticleContent } from "@/components/pages/article/types";
import styles from "@/components/pages/article/ArticleBody.module.css";

export const content: ArticleContent = {
  headings: [
    { id: "tl-dr", text: "TL;DR", level: 2 },
    { id: "les-principales-decisions-en-bref", text: "Les principales décisions en bref", level: 2 },
    { id: "plan-d-rsquo-action", text: "Plan d&rsquo;action", level: 2 },
    { id: "1-couleurs-emotions-orientation-et-securite", text: "1. Couleurs – émotions, orientation et sécurité", level: 2 },
    { id: "regles-de-selection-des-couleurs", text: "Règles de sélection des couleurs:", level: 3 },
    { id: "2-eclairage-la-lumiere-qui-conduit-et-calme", text: "2. Éclairage – la lumière qui conduit et calme", level: 2 },
    { id: "bonnes-pratiques-en-matiere-d-rsquo-eclairage", text: "Bonnes pratiques en matière d&rsquo;éclairage:", level: 3 },
    { id: "3-materiaux-securite-durabilite-et-confort-d-rsquo-utilisation", text: "3. Matériaux – sécurité, durabilité et confort d&rsquo;utilisation", level: 2 },
    { id: "principaux-aspects", text: "Principaux aspects:", level: 3 },
    { id: "4-coherence-experience-pas-decoration", text: "4. Cohérence – expérience, pas décoration", level: 2 },
    { id: "resume", text: "Résumé", level: 2 },
    { id: "ressources-indoor-play-concept-associees", text: "Ressources Indoor Play Concept associées", level: 2 },
  ],
  body: (
    <>
      <p>Guide pratique pour les investisseurs et les exploitants familiaux de centres de divertissement.</p>
      <h2 id="tl-dr">TL;DR</h2>
      <ul>
        <li>Les couleurs de la salle de jeux devraient commander les zones et construire l&rsquo;humeur plutôt que de concurrencer les attractions elles-mêmes.</li>
        <li>Les couleurs fortes sont mieux utilisées comme accents, et un fond plus paisible est utilisé dans la gastronomie et les zones de repos.</li>
        <li>La lumière dispersée réduit la fatigue, tandis que les accents aident à garder votre vue et à mettre en valeur des endroits importants.</li>
        <li>Les matériaux doivent combiner sécurité, durabilité, hygiène, acoustique et résistance à l&rsquo;utilisation intensive.</li>
      </ul>
      <h2 id="les-principales-decisions-en-bref">Les principales décisions en bref</h2>
      <figure className={styles.table}>
        <table>
          <tbody>
            <tr>
              <th><strong>Zone</strong></th>
              <th><strong>Nature recommandée</strong></th>
              <th><strong>Éviter quoi</strong></th>
            </tr>
            <tr>
              <td>En cours</td>
              <td>Des accents contrastés et une bonne visibilité des obstacles</td>
              <td>Excédent de signalisation lumineuse</td>
            </tr>
            <tr>
              <td>Petit</td>
              <td>Des graphiques souples et lisibles et un fond tranquille</td>
              <td>Conceptions à haute contraste du Chaos</td>
            </tr>
            <tr>
              <td>Repos</td>
              <td>Palettes naturelles et lumière du jour</td>
              <td>Rouge intensif sur de grandes surfaces</td>
            </tr>
            <tr>
              <td>Communication</td>
              <td>Couleur en tant que zone ou code de direction</td>
              <td>Marquages de condensation de fond</td>
            </tr>
          </tbody>
        </table>
      </figure>
      <h2 id="plan-d-rsquo-action">Plan d&rsquo;action</h2>
      <ol>
        <li>Spécifiez la fonction, le niveau d&rsquo;énergie et les utilisateurs de chaque zone.</li>
        <li>Sélectionnez une base neutre et un nombre limité de couleurs d&rsquo;accent.</li>
        <li>Vérifiez la palette dans la lumière du jour cible et la lumière artificielle.</li>
        <li>Sélectionnez les surfaces pour le nettoyage, l&rsquo;acoustique et le vieillissement du matériau.</li>
        <li>Prenez un échantillon sur un passage plus grand avant d&rsquo;approuver tout.</li>
      </ol>
      <p>La conception de la cour de récréation interne est basée principalement sur l’emplacement des attractions et des zones de circulation. Il travaille aussi avec les émotions – en utilisant consciemment la couleur, la lumière et les textures qui affectent le bien-être, la sécurité et la façon de jouer de l&rsquo;enfant.</p>
      <p>La FEC bien conçue permet aux enfants d&rsquo;être libres, mais ne surcharge pas le stimulus. C&rsquo;est un espace où l&rsquo;énergie et le calme sont en équilibre grâce à une palette de couleurs réfléchies, d&rsquo;éclairage et de matériaux adaptés.</p>
      <h2 id="1-couleurs-emotions-orientation-et-securite">1. Couleurs – émotions, orientation et sécurité</h2>
      <p>La couleur est l&rsquo;un des stimuli les plus forts de l&rsquo;espace pour enfants. Mais le point n&rsquo;est pas qu&rsquo;il soit « autant que possible et aussi clairement que possible », mais que les couleurs soutiennent le rythme et la structure de l&rsquo;espace.</p>
      <h3 id="regles-de-selection-des-couleurs">Règles de sélection des couleurs:</h3>
      <ul>
        <li>Les couleurs de base (jaune, rouge, bleue) agissent de manière stimulante – il vaut la peine de les utiliser point à point, dans les zones actives.</li>
        <li>Les couleurs pastel et naturelle (vert, beige, bleu, gris) favorisent le repos et le sentiment de sécurité.</li>
        <li>Principe de contraste fonctionnel – d&rsquo;autres couleurs pour les planchers, les murs et les éléments mobiles aident dans l&rsquo;orientation.</li>
        <li>Évitez le chaos – trop de couleurs avec une forte saturation peut conduire à la stimulation des enfants et la désorientation des parents.</li>
      </ul>
      <p>Les couleurs bien conçues ne concurrencent pas les jouets – il fournit un fond neutre pour eux.</p>
      <h2 id="2-eclairage-la-lumiere-qui-conduit-et-calme">2. Éclairage – la lumière qui conduit et calme</h2>
      <p>L&rsquo;intérieur de la FEC devrait combiner la luminosité et la fonctionnalité de la lumière avec son impact émotionnel. La lumière trop vive ou clignotante est fatigante, trop sombre – elle provoque l&rsquo;anxiété. Un très bel ajout dans les salles de jeux modernes est l&rsquo;éclairage LED.</p>
      <h3 id="bonnes-pratiques-en-matiere-d-rsquo-eclairage">Bonnes pratiques en matière d&rsquo;éclairage:</h3>
      <ul>
        <li>La lumière naturelle – si possible, il est utile de les utiliser dans les zones de détente et de restauration.</li>
        <li>Lumière intermédiaire et dispersée – donne un sentiment de douceur et de sécurité.</li>
        <li>Intensité lumineuse de la zone – plus lumineux dans les zones de circulation, plus délicat dans les zones de repos.</li>
        <li>Accents lumineux – l&rsquo;éclairage délicat de la structure ou des murs aide à l&rsquo;orientation et donne des espaces de profondeur.</li>
      </ul>
      <p>Le meilleur éclairage est celui que vous ne remarquez pas – mais qui rend les enfants se sentent en sécurité et les parents à l&rsquo;aise.</p>
      <h2 id="3-materiaux-securite-durabilite-et-confort-d-rsquo-utilisation">3. Matériaux – sécurité, durabilité et confort d&rsquo;utilisation</h2>
      <p>Les matériaux sont le fondement de la qualité et de la sécurité de la FEC. Leur sélection affecte non seulement l&rsquo;esthétique, mais aussi l&rsquo;acoustique, l&rsquo;hygiène et la durabilité de l&rsquo;objet.</p>
      <h3 id="principaux-aspects">Principaux aspects:</h3>
      <ul>
        <li>Sécurité – tous les éléments doivent satisfaire aux normes PN-EN 1176 et 1177.</li>
        <li>Souplesse et dépréciation – les mousses, tissus et panneaux doivent être protégés contre les blessures.</li>
        <li>Nettoyage facile – les surfaces résistantes à l&rsquo;humidité, à la sueur et à la désinfection sont la base pour maintenir l&rsquo;hygiène.</li>
        <li>Acoustique – matériaux doux et panneaux absorbants du son réduisent le bruit, ce qui prolonge le temps de séjour des familles dans l&rsquo;objet.</li>
        <li>Durabilité des couleurs – les tissus et les mousses doivent être résistants aux rayons UV et à la décoloration, en particulier dans les zones solaires.</li>
      </ul>
      <p>Les matériaux bien choisis font que la FEC est fraîche même après plusieurs saisons.</p>
      <h2 id="4-coherence-experience-pas-decoration">4. Cohérence – expérience, pas décoration</h2>
      <p>La FEC moderne n&rsquo;est pas une collection d&rsquo;éléments colorés, mais un monde cohérent dans lequel chaque détail a un sens. Il est intéressant de savoir qu&rsquo;un espace bien conçu de plaisir est celui dans lequel:</p>
      <ul>
        <li>les pistes de couleurs,</li>
        <li>calmes légers,</li>
        <li>les matériaux créent la confiance.</li>
      </ul>
      <p>Tous ces éléments forment ensemble le caractère de la marque – son ton, son émotion et son esthétique. Cela aide le client à se souvenir non seulement de l&rsquo;endroit, mais aussi du sentiment qui l&rsquo;accompagnait pendant la visite.</p>
      <h2 id="resume">Résumé</h2>
      <p>Le choix des couleurs, de la lumière et des matériaux n&rsquo;est pas une question de goût, mais de stratégie. L&rsquo;intérieur de la FEC devrait stimuler l&rsquo;imagination de l&rsquo;enfant, mais en même temps donner aux parents un sentiment de paix et de sécurité. Chez Indoor Play Concept, nous concevons des espaces non seulement visuellement attrayants, mais aussi ergonomiques, durables et conformes aux normes de sécurité.</p>
      <p>Parce que le plaisir est l&rsquo;émotion – et les émotions naissent de l&rsquo;harmonie entre l&rsquo;esthétique, la lumière et le matériel.</p>
      <h2 id="ressources-indoor-play-concept-associees">Ressources Indoor Play Concept associées</h2>
      <ul>
        <li><AppLink href="/fr/3d-ontwerpen-voor-speelkamers/">Projets de salle de jeux 3D</AppLink></li>
        <li><AppLink href="/fr/salle-de-jeux-interieure-thematique-chateau/">Château de la salle de jeux thématique</AppLink></li>
        <li><AppLink href="/fr/salle-de-jeux-interieure-requin-aquatique/">Salles de jeux internes</AppLink></li>
        <li><AppLink href="/fr/consultation-2/">Consultation sur les projets</AppLink></li>
      </ul>
      <p><strong>Avez-vous un projet ou un objet de travail? </strong><AppLink href="/fr/consultation-2/">Consultez le Indoor Play Concept.</AppLink></p>
    </>
  ),
};
