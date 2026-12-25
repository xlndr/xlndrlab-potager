/* Fleurs de Résistance : moteur. Les textes, les plantes, les Nazes sont dans niveaux.js, les niveaux dans chapitres/. */
'use strict';
const NIVEAUX=CHAPITRES.flatMap(c=>c.niveaux);
const T=32,MAISON=20,$=q=>document.querySelector(q);
const IMAGES=['pissenlit','bouton','chataigne','ortie','compteur','critique','terreux','crieur','velo'];
const CLE='fleurs-de-resistance-v1';
const mesurer=c=>{try{window.XlndrLabo&&XlndrLabo.compter(c)}catch(e){}};
function lirePartie(){let f=[];try{f=JSON.parse(localStorage.getItem(CLE)).fleurs}catch(e){}
 return {fleurs:NIVEAUX.map((_,i)=>Math.min(3,Math.max(0,Math.floor(Number(Array.isArray(f)&&f[i])||0))))}}
function garder(){try{localStorage.setItem(CLE,JSON.stringify(partie))}catch(e){}}
// Niveau passé : il ouvre le suivant et reste jouable, sans fleur. Gardé sur ce téléphone seulement : le compte ne garde que les fleurs, et un niveau gagné plus loin y reste ouvert de toute façon.
const CLE_PASSES='fleurs-de-resistance-passes';
let passes=[];try{passes=JSON.parse(localStorage.getItem(CLE_PASSES))}catch(e){}passes=new Set(Array.isArray(passes)?passes.filter(n=>Number.isInteger(n)&&n>=0&&n<NIVEAUX.length):[]);
const passable=n=>n>=0&&!partie.fleurs[n]&&n+1<NIVEAUX.length;
function passer(n){passes.add(n);try{localStorage.setItem(CLE_PASSES,JSON.stringify([...passes]))}catch(e){}menu();presenter(n+1)}
// Sous les boutons d'une boîte : un choix de plus, discret.
function enPlus(t,f){const b=document.createElement('button');b.textContent=t;b.className='doux';b.onclick=f;$('#choix').append(b)}
// Le compte ouvre la suite. Un téléphone connecté une fois garde le jeu ouvert, même hors ligne ou déconnecté : on ne reprend jamais un niveau.
const SANS_COMPTE=3,CLE_COMPTE='fleurs-de-resistance-compte';
const connecte=()=>!!(window.XlndrCompte&&XlndrCompte.etat().connecte);
function ouvert(n){if(n<SANS_COMPTE||partie.fleurs[n]||!window.XlndrCompte||connecte())return true;try{return localStorage.getItem(CLE_COMPTE)==='1'}catch(e){return false}}
let attendu=-1;const retenir=n=>{attendu=n;try{n<0?sessionStorage.removeItem(CLE_COMPTE):sessionStorage.setItem(CLE_COMPTE,n)}catch(e){}};
function inscrire(n){boite(n===SANS_COMPTE&&partie.fleurs[n-1]?NIVEAUX[n-1].nom+' : sauvé !':'La suite avec ton compte',
 'Pour continuer le potager, crée ton compte xlndr lab. Il est gratuit : un email, un code, pas de mot de passe.\n\n'+(window.XlndrProgression?'Ta progression te suit sur tous tes appareils.':'Ta progression reste sur ce téléphone.'),
 'Créer mon compte ou me connecter',()=>{if(navigator.onLine===false)return boite('Pas de réseau','Il faut du réseau une seule fois, pour te connecter. Après, tu peux jouer hors ligne.','Retour aux niveaux',menu,['compteur']);retenir(n);menu();XlndrCompte.ouvrir()},
 ['pissenlit','bouton','chataigne'],()=>{retenir(-1);menu()},'Plus tard')}
