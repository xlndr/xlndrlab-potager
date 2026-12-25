/* Chapitre 1 : Le potager. */
'use strict';
/* ordre : c = Compteur, q = Critique, t = Terreux, r = Crieur. rythme : plus petit = plus serré.
 * nouveau : la plante ou le Naze présenté avant le niveau. mot : la consigne d'un niveau particulier.
 * ciel : secondes entre deux gouttes tombées du ciel (7 d'habitude, 0 = aucune). pierres : cases [colonne,ligne] où rien ne pousse.
 * depart : plantes déjà là [plante,colonne,ligne]. Colonnes 0 à 4 seulement (un téléphone n'en montre que 5). Lignes 0 à 4 partout ; une case en ligne 5 n'existe que sur un potager à 6 lignes (téléphone debout). */
CHAPITRES.push({nom:'Le potager',niveaux:[
 {nom:'La friche',plantes:['pissenlit','bouton'],ordre:'cccccccc',rosee:150,rythme:1.25,nouveau:'compteur'},
 {nom:'Le carré de salades',plantes:['pissenlit','bouton'],ordre:'ccqccqcqcq',rosee:150,rythme:1.15,nouveau:'critique'},
 {nom:'Le vieux mur',plantes:['pissenlit','bouton','chataigne'],ordre:'cqccqqccqcqq',rosee:150,rythme:1,nouveau:'chataigne'},
 {nom:'Le composteur',plantes:['pissenlit','bouton','chataigne'],ordre:'cctcqctcqtct',rosee:175,rythme:1.1,nouveau:'terreux'},
 {nom:'La serre',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctqccttqcqtq',rosee:150,rythme:.85,nouveau:'ortie'},
 {nom:'Le plateau télé',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqrctcqrcqtrcqc',rosee:150,rythme:.8,nouveau:'crieur'},
 {nom:'Sous la pluie',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqctqcrtqcqtrcqtcrq',rosee:150,rythme:.68},
 {nom:'La grande parade ratée',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctqcrtqqctrcqtrqctrqtcrq',rosee:150,rythme:.58},
 {nom:'La sécheresse',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqcctqccqtcrqctcqtq',rosee:175,rythme:0.62,ciel:0,mot:"Pas une goutte ne tombe du ciel. Compte sur les boutons d'or !"},
 {nom:'Le chemin de cailloux',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqtcqcrtqccqtqcrtcq',rosee:175,rythme:0.55,pierres:[[2,0],[1,1],[3,2],[1,3],[2,4]],mot:"Rien ne pousse sur les cailloux. Fais avec la place qui reste."},
 {nom:'Le grand comptage',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cccqccccqccccccqcccccccqcccc',rosee:175,rythme:0.36,mot:"Le Compteur est venu avec toute sa calculatrice."},
 {nom:"La corvée d'arrosage",plantes:['pissenlit','chataigne','ortie'],ordre:'cqtcqcrtqctqcrqtcqtc',rosee:450,rythme:0.55,ciel:3.5,mot:"Les boutons d'or se reposent. Ramasse bien toutes les gouttes !"},
 {nom:'Les pots cassés',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ttctqttctrttqttcttrt',rosee:200,rythme:0.56,mot:"Ils ont tous leur pot. Casse les pots, le reste suivra."},
 {nom:'Le jardin partagé',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctqcrqtcqrtcqctrqtcq',rosee:75,rythme:0.48,depart:[['bouton',0,0],['pissenlit',1,1],['chataigne',3,2],['pissenlit',1,3],['bouton',0,4]],mot:"Les voisines ont déjà planté. À toi de continuer."},
 {nom:'En direct du potager',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'crqcrqtcrqcrtqrcqrtcrq',rosee:175,rythme:0.5,mot:"Trop de pupitres. Casse-les vite, ils font courir les autres."},
 {nom:'Le coin des orties',plantes:['bouton','chataigne','ortie'],ordre:'cqccqtcqcqtccqrcqtcq',rosee:225,rythme:0.58,mot:"Pas de pissenlit ici. Les orties tiennent la ligne."},
 {nom:"L'orage",plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctqcrqtcqcrtqcqtrcqctqrcqt',rosee:150,rythme:0.36,ciel:3,mot:"Il pleut de la rosée, et il pleut des Nazes."},
 {nom:'Le mur de pierres',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'tcqrtcqtrcqttcrqtcqrttcqrt',rosee:200,rythme:0.58,pierres:[[0,0],[2,1],[0,2],[2,3],[0,4],[4,2]],mot:"Moins de place au fond, donc chaque case compte."},
 {nom:'La veille de la fête',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctrcqtqcrtqctqrctqcrtqcqtrcqtrcq',rosee:175,rythme:0.39},
 {nom:'La fête du potager',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqtcqrtcqctrqctqrtcqcrtqtcqrtcqtrcqrtqc',rosee:175,rythme:0.36,mot:"Le dernier effort avant la fête. Tout le potager compte sur toi !"}]});
