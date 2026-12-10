/* ---------------------------------------------------------------------------
   KASALYA — Maquettes — garde d'accès aux maquettes.

   Injecté à l'assemblage en tête de chaque écran navigable. Les composants
   partagés (ceux appelés par <dc-import>) en sont exclus : ils sont chargés
   *à l'intérieur* des pages, une redirection y casserait leur rendu.

   Rôle, dans cet ordre :
     1. renvoyer vers la page de code quiconque n'y est pas passé ;
     2. renvoyer un écran ouvert SEUL vers le viewer, pour que la barre de
        revue — bascule de surface, liste des écrans, format d'affichage —
        soit toujours là. Un lien direct déjà diffusé continue donc de
        fonctionner, et gagne la barre au passage.

   Ce fichier est rendu UNE FOIS PAR DOSSIER de surface : ../ porte le
   chemin de remontée vers la racine. Un garde copié tel quel dans un
   sous-dossier chercherait `index.html` à côté de lui et répondrait 404 — sans
   le moindre message.

   ⚠️ Ceci est un garde-fou de navigation, pas une mesure de sécurité : il est
   contournable (désactivation de JavaScript, appel direct des fichiers). La
   protection réelle est assurée par l'authentification du serveur web —
   voir README.md, section « Protéger réellement l'accès ».
   --------------------------------------------------------------------------- */
(function () {
  var SESSION_KEY = 'kasalya-maquettes-review-unlocked';
  var PREFIX      = '../';        /* '' à la racine, '../' en sous-dossier */
  var SURFACE_DIR = 'landing';   /* '' si le bundle est à plat */

  /* Chargé dans le viewer : il n'y a rien à garder, la page hôte l'a déjà fait.
     Rediriger ici viderait le cadre de son contenu. */
  if (window.top !== window.self) return;

  /* Échappatoire documentée pour l'équipe d'intégration : `?raw=1` ouvre
     l'écran nu, sans barre de revue. Les développeurs en ont besoin ; le
     client n'a aucune raison de la trouver. */
  if (/[?&]raw=1\b/.test(location.search)) return;

  try {
    if (sessionStorage.getItem(SESSION_KEY) !== '1') {
      location.replace(PREFIX + 'index.html');
      return;
    }
  } catch (e) {
    /* sessionStorage indisponible (navigation privée stricte) : on laisse
       passer plutôt que de bloquer définitivement l'accès. */
    return;
  }

  var file = location.pathname.split('/').pop();
  try { file = decodeURIComponent(file); } catch (e) {}
  if (!file) return;

  /* replace() plutôt que href : évite de piéger le bouton « retour ». */
  location.replace(PREFIX + 'viewer.html?screen='
                   + encodeURIComponent((SURFACE_DIR ? SURFACE_DIR + '/' : '') + file));
})();