// À la connexion : la suite s'ouvre, et on reprend au niveau qui attendait (la page a pu se recharger entre-temps).
function auCompte(){if(!connecte()||!partie)return;try{localStorage.setItem(CLE_COMPTE,'1');if(attendu<0)attendu=parseInt(sessionStorage.getItem(CLE_COMPTE)??-1,10)}catch(e){}
 const n=attendu;retenir(-1);if(S||!IMG.velo)return;if(NIVEAUX[n]){try{XlndrCompte.fermer()}catch(e){}menu();presenter(n)}else if(!$('#fin').className)menu()}
let partie;
const cv=$('#jeu'),cx=cv.getContext('2d'),IMG={},BLANC={};
let S=null,N=0,COL=5,L=5,sol,dernier=0;

function colonnes(){return innerWidth>innerHeight||innerWidth>700?8:5}
// Le potager a 6 lignes quand l'écran a la place sans rapetisser les cases (tous les téléphones debout), 5 sinon. Fixé au début du niveau.
const place=()=>innerHeight-(innerHeight<520?178:232),zoom=l=>{const d=devicePixelRatio||1,h=l*T;return Math.max(1,Math.floor(Math.min(innerWidth*d/(MAISON+COL*T),Math.max(place(),h)*d/h)))};
function lignes(){return 6*T*zoom(6)/(devicePixelRatio||1)<=place()&&zoom(6)>=zoom(5)?6:5}
function taille(){ // zoom entier en pixels physiques : chaque pixel du dessin garde la même taille
 const d=devicePixelRatio||1,w=MAISON+COL*T,h=L*T,k=zoom(L);
 cv.width=w;cv.height=h;cv.style.width=w*k/d+'px';cv.style.height=h*k/d+'px';cx.imageSmoothingEnabled=false}
function fond(){sol=document.createElement('canvas');sol.width=MAISON+COL*T;sol.height=L*T;const c=sol.getContext('2d');let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
 for(let y=0;y<L;y++)for(let x=0;x<COL;x++){c.fillStyle=(x+y)%2?'#7dc157':'#8ad064';c.fillRect(MAISON+x*T,y*T,T,T);
  for(let i=0;i<9;i++){c.fillStyle=r()>.5?'#6fb24d':'#9bdc72';const a=MAISON+x*T+(r()*29|0),b=y*T+(r()*29|0);c.fillRect(a,b,1,2);c.fillRect(a+1,b+1,1,1)}}
 c.fillStyle='#c9a46b';c.fillRect(0,0,MAISON,L*T);for(let i=0;i<70;i++){c.fillStyle=r()>.5?'#b58f58':'#dbb97f';c.fillRect(r()*MAISON|0,r()*L*T|0,2,1)}
 c.fillStyle='#7d5a33';c.fillRect(MAISON-1,0,1,L*T)}
function plante(k,c,l){const d=PLANTES[k];return {k,c,l,pv:d.pv,max:d.pv,att:k==='bouton'?5:.4,pose:0,flash:0}}
// Une sixième ligne : de quoi planter une fleur de plus au départ, et un Naze de plus pour cinq.
// n = -1 : le tutoriel (tuto.js), toujours sur 5 lignes, hors des niveaux et des totaux.
function neuf(n){N=n;const V=n<0?TUTO.niveau:NIVEAUX[n];COL=colonnes();L=n<0?5:lignes();TUTO.ranger();S={V,col:COL,t:0,rosee:V.rosee+(L-5)*50,sel:V.plantes[0],plantes:[],nazes:[],graines:[],gouttes:[],effets:[],velos:Array(L).fill(1),i:0,prochain:9,ciel:V.ciel===0?Infinity:3,pierres:V.pierres||[],ko:0,etat:'joue',ordre:[...V.ordre+(L>5?V.ordre.slice(-Math.round(V.ordre.length/5)):'')].map(c=>CODE[c]),plantees:{},reponse:null,tour:0};
 for(const [k,c,l] of V.depart||[])if(l<L)S.plantes.push(plante(k,c,l));
 fermer();$('#menu').hidden=true;cartes(V.plantes);taille();fond();dire(V.plantes[0],n<0?V.nom:'Niveau '+numero(n)+' : '+V.nom,"Choisis une plante en bas, puis touche une case. Ramasse les gouttes !");hud();if(n<0)TUTO.debut();else mesurer('parties')}
