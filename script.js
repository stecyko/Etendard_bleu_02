function ouvrir(page) {
  const contenu = document.getElementById("contenu");
  let html = "";

  if (page === "organigrammes") {
    html = `
      <h2>Organigrammes</h2>
      <p>Voici la structure de notre parti :</p>
      <ul>
        <li>Présidente : Leyna</li>
        <li>Vice-présidente : Ella</li>
        <li>Responsables régionaux : Stécy, Camille</li>
        <li>Membres actifs : Océane & Nina</li>
      </ul>
      <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
        ⬆ Retour à l’accueil
      </button>
    `;
  }

  if (page === "programmes") {
    html = `
      <h2>Programme</h2>
      
      <p><b>Nos actions et objectifs principaux :</b></p> 
      <ul>
      
        <li><b><u><span style="color: pink;">Immigration </span> </u>:</b></li>
     
<b>Mesure 1 :</b> renforcement des contrôles aux frontières pour mieux surveiller les entrées sur le territoire et limiter l'immigration illégale.
<br>
<br> <b>Mesure 2 :</b> Réduction du nombre d'immigrés autorisés : Un nombre maximum d'entrée est fixé afin de cntrôler l'immigration et de limiter l'accueil de nouvelles personnes 
<br>
<br> <b>Mesure 3 :</b> expulsions des personnes en situation pas stable : les personnes qui vivent dans le pays sans autorisation sont expulsées, avec moins de possibilités d'autre solutions.
<br>
<br> <b>Mesure 4 :</b> Priorité pour les aides et l'emploi aux citoyens Français, Les citoyens du pays sont prioritaires pour l'accès à l'emploi, au logement social et aux aides publiques
<br>
<br> <b>Mesure 5 :</b> Conditions de séjour plus strictes :  Pour obtenir ou renouveler un titre de séjour, les imigrés doivent remplir des conditions, comme parler la langue ou avoir un emploi stable.
<br>
<br> 
           
        <li><b><u><span style="color: pink;">Médias, informations et numériques </span></u> :</b></li>
        
<b>Mesure 1 :</b> Créer une haute autorité pour lutter contre la desinformation et garantir une information cohérente.
<br>
<br><b>Mesure 2 :</b> Analyser l'idéologie et le programme pour cerner l'identité et le projet du parti (lire les sources, dentifier le coeur idéologique et le positionner).
<br>
<br><b>Mesure 3 :</b>Renforcer les médias publics pour garantir une information accessible, cohérente et au service de l'intérêt national.
<br>
<br><b>Mesure 4 :</b> Créer une journée annuelle du patriotisme dans les établissements scolaires pour transmettre la mémoire, les valeurs et la fierté nationale.
<br>
<br><b>Mesure 5 :</b> Développer l'enseignement Défense et citoyenneté afin de renforcer la formation civique, l'esprit de responsabilité et l'attachement aux valeurs fondamentales.
<br>
        
   <br>     <li><b><u><span style="color: pink;">Armée, défense et sécurité nationale </span></u>: </b></li>
<b>Mesure 1 :</b> Augmentation du budjet (meilleure conditions, armes et lieu de travail).
<br>
<br> <b>Mesure 2 :</b> Devenir indépendant : créer nos armes a l'interieur du pays.
<br>
<br> <b>Mesure 3 :</b> Ameliorer les formations militaires (plus d'entrainement et d'opportunitées), leurs donner un meilleur salaire et de boonnes conditions de vie (dans les casernes, plus de jours de repos pour être plus efficace).
<br>
<br> <b>Mesure 4 :</b> Modernier les équipements (meilleures technologies)
<br>
<br> <b>Mesure 5 :</b> En parler dès le plus jeune âge aux enfants pour leur transmettre les valeurs (par exemple à l'ecole) et partiquer une certaine sensibilisation sur la population.
<br>
<br> 
        
        <li><b><u><span style="color: pink;">Rendre riche la population aisée </span></u>: </b></li>
        
<b>Mesure 1 :</b> Renforcer l'impôt sur la forturne et faire participer les ultra riches dans l'enrichissement de l'état "être riche n'est pas un totem immunitaire".
<br>
<br> <b>Mesure 2 : </b> favoriser fiscalement les grandes entreprises françaises en baissant leurs charges, qui sont présenter comme essentiels à la puissance économique du pays.
<br>
<br> <b>Mesure 3 :</b> Réserver les aides de l'état en priorité aux acteurs économiques considérer comme "meritants" et "patriotes".
<br>
<br> <b>Mesure 4 :</b>Réduire les dépenses sociales jugées excessives pour limiter la redistribution et protéger les interêts des contribuables les plus aisés.
<br>
<br> <b>Mesure 5 :</b> Faciliter la transmission des grandes fortunes familiales en diminuant les droits de succession.
<br>
      <br>  <li><b><u><span style="color: pink;">Culture et éducation</span> </u>:</b></li>
      
<b>Mesure 1 :</b> Réécriture des programmes d'histoire (suppression de certains chapitre, mise en avant d'une nation idéalisée).
<br>
<br> <b>Mesure 2 :</b> Uniformes scolaire obligatoire pour tout les établissements (pour l'égalité des élèves, la discipline, interdiction de l'expression culturelle et religieuse).
<br>
<br> <b>Mesure 3 : </b>Priorité à la culture "nationale" dans les manuels (littérature étrangère réduite).
<br>
<br> <b>Mesure 4 : </b> Réorganisation des musées nationaux (suppression ou minimisation certaines périodes historique dites "sensibles").
<br>
<br> <b>Mesure 5 : </b>Contrôle des bibliothèques publiques (retrait des livres jugés "dérangeants", mise en avant des livres parlant de la France de manière TRÈS positive).

      </ul>
      
      <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
        ⬆ Retour à l’accueil
      </button>
    `;
  }

  if (page === "financement") {
    html = `
      <h2>Financement</h2>
      <p><b><u>Sources de financement </u>:</b></p>
      <ul>
        <li>Mettre en place des entreprises placées sous contrôle direct de l'État dans des secteurs stratégiques (télécommunication, énergies, services) dont les bénéfices seraient mobilisés pour soutenir et financer le projet politique national.</li>
        <br>
     <br>   <li>Soutien d'un pays étrangé : une puissance exterieur aide une entitée pour servir ses propres interêts. Ce soutien peut prendre la forme d'agrent, d'armes, d'aides materiels et d'un appui politique.</li>
        <br> <li>Club de réflexion et de formations payantes : créer des institutions ou des associations qui proposent des formations, publications, séminaires ou conférences payantes. Dont les bénéfices sont réservés aux partis.</li>
<br>    <li>Vente de produits dérivés : Vente en ligne (rassemblements de vêtements, accessoires, livres, médias,objets symboliques. Ca peut servir d'outils de propagande, renforcement d'identité et de cohésion du groupe.</li>
      </ul>
      <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
        ⬆ Retour à l’accueil
      </button>
    `;
  }

  if (page === "contact") {
    html = `
      <h2>informations</h2>
      <p>En nous concernant :</p>
      <p>Insta : @etendard_bleu</p>
      <p>Participantes : Leyna, Nina, Océane, Ella, Camille & Stécy</p>
      <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
        ⬆ Retour à l’accueil
      </button>
    `;
  }

  // Afficher le contenu et scroller automatiquement
  contenu.innerHTML = html;
  contenu.scrollIntoView({ behavior: "smooth" });
}