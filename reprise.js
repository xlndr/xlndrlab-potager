/* Arrivée depuis l'ancienne adresse : elle passe la partie dans #partie=<fleurs>.<vote>.<refus de la mesure>.
 * Chargé avant tout le reste, pour qu'un refus de la mesure vaille dès la première seconde ici. On garde le meilleur, on ne remplace rien. */
(()=>{const m=/^#partie=([0-3]{0,200})\.([a-z-]{0,40})\.(non)?$/.exec(location.hash);if(!m)return;
 history.replaceState(null,'',location.pathname+location.search);
 try{const L=localStorage,CLE='fleurs-de-resistance-v1',VOTE='fleurs-de-resistance-vote',REFUS='xlndr-n1-fleurs-de-resistance';
  let f=[];try{f=JSON.parse(L.getItem(CLE)).fleurs}catch(e){}if(!Array.isArray(f))f=[];
  L.setItem(CLE,JSON.stringify({fleurs:Array.from({length:Math.max(f.length,m[1].length)},(_,i)=>Math.max(Number(f[i])||0,Number(m[1][i])||0))}));
  if(m[2]&&!L.getItem(VOTE))L.setItem(VOTE,m[2]);if(m[3]&&!L.getItem(REFUS))L.setItem(REFUS,m[3])}catch(e){}})();