function fermer(){$('#fin').className=''}
function numero(n){for(const c of CHAPITRES){if(n<c.niveaux.length)return n+1;n-=c.niveaux.length}}
// Concours de nom : un vote par téléphone, compté dans un total anonyme.
function voter(){let deja='';try{deja=localStorage.getItem('fleurs-de-resistance-vote')||''}catch(e){}
 if(NOMS[deja])return boite('Merci !','Tu as voté pour « '+NOMS[deja]+' ».','Retour',menu,['bouton']);
 if(window.XlndrN1&&XlndrN1.refuse())return boite('Trouve le nom du jeu','Tu as choisi de ne pas être compté·e, donc ton vote ne peut pas partir. Tu peux changer avec « Mesure anonyme », en bas du menu.','Retour',menu,['bouton']);
 boite('Trouve le nom du jeu','Un seul vote, anonyme. Lequel te plaît le plus ?','Plus tard',menu,[]);const z=$('#choix');
 for(const k in NOMS){const b=document.createElement('button');b.textContent=NOMS[k];b.onclick=()=>{try{localStorage.setItem('fleurs-de-resistance-vote',k)}catch(e){}mesurer('vote_nom.'+k);voter()};z.append(b)}}
function menu(){S=null;fermer();TUTO.ranger();const m=$('#niveaux');m.textContent='';const fait=n=>partie.fleurs[n]||passes.has(n);let suite=partie.fleurs.findIndex((f,n)=>!fait(n));if(suite<0)suite=partie.fleurs.findIndex(f=>!f);
 let i=0;for(const [ch,C] of CHAPITRES.entries()){const h=document.createElement('h2'),g=document.createElement('div'),d=i,f=partie.fleurs.slice(d,d+C.niveaux.length);
  h.textContent='Chapitre '+(ch+1)+' · '+C.nom;const s=document.createElement('small');s.textContent=f.filter(x=>x).length+' sur '+f.length+' · 🌼 '+f.reduce((x,y)=>x+y,0);h.append(s);g.className='grille';
  for(const v of C.niveaux){const n=i++,b=document.createElement('button'),e=document.createElement('small'),k=partie.fleurs[n];b.disabled=n>0&&!fait(n-1)&&!fait(n);b.className=n===suite?'suite':k?'gagne':'';
   b.textContent=n-d+1;e.textContent=b.disabled?'🔒':k?'🌼'.repeat(k):passes.has(n)&&ouvert(n)?'À refaire':ouvert(n)?'Jouer':'Compte';b.setAttribute('aria-label','Niveau '+(n-d+1)+', '+v.nom+(b.disabled?', fermé':k?', '+k+' fleurs sur 3':passes.has(n)?', passé, à refaire':ouvert(n)?', à jouer':', avec un compte gratuit'));b.append(e);b.onclick=()=>presenter(n);g.append(b)}
  m.append(h,g)}
 const c=$('#affiche').getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,160,40);['velo','pissenlit','bouton','chataigne','ortie'].forEach((k,i)=>c.drawImage(IMG[k],k==='velo'?T:0,0,T,T,i*T,6,T,T));$('#menu').hidden=false}
