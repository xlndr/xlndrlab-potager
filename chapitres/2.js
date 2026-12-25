/* Chapitre 2 : Le quartier. Les réglages d'un niveau sont expliqués dans 1.js. */
'use strict';
CHAPITRES.push({nom:'Le quartier',niveaux:[
 {nom:'Le trottoir',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqcqctcqcrqtcqctcq',rosee:175,rythme:0.5,pierres:[[0,1],[2,1],[1,3],[3,3]],mot:"Entre les pavés, il reste toujours un peu de terre."},
 {nom:"La cour de l'école",plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqcctqccrqcctqcqccrtcq',rosee:125,rythme:0.44,depart:[['bouton',0,1],['bouton',0,3]],mot:"Les enfants ont planté deux boutons d'or. Prends-en soin."},
 {nom:'Le marché du samedi',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'tqcrtqctrqtcqrtcqtrcqt',rosee:200,rythme:0.42,ciel:4.5,mot:"Tout le quartier fait ses courses. Les Nazes aussi, sans dire bonjour."},
 {nom:'La boulangerie',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccccqccccqcccccqccccccqc',rosee:175,rythme:0.34,mot:"Ils arrivent tous en même temps, comme pour le pain chaud."},
 {nom:"L'abribus",plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctcqtqcrqctqcqtcrq',rosee:200,rythme:0.52,ciel:0,mot:"Sous l'abri, pas une goutte ne tombe du ciel. Plante des boutons d'or."},
 {nom:'Le terrain vague',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqtcqcrtqcqtcrqctqcrtq',rosee:200,rythme:0.52,pierres:[[2,0],[4,0],[0,1],[3,2],[0,3],[2,4],[4,4]],mot:"Des gravats partout, et un peu de terre entre deux. Choisis bien tes cases."},
 {nom:'Le balcon des voisines',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqcctqcqrctqcqtcrqctqc',rosee:75,rythme:0.46,depart:[['bouton',0,1],['bouton',0,2],['bouton',0,3],['chataigne',3,0],['chataigne',3,4]],mot:"Trois jardinières t'attendent déjà. À toi de les défendre."},
 {nom:'La laverie',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'tctqttcttrqttcttqttrtt',rosee:225,rythme:0.52,mot:"Ils ont apporté leurs pots. Un bon essorage, et ça repart."},
 {nom:'Le square',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctqcrqtcqcrtqcqtrcqctq',rosee:150,rythme:0.38,ciel:3,mot:"La fontaine déborde de rosée. Ramasse tout ce que tu peux !"},
 {nom:'Le kiosque à journaux',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'rcqrqcrtcrqrcqrtcrqrcq',rosee:200,rythme:0.5,mot:"Les Crieurs ont trouvé le kiosque. Vise les pupitres d'abord."},
 {nom:"L'escalier",plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctcqrtcqtcqrctqcrtqc',rosee:200,rythme:0.48,pierres:[[0,0],[1,1],[2,2],[3,3],[4,4],[3,5]],mot:"Une marche par ligne. Aucune ligne ne se défend pareil."},
 {nom:'La cantine',plantes:['pissenlit','chataigne','ortie'],ordre:'cqtcqcrtqcqtcrqctqcrtq',rosee:475,rythme:0.52,ciel:3.2,mot:"Les boutons d'or aident en cuisine. Compte sur les gouttes du ciel."},
 {nom:"L'impasse",plantes:['pissenlit','bouton','chataigne'],ordre:'cqctqccqtcqctqccqtcqct',rosee:175,rythme:0.44,mot:"Les orties gardent l'autre rue. Ici, la châtaigne tient bon."},
 {nom:'Le talus de la gare',plantes:['bouton','chataigne','ortie'],ordre:'cqccqtcqccrqtcqcqtcrq',rosee:250,rythme:0.54,mot:"Aucun pissenlit sur le talus. Les orties se battent, et elles adorent ça."},
 {nom:'La bibliothèque',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'qqcqqqtqqrqqqcqqtqqqrqqq',rosee:200,rythme:0.42,mot:"Les Critiques sont là. Ils n'ont lu aucun livre."},
 {nom:'Le chantier',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'tcqtrtcqttcrtqtctrtqtct',rosee:225,rythme:0.54,pierres:[[1,0],[3,1],[1,2],[3,3],[1,4]],mot:"Des cailloux, des pots, du bruit. Garde ton calme."},
 {nom:'La panne de courant',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqtcrqctqcrtqctrqcqtrcqt',rosee:125,rythme:0.46,ciel:0,depart:[['bouton',0,0],['bouton',0,4]],mot:"Plus rien ne coule. Deux boutons d'or éclairent encore la rue."},
 {nom:'Le vide-grenier',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'tcrqtcqrctqtrcqtcrqtcqrtcqt',rosee:175,rythme:0.38,depart:[['ortie',2,2]],mot:"Une ortie oubliée au milieu des cartons. Elle a de la réserve."},
 {nom:'La veille des lampions',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'cqctrcqtqcrtqctrqcqtrcqtcrqtcqrtcqct',rosee:175,rythme:0.37,mot:"On accroche les lampions. Les Nazes voudraient tout éteindre."},
 {nom:'La fête du quartier',plantes:['pissenlit','bouton','chataigne','ortie'],ordre:'ccqtcqrctqcrtqcqtrcqtcrqtcqrtcqtrcqrtqcrtq',rosee:200,rythme:0.35,ciel:5,mot:"Toute la rue est sortie danser. Tiens bon jusqu'à la dernière chanson !"}]});
