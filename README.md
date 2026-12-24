# Fleurs de Résistance (potager.xlndrlab.online)
Petit jeu de défense en pixel art : des plantes solidaires repoussent les Nazes. PWA statique, sans compte. Des totaux anonymes partent quand on quitte le jeu, avec un refus possible (« Mesure anonyme »). Tous les personnages et toutes les répliques sont inventés.

- `niveaux.js` : plantes, Nazes, répliques, noms du concours. `chapitres/<n>.js` : les niveaux, 20 par chapitre, avec leurs réglages expliqués en tête de `1.js`.
- Ajouter un chapitre : créer `chapitres/<n>.js`, l'ajouter dans `index.html` (avant `jeu.js`) et dans la liste de `sw.js`. Ne jamais changer l'ordre des niveaux déjà sortis : la progression est gardée par numéro.
- `jeu.js` : moteur. `style.css`, `couleurs.css` : apparence. `img/` : planches de 32x32.
- `kit/`, `legal.html` : posés par l'outil du socle xlndr lab, ne pas modifier à la main.
- À chaque changement : monter la version dans `sw.js` et dans la fiche du socle, reposer le socle, puis `node kit/outils/heritage.js` et `node tests/test.js`.
- Règles de contenu : aucun insigne réel, aucune personne ni aucun parti réel, aucun vrai slogan.

## Compte et progression
Les 3 premiers niveaux se jouent sans compte (`SANS_COMPTE` dans `jeu.js`, et `sans_compte` dans la fiche du socle : garder les deux d'accord). La suite demande un compte xlndr lab gratuit ; un niveau déjà gagné et un téléphone déjà connecté une fois restent ouverts. La progression part avec le compte par la pièce `progression` du socle.
`reprise.js` reçoit la partie de l'ancienne adresse (xlndr.github.io). Essai de bout en bout, avec le vrai serveur : `test/progression-app.cjs` du dépôt xlndrlab-compte.

## Boutique
Pièces `themes`, `droits` et `boutique` du socle (boutons `data-xs="boutique"` et `"themes"`). Le catalogue est `droits.json` de la fiche du socle ; aucune offre ouverte, aucun paiement : « Bientôt ». Le chapitre 2 est gratuit (pas dans le catalogue). Le jeu lit la liste des offres sur le serveur du compte (GET sans donnée perso) ; le test la simule.