// Avant un niveau : la nouvelle tête, sa ruse, et l'idée de la plante qui lui répond.
function presenter(n){if(!ouvert(n))return inscrire(n);if(n===0&&TUTO.proposer(()=>presenter(0)))return;const k=NIVEAUX[n].nouveau,mot=NIVEAUX[n].mot,go=()=>neuf(n);if(!k)return mot?boite(NIVEAUX[n].nom,mot,'Au potager !',go,NIVEAUX[n].plantes.slice(0,3),menu):go();
 const D=NAZES[k],P=D?REPONSE[k]:k,dispo=NIVEAUX[n].plantes.includes(P);
 if(D)boite(D.nom,D.ruse+'\n« '+D.dit[0]+' »'+(dispo?'\n\n'+PLANTES[P].nom+', '+PLANTES[P].idee.toLowerCase()+' :\n« '+PLANTES[P].dit[0]+' »':''),"Au potager !",go,dispo?[k,P]:[k],menu);
 else boite('Nouvelle plante : '+PLANTES[k].nom,PLANTES[k].role+'\n\n'+PLANTES[k].idee+' :\n« '+PLANTES[k].dit[0]+' »',"Au potager !",go,[k],menu)}
function cartes(l){const z=$('#cartes');z.textContent='';for(const k of l){const d=PLANTES[k],b=document.createElement('button');b.className='carte';b.dataset.k=k;b.setAttribute('aria-label',d.nom+', '+d.prix+' de rosée. '+d.role);const c=document.createElement('canvas');c.width=c.height=T;c.getContext('2d').drawImage(IMG[k],0,0);b.append(c,String(d.prix));b.onclick=()=>{if(!S||!TUTO.carte(k))return;S.sel=k;dire(k,d.nom+' : '+d.idee.toLowerCase(),d.role);hud()};z.append(b)}}
function hud(){$('#rosee').textContent='💧 '+S.rosee;$('#vague i').style.width=100*S.ko/S.ordre.length+'%';
 document.querySelectorAll('.carte').forEach(e=>{e.classList.toggle('sel',e.dataset.k===S.sel);e.setAttribute('aria-pressed',e.dataset.k===S.sel);e.classList.toggle('cher',PLANTES[e.dataset.k].prix>S.rosee)})}
function dire(k,nom,txt){const c=$('#dit canvas').getContext('2d');c.clearRect(0,0,T,T);c.drawImage(IMG[k],k==='velo'?T:0,0,T,T,0,0,T,T);$('#dit b').textContent=nom;$('#dit span').textContent=txt}
function boite(h,p,b,f,tetes,g,gt){const d=$('#fin');d.querySelector('h1').textContent=h;d.querySelector('p').textContent=p;const x=$('#oui'),y=$('#non'),z=$('#face');x.textContent=b;x.onclick=f;
 y.hidden=!g;y.textContent=gt||'Retour aux niveaux';y.onclick=g||null;z.textContent=$('#choix').textContent='';for(const k of tetes||[]){const c=document.createElement('canvas');c.width=c.height=T;c.getContext('2d').drawImage(IMG[k],0,0,T,T,0,0,T,T);z.append(c)}d.className='on';x.focus()}
function pause(){if(!S||S.etat!=='joue')return;S.etat='pause';boite('Pause','Les Nazes attendent. Ils en profitent pour se perdre.','Reprendre',()=>{S.etat='joue';fermer()},[],menu);const n=N;if(n<0)enPlus('Passer le tutoriel',TUTO.passer);if(passable(n))enPlus('Passer ce niveau',()=>passer(n));enPlus('📖 Vraies phrases ?',()=>VRAIES.ouvrir())}
function fin(g){S.etat='fini';const n=N;if(n<0)return TUTO.fin(g);if(!g){boite('Le potager est envahi…',"Un Naze est entré dans la maison. "+(NIVEAUX[n].plantes.includes('chataigne')?"Mets une châtaigne devant, et des pissenlits derrière.":"Plante d'abord des boutons d'or, puis un pissenlit par ligne."),'Réessayer',()=>neuf(n),[S.dernier||'compteur'],menu);if(passable(n))enPlus('Passer ce niveau, je le referai plus tard',()=>passer(n));return}
 const v=S.velos.filter(x=>x).length,f=v===L?3:v>=3?2:1,avant=partie.fleurs[n];partie.fleurs[n]=Math.max(f,avant);garder();if(window.XlndrProgression)XlndrProgression.envoyer();if(!avant)mesurer('niveaux_gagnes');
 const t='🌼'.repeat(f)+' sur 3\n'+(f===3?"Mémé n'a même pas eu à sortir son vélo.":'Garde tous les vélos de Mémé pour avoir 3 fleurs.');
 if(n+1<NIVEAUX.length)boite('Le potager est sauvé !',t,'Niveau suivant',()=>presenter(n+1),NIVEAUX[n].plantes,menu);
 else boite('Tout le potager est en fleurs !',t+"\nIci on ne défile pas, on fleurit. La suite pousse déjà.",'Retour aux niveaux',menu,['pissenlit','velo','ortie'])}
