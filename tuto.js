/* Fleurs de Résistance : le tutoriel, pour qui n'a jamais joué. Un geste à la fois ; rien ne presse, le jeu attend.
 * Une étape = un texte, une cible qui brille, et la condition pour passer à la suite. Il ne compte ni fleur, ni niveau, ni partie. */
'use strict';
const TUTO=(()=>{const CLE='fleurs-de-resistance-tuto',LIGNE=2;
 const naze=()=>S.nazes[0],fleur=k=>S.plantes.find(p=>p.k===k);
 const ETAPES=[
  {k:'compteur',nom:'Voici un Naze',txt:'Il veut traverser ton potager, de la droite vers ta maison, à gauche.',cible:'naze',debut(){S.nazes.push({k:'compteur',l:LIGNE,x:MAISON+COL*T-30,pv:NAZES.compteur.pv,b:0,mord:0,flash:0,mal:0,ph:0,attend:true})}},
  {k:'bouton',nom:"1. Le bouton d'or",txt:"Il donne de la rosée 💧, qui sert à planter. Touche sa carte, en bas.",carte:'bouton',fini:()=>S.sel==='bouton'},
  {k:'bouton',nom:'2. Plante-le',txt:'Touche la case qui brille.',cible:'case',c:0,fini:()=>fleur('bouton')},
  {k:'bouton',nom:'3. Une goutte !',txt:'Touche-la pour la ramasser. Une goutte vaut 25 💧.',cible:'goutte',debut(){fleur('bouton').att=Infinity;fleur('bouton').pose=1;S.gouttes.push({x:MAISON+20,y:LIGNE*T-10,yf:LIGNE*T+16,vie:Infinity})},fini:()=>!S.gouttes.length},
  {k:'pissenlit',nom:'4. Le pissenlit',txt:'Lui, il attaque. Il coûte 50 💧, et tu les as. Touche sa carte.',carte:'pissenlit',fini:()=>S.sel==='pissenlit'},
  {k:'pissenlit',nom:'5. Face au Naze',txt:'Une plante défend seulement sa ligne. Touche la case qui brille.',cible:'case',c:1,fini:()=>fleur('pissenlit')},
  {k:'pissenlit',nom:'Regarde',txt:'Le pissenlit tire tout seul. Tu n\'as rien à faire.',debut(){naze().attend=false},fini:()=>S.ko},
  {k:'velo',nom:'Le vélo de Mémé',txt:'Si un Naze arrive au bout, le vélo le chasse. Une seule fois par ligne !',cible:'velos'},
  {k:'pissenlit',nom:'À toi de jouer',txt:'3 Nazes arrivent. Plante un pissenlit sur la ligne de chacun.',libre:true,debut(){S.rosee+=150;S.prochain=4;S.ciel=6;fleur('bouton').att=4;hud()}}];
 const vu=()=>{try{return localStorage.getItem(CLE)==='1'}catch(e){return true}},noter=()=>{try{localStorage.setItem(CLE,'1')}catch(e){}};
 const E=()=>S&&S.guide,ranger=()=>{$('#suite').hidden=true;document.querySelectorAll('.carte.guide').forEach(b=>b.classList.remove('guide'))};
 function aller(i){ranger();const e=ETAPES[i];S.etape=i;S.guide=e.libre?null:e;if(e.debut)e.debut();dire(e.k,e.nom,e.txt);
  if(e.carte)document.querySelector('.carte[data-k='+e.carte+']').classList.add('guide');if(!e.fini&&!e.libre)$('#suite').hidden=false}
 function suite(){if(E()&&!S.guide.fini&&S.etat==='joue')aller(S.etape+1)}
 function cadre(){const e=S.guide,y=LIGNE*T;if(e.cible==='case')return [MAISON+e.c*T,y,T,T];if(e.cible==='naze')return [naze().x,y,T,T];if(e.cible==='velos')return [0,0,MAISON,L*T];
  if(e.cible==='goutte'&&S.gouttes[0])return [S.gouttes[0].x-5,S.gouttes[0].y-5,17,19]}
 return {
  niveau:{nom:'Tutoriel',plantes:['pissenlit','bouton'],ordre:'cccc',rosee:75,rythme:1.4,ciel:7},
  jouer:()=>neuf(-1),ranger,suite,
  // Une carte déjà choisie ne ferait pas avancer : on part sans rien de choisi.
  debut(){noter();S.sel=null;S.prochain=S.ciel=Infinity;S.i=1;S.plantees={pissenlit:1,bouton:1};hud();aller(0)},
  suivre(){if(E()&&S.guide.fini&&S.guide.fini())aller(S.etape+1)},
  // Pendant une étape, seul le geste demandé marche.
  carte:k=>!E()||S.guide.carte===k,
  permis(goutte,c,l){if(!E())return true;const e=S.guide;if(!e.fini)suite();return e.cible==='goutte'?!!goutte:e.cible==='case'&&!goutte&&c===e.c&&l===LIGNE},
  dessine(){const r=E()&&cadre();if(!r)return;const [x,y,w,h]=r.map(Math.round),f=Math.floor(performance.now()/350)%2;cx.lineWidth=2;cx.strokeStyle='#1c1410';cx.strokeRect(x+1,y+1,w-2,h-2);cx.strokeStyle=f?'#ffd23f':'#fff';cx.strokeRect(x+2,y+2,w-4,h-4)},
  // Première partie, sans aucune fleur : on propose, une seule fois.
  proposer(go){if(vu()||partie.fleurs.some(f=>f))return false;boite('Première fois ?','Je te montre les gestes, un par un. Ça prend une minute.','Apprendre à jouer',()=>neuf(-1),['bouton','pissenlit'],()=>{noter();go()},'Je sais déjà jouer');return true},
  passer(){menu();presenter(0)},
  fin(g){ranger();if(!g)return boite('Presque !','Un Naze est entré dans la maison. Plante un pissenlit sur sa ligne dès que tu le vois arriver.','Réessayer',()=>neuf(-1),['compteur'],menu);
   boite('Tu sais jouer !',"Commence par un bouton d'or ou deux, pour la rosée.\nPuis un pissenlit sur chaque ligne attaquée.\nEt ramasse les gouttes !",'Jouer le niveau 1',()=>presenter(0),['bouton','pissenlit','velo'],menu)}}})();
