/* xlndr lab · socle · progression d'un jeu gardée avec le compte v1.0.0 (identique dans chaque app).
 * Le téléphone reste la référence : hors ligne ou sans compte, rien ne change. Connecté·e, on envoie une liste de petits nombres
 * (une case par niveau) et on reçoit le meilleur des deux appareils, case par case : rien ne recule jamais.
 * Usage : XlndrProgression.suivre(lire, garder)   lire() rend la liste du téléphone ; garder(liste) enregistre la liste fusionnée
 *         XlndrProgression.envoyer()              après une victoire (sans attendre, sans erreur si pas de réseau : ça repartira) */
(function () {
  'use strict';
  var S = document.currentScript, APP = (S && S.dataset.app) || '';
  var lire = null, garder = null, enCours = false, encore = false, vu = '';
  function qui() { var C = window.XlndrCompte, e = C && C.etat && C.etat(); return (e && e.connecte && e.email) || ''; }
  function envoyer() {
    var moi = qui();
    if (!lire || !moi || navigator.onLine === false) return Promise.resolve(false);
    if (enCours) { encore = true; return Promise.resolve(false); }
    var points = lire(), cle = moi + JSON.stringify(points);
    if (cle === vu) return Promise.resolve(true); // déjà d'accord avec le serveur
    enCours = true;
    return window.XlndrCompte.appelAuth('POST', '/api/progression/' + APP, { points: points }).then(function (r) {
      if (r.status !== 200 || !r.json || !Array.isArray(r.json.points) || qui() !== moi) return false; // déconnexion ou autre compte entre-temps : on n'écrit rien
      var ici = lire(), l = [], n = Math.max(ici.length, r.json.points.length);
      for (var i = 0; i < n; i++) l.push(Math.max(ici[i] || 0, r.json.points[i] || 0));
      vu = moi + JSON.stringify(points);
      if (JSON.stringify(l) !== JSON.stringify(ici)) garder(l);
      if (JSON.stringify(lire()) === JSON.stringify(r.json.points)) vu = moi + JSON.stringify(lire());
      return true;
    }, function () { return false; }).then(function (ok) {
      enCours = false;
      if (encore) { encore = false; return envoyer(); }
      return ok;
    });
  }
  window.addEventListener('xs-droits', envoyer); // ouverture de l'app, connexion, changement de compte
  window.addEventListener('online', envoyer);
  window.XlndrProgression = { suivre: function (l, g) { lire = l; garder = g; return envoyer(); }, envoyer: envoyer };
})();