function texte(x,y,t){S.effets.push({x,y,t,vie:.8})}

function pierre(c,l){return S.pierres.some(p=>p[0]===c&&p[1]===l)}
function toucher(e){if(!S||S.etat!=='joue')return;const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*cv.width/b.width,y=(e.clientY-b.top)*cv.height/b.height;
 const g=S.gouttes.find(g=>Math.abs(g.x+3-x)<13&&Math.abs(g.y+4-y)<13);
 const c=Math.floor((x-MAISON)/T),l=Math.floor(y/T);if(!TUTO.permis(g,c,l))return;
 if(g){S.gouttes.splice(S.gouttes.indexOf(g),1);S.rosee+=25;texte(g.x-4,g.y,'+25');hud();return}
 if(c<0||c>=COL||l<0||l>=L||S.plantes.some(p=>p.c===c&&p.l===l)||pierre(c,l))return;
 const d=PLANTES[S.sel];if(!d)return;if(d.prix>S.rosee){const r=$('#rosee');r.className='non';setTimeout(()=>r.className='',500);return}
 S.rosee-=d.prix;S.plantes.push(plante(S.sel,c,l));if(!S.plantees[S.sel]){S.plantees[S.sel]=1;dire(S.sel,d.nom+' : '+d.idee.toLowerCase(),d.dit[0])}hud()}
