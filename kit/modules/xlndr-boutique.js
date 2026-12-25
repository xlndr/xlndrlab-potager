/* xlndr lab · boutique v1.0.0 (identique dans chaque app). Une seule vitrine pour tous les articles d'une app : thèmes, chapitres, packs, objets, pixous.
 * Un bouton data-xs="boutique" l'ouvre. Rien n'est recopié par app : la liste vient de kit/droits.js (catalogue), de l'index des thèmes et des offres ouvertes sur le compte.
 * Avant le SIREN : aucun paiement. Une offre en pixous ouverte par le pilote se débloque pour de vrai (XlndrPixous.debloquer) ; sans offre, l'article est « Bientôt ».
 * Un article « Bientôt » touché envoie l'évènement « xs-boutique-clic » { objet } ; il est compté (XlndrLabo, niveau 1) seulement si l'app a déclaré la clé « clic_boutique » (avec la liste de ses articles en « valeurs », theme:pastel s'écrit theme-pastel) dans collecte.json.
 * Rangement par préfixe de l'objet : theme: (index du kit) · chapitre: · pack: · le reste = « Objets ». Rien ne s'affiche tant qu'un rayon est vide.
 * Sans compte : on regarde, on essaie un thème ; posséder demande le compte. Hors ligne : on voit ce qu'on possède, l'achat dit de se reconnecter. */
