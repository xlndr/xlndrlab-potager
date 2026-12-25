const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
/* Essai complet : NODE_PATH=$(npm root -g) node tests/test.js (Playwright requis). Un joueur automatique doit gagner chaque niveau au moins 9 fois sur 12 (l'arrivée des Nazes est tirée au sort). */
const R=path.join(__dirname,'..'),T={js:'text/javascript',css:'text/css',html:'text/html',json:'application/json',png:'image/png',webmanifest:'application/manifest+json'};
http.createServer((q,r)=>{let p=path.join(R,q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(p,(e,d)=>{if(e){r.statusCode=404;r.end()}else{r.setHeader('content-type',T[p.split('.').pop()]||'');r.end(d)}})}).listen(8130);
const bot=`(n)=>{const rnd=Math.random;neuf(n);const V=NIVEAUX[n];let pl=0;for(let s=0;s<6000&&S.etat==='joue';s++){pas(.1);if(s%5)continue;
 if(S.gouttes.length&&s%10===0){S.gouttes.shift();S.rosee+=25}
 const libre=(c,l)=>c<COL&&!pierre(c,l)&&!S.plantes.some(p=>p.c===c&&p.l===l),nb=k=>S.plantes.filter(p=>p.k===k).length;
 const mettre=(k,c,l)=>{if(!V.plantes.includes(k)||S.rosee<PLANTES[k].prix||!libre(c,l))return false;S.rosee-=PLANTES[k].prix;S.plantes.push({k,c,l,pv:PLANTES[k].pv,max:PLANTES[k].pv,att:k==='bouton'?5:.4,pose:0,flash:0});return true};
 const menace=S.nazes.slice().sort((a,b)=>a.x-b.x);let fait=0;
 const tir=V.plantes.includes('pissenlit')?'pissenlit':'ortie',poser=(k,cs,l)=>cs.some(c=>mettre(k,c,l));
 for(const m of menace)if(!S.plantes.some(p=>p.l===m.l&&p.k===tir)){fait=poser(tir,[1,2,0],m.l)||1;break}
 if(!fait&&V.plantes.includes('bouton')&&nb('bouton')<4){for(let l=0;l<L;l++)if(mettre('bouton',0,l))break;fait=1}
 if(!fait){let l=pl++%L;mettre('pissenlit',1,l)||mettre('chataigne',3,l)||mettre('ortie',2,l)||poser('pissenlit',[2,0],l)}}
 return {g:S.ko>=S.ordre.length,L,velos:S.velos.reduce((a,b)=>a+b),t:Math.round(S.t),ko:S.ko}}`;
async function jouerTuto(p,nom){const vues=[];let bas=-999;const etat=()=>p.evaluate(()=>S&&({e:S.etape,etat:S.etat,c:S.guide&&S.guide.carte,cible:S.guide&&S.guide.cible,col:S.guide&&S.guide.c,g:S.gouttes[0],suite:!document.querySelector('#suite').hidden,nazes:S.nazes.map(n=>n.l),pris:S.plantes.filter(p=>p.k==='pissenlit').map(p=>p.l),bas:Math.max(document.documentElement.scrollHeight,Math.round(document.querySelector('#cartes').getBoundingClientRect().bottom))-innerHeight}));
 const toucher=async(x,y)=>{const b=await p.locator('#jeu').boundingBox(),w=await p.evaluate(()=>[cv.width,cv.height]);await p.mouse.click(b.x+x*b.width/w[0],b.y+y*b.height/w[1])};
 await p.click('#niveaux button');const titre=await p.textContent('#fin h1');await p.click('#oui');
 for(let i=0;i<400;i++){const s=await etat();if(s.etat!=='joue')break;if(!vues.includes(s.e)){vues.push(s.e);bas=Math.max(bas,s.bas);await p.waitForTimeout(80);await p.screenshot({path:`/home/user/w/${nom}_tuto${s.e}.png`});
   if(s.e===1){await toucher(100,80);if((await etat()).e!==1)throw new Error('tutoriel : un geste non demandé fait avancer')}}
  if(s.suite)await p.click('#suite');else if(s.c)await p.click('.carte[data-k='+s.c+']');else if(s.cible==='case')await toucher(20+s.col*32+16,80);else if(s.g&&s.g.y>5)await toucher(s.g.x+3,s.g.y+4);
  else if(s.e===8){const l=s.nazes.find(l=>!s.pris.includes(l));if(l!==undefined)await toucher(20+32+16,l*32+16)}
  await p.evaluate(()=>{for(let i=0;i<4;i++)pas(.05)});await p.waitForTimeout(30)}
 const r={titre,vues:vues.length,fin:await p.textContent('#fin h1'),bas,fleurs:await p.evaluate(()=>partie.fleurs.some(f=>f))};await p.click('#oui');await p.waitForTimeout(100);r.apres=await p.textContent('#fin h1');await p.evaluate(()=>menu());return r}
(async()=>{const b=await chromium.launch();
for(const [nom,o] of [['pixel7',devices['Pixel 7']],['modeste',{viewport:{width:360,height:640},deviceScaleFactor:2,hasTouch:true,isMobile:true}],['iphone13',{...devices['iPhone 13'],defaultBrowserType:undefined}],['paysage',{viewport:{width:740,height:360},deviceScaleFactor:3,hasTouch:true,isMobile:true}],['pc',{viewport:{width:1280,height:720}}]]){
 const cx=await b.newContext(o),p=await cx.newPage(),err=[],ext=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));const OFFRES=/^https:\/\/compte\.xlndrlab\.online\/api\/pixous\/offres\?app=fleurs-de-resistance$/; /* seule requête externe permise : la liste des offres de la boutique (GET sans donnée perso), simulée ici : aucune sortie réelle */ await p.route(OFFRES,r=>r.fulfill({status:200,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:'{"offres":[]}'}));p.on('request',r=>{if(!OFFRES.test(r.url())&&!r.url().startsWith('http://localhost:8130')&&!r.url().startsWith('data:'))ext.push(r.url())});
 await p.goto('http://localhost:8130/');await p.waitForSelector('#niveaux button');await p.waitForTimeout(300);await p.screenshot({path:`/home/user/w/${nom}_menu.png`});
 // le tutoriel, proposé à la première partie, joué au doigt du début à la fin
 const tuto=await jouerTuto(p,nom);
 await p.click('#niveaux button');await p.waitForTimeout(150);await p.screenshot({path:`/home/user/w/${nom}_intro.png`});await p.click('#oui');await p.waitForTimeout(300);
 const bx=await p.locator('#jeu').boundingBox();const [COL,LI]=await p.evaluate(()=>[COL,L]);const pt=(c,l)=>[bx.x+bx.width*(20+32*c+16)/(20+32*COL),bx.y+bx.height*(l+.5)/LI];
 await p.mouse.click(...pt(1,2));await p.waitForTimeout(100);
 const e1=await p.evaluate(()=>({n:S.plantes.length,ros:S.rosee,depasse:document.documentElement.scrollHeight-innerHeight,bas:Math.round(document.querySelector('#cartes').getBoundingClientRect().bottom-innerHeight),cell:Math.round(cv.getBoundingClientRect().width/cv.width*32)}));
 // scene avec velo
 await p.evaluate(()=>{neuf(7);S.plantes=[['bouton',0,0],['pissenlit',1,0],['chataigne',2,1],['ortie',1,2],['pissenlit',0,3]].map(([k,c,l])=>({k,c,l,pv:PLANTES[k].pv,max:PLANTES[k].pv,att:1,pose:0,flash:0}));S.nazes=['compteur','critique','terreux','crieur','compteur'].map((k,l)=>({k,l,x:l===4?-12:120,pv:9,b:NAZES[k].bouclier||0,mord:0,flash:0,mal:0,ph:0}));for(let i=0;i<9;i++)pas(.05)});
 await p.waitForTimeout(60);await p.screenshot({path:`/home/user/w/${nom}_jeu.png`});
 const res=nom==='pixel7'||nom==='pc'?await p.evaluate(`(()=>{const f=${bot},o=[];for(let n=0;n<NIVEAUX.length;n++){let g=0,v=0,t=0;for(let i=0;i<12;i++){const r=f(n);g+=r.g;v+=r.velos;t+=r.t}o.push([n+1,g+'/12','velos '+(v/12).toFixed(1),Math.round(t/12)+'s'].join(' '))}return o})()`):'';
 if(nom==='pixel7'){const vide=await p.evaluate(()=>{let g=0;for(let k=0;k<20;k++){neuf(0);for(let i=0;i<4000&&S.etat==='joue';i++)pas(.1);g+=S.ko>=S.ordre.length}return g+' gagnés sur 20'});console.log('sans defense',vide);
  await p.evaluate(()=>{neuf(0);S.ko=S.ordre.length;S.i=99;pas(.01)});await p.reload();await p.waitForSelector('#niveaux button');console.log('reprise',await p.evaluate(()=>[localStorage.getItem('fleurs-de-resistance-v1'),[...document.querySelectorAll('#niveaux button')].filter(b=>!b.disabled).length]))
  await p.evaluate(()=>localStorage.setItem('fleurs-de-resistance-v1','{"fleurs":["<b>",99]}'));await p.reload();await p.waitForSelector('#niveaux button');console.log('stockage abime',await p.evaluate(()=>partie.fleurs.join()))}
 if(tuto.vues!==9||tuto.fin!=='Tu sais jouer !'||tuto.bas>0||tuto.fleurs)process.exitCode=1;console.log('tutoriel',JSON.stringify(tuto));
 if(err.length||ext.length||e1.n!==1||e1.ros!==100+(LI-5)*50||e1.depasse>0||/\b[0-8]\/12/.test(String(res)))process.exitCode=1;
 console.log(nom,'lignes',LI,JSON.stringify(e1),'err',err,'ext',ext,res);await cx.close()}
await b.close();process.exit(process.exitCode||0)})().catch(e=>{console.error(e);process.exit(1)});