function blesse(n,q){n.flash=.12;n.mal=.25;if(n.b>0){n.b-=q;if(n.b<=0){n.mal=.5;texte(n.x+6,n.l*T+8,'CRAC')}}else n.pv-=q}
function pas(dt){if(!S||S.etat!=='joue')return;S.t+=dt;TUTO.suivre();
 // une fois sur deux, une plante répond au Naze avec son idée
 if(S.reponse&&S.t>S.reponse.t){const k=S.reponse.k,d=PLANTES[k];S.reponse=null;if(S.plantes.some(p=>p.k===k))dire(k,d.nom+' : '+d.idee.toLowerCase(),d.dit[Math.random()*d.dit.length|0])}
 S.prochain-=dt;if(S.prochain<=0&&S.i<S.ordre.length){const k=S.ordre[S.i++],d=NAZES[k];
  let l;do l=Math.random()*L|0;while(l===S.dl&&Math.random()<.8);S.dl=l;
  S.nazes.push({k,l,x:MAISON+COL*T,pv:d.pv,b:d.bouclier||0,mord:0,flash:0,mal:0,ph:Math.random()*2});if(N>=0){dire(k,d.nom,d.dit[Math.random()*d.dit.length|0]);if(S.tour++%2===0)S.reponse={k:REPONSE[k],t:S.t+3}}
  S.prochain=S.V.rythme*(S.i%7===0?11:Math.max(3.6,8.5-S.i*.27))}
 S.ciel-=dt;if(S.ciel<=0){S.ciel=S.V.ciel||7;S.gouttes.push({x:MAISON+8+Math.random()*(COL*T-24)|0,y:-8,yf:10+Math.random()*(L*T-30)|0,vie:11})}
 for(const g of S.gouttes){g.vie-=dt;if(g.y<g.yf)g.y=Math.min(g.yf,g.y+40*dt)}S.gouttes=S.gouttes.filter(g=>g.vie>0);
 for(const p of S.plantes){p.att-=dt;p.pose-=dt;p.flash-=dt;const px=MAISON+p.c*T;
  if(p.att>0)continue;
  if(p.k==='bouton'){p.att=8;p.pose=1;S.gouttes.push({x:px+20,y:p.l*T+4,yf:p.l*T+18,vie:11})}
  if(p.k==='pissenlit'&&S.nazes.some(n=>n.l===p.l&&n.x>px-8&&n.x<MAISON+COL*T-6)){p.att=1.35;p.pose=.3;S.graines.push({x:px+26,l:p.l})}
  if(p.k==='ortie'){const n=S.nazes.filter(n=>n.l===p.l&&n.x>px-10&&n.x<px+50).sort((a,b)=>a.x-b.x)[0];if(n){p.att=.9;p.pose=.35;blesse(n,2);n.x+=2}}}
 for(const g of S.graines){g.x+=95*dt;const n=S.nazes.filter(n=>n.l===g.l&&g.x>n.x+6&&g.x<n.x+30).sort((a,b)=>a.x-b.x)[0];if(n){blesse(n,1);g.fin=1}}
 S.graines=S.graines.filter(g=>!g.fin&&g.x<MAISON+COL*T);
 const cri=S.nazes.some(n=>n.k==='crieur'&&n.b>0);
 for(const n of S.nazes){n.flash-=dt;n.mal-=dt;
  const p=S.plantes.find(p=>p.l===n.l&&n.x+5<MAISON+p.c*T+T-4&&n.x+5>MAISON+p.c*T-6);n.mange=!!p;
  if(p){n.mord-=dt;if(n.mord<=0){n.mord=.6;p.pv--;p.flash=.12;p.touche=S.t+.3}}
  else if(!n.attend)n.x-=NAZES[n.k].v*(cri&&n.k!=='crieur'?1.3:1)*dt;
  if(n.x<MAISON-14){if(S.velos[n.l]){S.velos[n.l]=0;S.roule=S.roule||[];S.roule.push({x:-4,l:n.l});dire('velo','Mémé, agente de liaison',MEME[Math.random()*MEME.length|0]);S.reponse=null}else if(n.pv>0&&n.x<-22&&!(S.roule||[]).some(v=>v.l===n.l)){S.dernier=n.k;return fin(false)}}}
 for(const v of S.roule||[]){v.x+=150*dt;for(const m of S.nazes)if(m.l===v.l&&m.x<v.x+24){m.pv=0;m.b=0}}S.roule=(S.roule||[]).filter(v=>v.x<MAISON+COL*T);
 S.plantes=S.plantes.filter(p=>p.pv>0);
 for(const n of S.nazes)if(n.pv<=0){S.ko++;S.effets.push({ko:n.k,x:n.x,y:n.l*T,vie:.7})}
 S.nazes=S.nazes.filter(n=>n.pv>0);
 for(const e of S.effets)e.vie-=dt;S.effets=S.effets.filter(e=>e.vie>0);
 if(S.ko>=S.ordre.length)return fin(true)}
function sprite(k,f,x,y,flash){cx.drawImage(flash?BLANC[k]:IMG[k],f*T,0,T,T,Math.round(x),Math.round(y),T,T)}
function caillou(x,y){const r=(c,a,b,w,h)=>{cx.fillStyle=c;cx.fillRect(x+a,y+b,w,h)};
 r('#1c1410',9,10,14,16);r('#1c1410',6,13,20,12);r('#1c1410',7,24,18,3);r('#a9a39a',10,11,12,14);r('#a9a39a',7,14,18,10);r('#d3cdc2',11,12,7,3);r('#d3cdc2',9,15,4,3);r('#7f7a74',17,21,8,3);r('#7f7a74',10,23,12,2);r('#7f7a74',15,16,2,3)}