(function () {
  'use strict';
  var P = function () { return window.XlndrPixous; }, K = function () { return window.XK; };
  var RAYONS = [['theme', 'Thèmes'], ['chapitre', 'Chapitres'], ['pack', 'Packs'], ['objet', 'Objets']];
  function el(t, s, txt) { var e = document.createElement(t); if (s) e.style.cssText = s; if (txt != null) e.textContent = txt; return e; }
  function catalogue() { var c = window.XLNDR_DROITS; return c && Array.isArray(c.avantages) ? c.avantages : []; }
  function rayon(objet) { var m = /^([a-z]+):/.exec(objet); return m && (m[1] === 'theme' || m[1] === 'chapitre' || m[1] === 'pack') ? m[1] : 'objet'; }
  function etat(objet) {
    if (P() && P().possede(objet)) return { cle: 'moi', txt: 'À moi ✓' };
    var o = P() && P().offre(objet);
    if (o) return { cle: 'offre', txt: o.prix + ' jetons', offre: o };
    return { cle: 'bientot', txt: 'Bientôt' };
  }
  function compter(objet) {
    try { window.dispatchEvent(new CustomEvent('xs-boutique-clic', { detail: { objet: objet } })); } catch (e) {}
    if (window.XlndrLabo && window.XlndrLabo.compter) try { window.XlndrLabo.compter('clic_boutique.' + String(objet).replace(/[^a-z0-9_-]/g, '-')); } catch (e) {} // une clé par article (theme:pastel devient theme-pastel) ; jamais envoyée si l'app ne l'a pas déclarée
  }
  function carte(a, rafraichir) {
    var e = etat(a.objet), c = el('div', 'display:flex;gap:10px;align-items:center;border:3px solid var(--xk-encre,#0f0d1a);padding:8px;margin:8px 0'), t = el('div', 'flex:1;min-width:0');
    t.appendChild(el('b', 'display:block', a.nom)); if (a.petit) t.appendChild(el('small', 'display:block;opacity:.75', a.petit));
    var b = el('button', 'min-height:44px;min-width:96px;font:inherit;font-weight:700;cursor:pointer;border:3px solid var(--xk-encre,#0f0d1a);background:' + (e.cle === 'moi' ? 'var(--xk-succes,#9be29f)' : e.cle === 'offre' ? 'var(--xk-accent-2,#ffd23f)' : 'transparent') + ';color:inherit', e.txt);
    b.type = 'button'; b.disabled = e.cle === 'moi';
    b.addEventListener('click', function () {
      if (e.cle === 'offre') { if (navigator.onLine === false) { b.textContent = 'Reconnecte-toi'; return; } P().debloquer(a.objet).then(function () { rafraichir(); }); }
      else if (e.cle === 'bientot') { compter(a.objet); b.textContent = 'Noté 👍'; b.disabled = true; }
    });
    if (a.essai && e.cle !== 'moi') { var x = el('button', 'min-height:44px;font:inherit;cursor:pointer;border:2px dashed var(--xk-encre,#0f0d1a);background:transparent;color:inherit', 'Essayer'); x.type = 'button'; x.addEventListener('click', function () { a.essai(); }); c.append(t, x, b); }
    else c.append(t, b);
    return c;
  }
  function articles(themes) {
    var l = [];
    themes.forEach(function (t) { if (t.id === (K() && K().conf && K().conf.defaut)) return; if (t.acces === 'payant' || (P() && P().offre('theme:' + t.id))) l.push({ objet: 'theme:' + t.id, nom: t.nom, petit: t.saison ? 'Thème de saison' : 'Habillage', essai: K() && K().essayer ? function () { K().essayer(t.id); } : null }); });
    catalogue().forEach(function (a) { if (rayon(a.objet) !== 'theme') l.push({ objet: a.objet, nom: a.nom, petit: a.premium ? 'Compris dans le premium' : '' }); });
    return l;
  }
  function ouvrir() {
    var dlg = document.createElement('dialog');
    dlg.style.cssText = 'background:var(--xk-papier,#f5ecd7);color:var(--xk-encre,#1e1b2e);border:4px solid var(--xk-encre,#0f0d1a);box-shadow:6px 6px 0 var(--xk-encre,#0f0d1a);max-width:420px;width:calc(100% - 24px);padding:14px;max-height:86vh;overflow:auto';
    var corps = el('div');
    function fermer() { dlg.remove(); }
    function dessiner(themes) {
      corps.textContent = '';
      var tete = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:8px'); tete.appendChild(el('b', 'font-size:18px', '🛍 Boutique'));
      var x = el('button', 'min-width:44px;min-height:44px;font:inherit;cursor:pointer', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Fermer'); x.addEventListener('click', fermer); tete.appendChild(x); corps.appendChild(tete);
      var s = P() ? P().solde() : 0, co = window.XlndrCompte && window.XlndrCompte.etat && window.XlndrCompte.etat();
      corps.appendChild(el('p', 'margin:6px 0;opacity:.85', co && co.connecte !== false && P() && P().etat().connecte ? 'Mes jetons : ' + s : 'Pour posséder un article, crée ton compte xlndr lab (gratuit). Tu peux regarder et essayer sans.'));
      var tout = articles(themes), vide = true;
      RAYONS.forEach(function (r) {
        var l = tout.filter(function (a) { return rayon(a.objet) === r[0]; }); if (!l.length) return; vide = false;
        corps.appendChild(el('div', 'font-weight:700;font-size:.8em;letter-spacing:.06em;text-transform:uppercase;margin:14px 0 2px;opacity:.8', r[1]));
        l.forEach(function (a) { corps.appendChild(carte(a, function () { dessiner(themes); })); });
      });
      if (vide) corps.appendChild(el('p', null, 'Rien à vendre ici pour l\'instant.'));
      corps.appendChild(el('small', 'display:block;margin-top:12px;opacity:.75', 'Avant l\'ouverture de la boutique, rien ne se paie : les prix en jetons sont offerts par le lab. Jamais de tirage au sort.'));
    }
    dlg.appendChild(corps); dlg.addEventListener('cancel', function (e) { e.preventDefault(); fermer(); });
    document.body.appendChild(dlg); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var go = function (t) { dessiner(t || []); };
    if (P() && P().surChangement) P().surChangement(function () { if (dlg.isConnected) go(window.__xsThemes); });
    (K() && K().themes ? K().themes() : Promise.resolve([])).then(function (t) { window.__xsThemes = t; go(t); }, function () { go([]); });
  }
  window.XlndrBoutique = { ouvrir: ouvrir, rayon: rayon, articles: function () { return articles([]); } };
})();