function dessine(){if(!S)return;cx.drawImage(sol,0,0);
 for(const [c,l] of S.pierres)caillou(MAISON+c*T,l*T);
 for(let l=0;l<L;l++)if(S.velos[l])sprite('velo',0,-11,l*T);
 for(const p of S.plantes){let f=0;if(p.k==='chataigne')f=p.touche>S.t?1:p.pv<p.max*.45?2:0;else f=p.touche>S.t?2:p.pose>0?1:0;sprite(p.k,f,MAISON+p.c*T,p.l*T,p.flash>0)}
 for(const n of S.nazes.slice().sort((a,b)=>a.l-b.l||b.x-a.x)){const nu=NAZES[n.k].bouclier&&n.b<=0;const f=n.mal>.12?3:nu?4:n.mange?(n.mord>.3?2:0):Math.floor(S.t*3+n.ph)%2;sprite(n.k,f,n.x,n.l*T-(nu&&Math.floor(S.t*4)%2?1:0),n.flash>0)}
 for(const g of S.graines){const x=Math.round(g.x),y=g.l*T+11;cx.fillStyle='#1c1410';cx.fillRect(x-1,y-1,5,5);cx.fillStyle='#fff';cx.fillRect(x,y,3,3)}
 for(const g of S.gouttes){if(g.vie<2.5&&Math.floor(g.vie*6)%2)continue;const x=Math.round(g.x),y=Math.round(g.y);cx.fillStyle='#1c1410';cx.fillRect(x+2,y-1,3,10);cx.fillRect(x+1,y+1,5,9);cx.fillRect(x,y+3,7,6);cx.fillStyle='#6fd0ff';cx.fillRect(x+3,y,1,9);cx.fillRect(x+2,y+2,3,7);cx.fillRect(x+1,y+4,5,4);cx.fillStyle='#fff';cx.fillRect(x+2,y+4,1,2)}
 for(const v of S.roule||[]){cx.fillStyle='#fff';for(const y of[10,17,24])cx.fillRect(v.x-14,v.l*T+y,12,1);sprite('velo',1+Math.floor(S.t*12)%2,v.x,v.l*T)}
 TUTO.dessine();cx.font='bold 8px monospace';
 for(const e of S.effets){if(e.ko){const a=.7-e.vie;if(Math.floor(e.vie*14)%2||e.vie>.35)sprite(e.ko,3,e.x+a*26,e.y-Math.sin(a/.7*Math.PI)*12)}
  else{const y=Math.round(e.y-(.8-e.vie)*14);cx.fillStyle='#1c1410';cx.fillText(e.t,Math.round(e.x)+1,y+9);cx.fillStyle='#fff';cx.fillText(e.t,Math.round(e.x),y+8)}}}
function boucle(t){const dt=Math.min(.1,(t-dernier)/1000);dernier=t;pas(dt);if(S&&S.ko!==boucle.k){boucle.k=S.ko;hud()}dessine();requestAnimationFrame(boucle)}
async function depart(){partie=lirePartie();
 await Promise.all(IMAGES.map(k=>new Promise((r,non)=>{const i=new Image;i.onerror=non;i.onload=()=>{IMG[k]=i;const c=document.createElement('canvas');c.width=i.width;c.height=T;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,i.width,T);BLANC[k]=c;r()};i.src='img/'+k+'.png'})));
 cv.addEventListener('pointerdown',toucher);$('#pause').onclick=pause;$('#vote').onclick=voter;$('#tuto').onclick=TUTO.jouer;$('#suite').onclick=TUTO.suite;$('#vraies').onclick=()=>VRAIES.ouvrir();addEventListener('resize',()=>{if(S)taille()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});menu();requestAnimationFrame(boucle);
 addEventListener('xs-droits',auCompte);auCompte();
 if(window.XlndrProgression)XlndrProgression.suivre(()=>partie.fleurs.slice(),l=>{partie.fleurs=partie.fleurs.map((f,i)=>Math.max(f,Math.min(3,l[i]||0)));garder();if(!S&&!$('#fin').className)menu()})}
depart().catch(()=>{$('#niveaux').textContent="Les dessins n'ont pas pu être chargés. Vérifie ta connexion et recharge la page."});
