/* Fleurs de Résistance : « Vraies phrases ? ». Les répliques du jeu sont inventées, les idées qu'elles moquent sont réelles.
 * Règles : une citation n'entre ici que si sa source a été rouverte et relue. Aucune personne politique ni aucun parti actuel n'est nommé.
 * Écartées faute d'original retrouvé : le jardin et les mauvaises herbes (Darré), la métropole et la race (Rosenberg), la « nature parasitaire » (Darré). */
'use strict';
const SOURCES={
 compteur:{idee:'La peur du nombre',qui:"Friedrich Burgdörfer, démographe, membre du parti nazi et conseiller en politique raciale du régime.",
  vrai:[["[Les peuples blancs] résisteront-ils durablement à la marée de couleur qui monte…","Livre « Sterben die weißen Völker? », 1934, page 8"],
   ["D'autres peuples, plus féconds, les occuperont.","Livre « Familie und Volk », 1930, page 40. Il parle de l'Est de l'Allemagne et vise les peuples slaves."]],
  lien:[["Lire l'analyse (en allemand)","https://www.1000dokumente.de/Dokumente/Friedrich_Burgd%C3%B6rfers_drei_Grundformen_der_Bev%C3%B6lkerungsstruktur"]],
  but:"Transformer des gens en marée. Avec une marée, on ne discute pas, on s'en protège. Les chiffres donnent un air de science à une peur.",
  auj:"L'image de l'eau est restée. « Submersion migratoire » est une formule de l'extrême droite française des années 1980, reprise depuis bien au-delà. « Grand remplacement » n'est pas une phrase nazie : elle vient d'un écrivain français, en 2010. L'auteur de l'attentat de Christchurch, en 2019, en a fait le titre de son texte. Les données de l'Insee contredisent cette théorie.",
  auj_lien:[["Étude sur « submersion migratoire »","https://riviste.unige.it/index.php/publifarum/article/view/2732"],["Le « grand remplacement » expliqué","https://www.jean-jaures.org/publication/le-grand-remplacement-est-il-un-concept-complotiste/"],["Le lien avec Christchurch","https://www.slate.fr/story/174768/nouvelle-zelande-christchurch-idees-terroriste-france-grand-remplacement-renaud-camus"]]},
 critique:{idee:"L'étiquette qui évite de répondre",qui:"Adolf Hitler, Joseph Goebbels et Alfred Rosenberg, idéologue du parti nazi. Leur propagande traitait l'art moderne d'« art dégénéré » et de « bolchevisme culturel ».",
  vrai:[["[Des œuvres] qu'on ne peut pas comprendre d'elles-mêmes, et qui ont besoin d'un mode d'emploi pompeux…","Hitler, discours de Munich, 18 juillet 1937. Il annonce qu'elles seront écartées."],
   ["[La critique est un] héritage de l'influence juive…","Décret de Goebbels qui interdit la critique d'art, de théâtre et de cinéma, rapporté par l'agence de presse JTA le 29 novembre 1936. L'étiquette antisémite remplace tout argument."]],
  lien:[["Le discours de 1937 (en anglais)","https://germanhistorydocs.org/en/nazi-germany-1933-1945/hitler-s-speech-at-the-opening-of-the-house-of-german-art-in-munich-july-18-1937"],["L'article de 1936 (en anglais)","https://www.jta.org/archive/art-criticism-banned-in-reich-as-legacy-of-jewish-influence"],["La culture sous le nazisme","https://encyclopedia.ushmm.org/content/fr/article/culture-in-the-third-reich-overview"]],
  but:"Coller un mot qui fait peur sur une œuvre ou une idée, pour ne plus avoir à en parler. Ce qui déplaît devient une attaque contre le peuple.",
  rep:["Résumé : le 21 avril 1931, le journaliste antinazi Carl von Ossietzky se moque de ceux pour qui un chef d'orchestre fait du « bolchevisme culturel » dès qu'il prend un autre tempo que son collègue.","https://projekt-gutenberg.org/authors/carl-von-ossietzky/books/saemtliche-schriften-1931-1933/chapter/21"],
  auj:"La théorie du « marxisme culturel » accuse aussi des intellectuel·les de détruire la culture de l'intérieur. On la trouve dans le manifeste du terroriste norvégien de 2011. Le mécanisme se ressemble ; les spécialistes débattent encore du lien direct.",
  auj_lien:[["Article de recherche (PDF, en anglais)","https://pure.uva.nl/ws/files/35641357/Tuters_Cultural_Marxism.pdf"]]},
 terreux:{idee:'Le sang et le sol',qui:"Richard Walther Darré, chef du bureau de la race de la SS, puis ministre de l'Agriculture de Hitler (1933 à 1942). Il a rendu célèbre « le sang et le sol ».",
  vrai:[["[Le gouvernement veut conserver] la paysannerie comme source de sang du peuple allemand.","Loi sur les fermes héréditaires, 29 septembre 1933, introduction. Darré défendait activement cette idée."],
   ["Ne peut être paysan que celui qui est citoyen allemand, de sang allemand ou apparenté, et honorable.","Même loi. Le « sang » décide qui a le droit de cultiver."]],
  lien:[["Le texte de la loi (en allemand)","https://germanhistorydocs.org/de/deutschland-nationalsozialismus-1933-1945/reichserbhofgesetz-29-september-1933"],["Biographie de Darré (en allemand)","https://www.deutsche-biographie.de/sfz9330.html"],["La loi et son contexte (en anglais)","https://germanhistorydocs.org/en/nazi-germany-1933-1945/the-hereditary-farm-law-september-29-1933"]],
  but:"Faire passer une exclusion pour une loi de la nature. À force de parler de racines et de terre, trier des humains paraît aussi normal que jardiner.",
  auj:"« Blood and soil », le sang et le sol, a été scandé par des suprémacistes blancs et des néonazis à Charlottesville, aux États-Unis, en août 2017.",
  auj_lien:[["Le slogan de Charlottesville (en anglais)","https://qz.com/1052725/the-definition-of-the-nazi-slogan-chanted-by-white-nationalists-in-charlottesville"]]},
 crieur:{idee:'Toute la presse ment',qui:"Joseph Goebbels, ministre de la Propagande de Hitler. Le mot « Lügenpresse », presse à mensonges, existait avant lui.",
  vrai:[["Quiconque feuillette ces jours-ci la presse étrangère de haine et de mensonge…","Article « Krieg in Sicht? », 25 février 1939, page 39 du recueil"],
   ["Les Anglais suivent ce principe : quand on ment, il faut mentir gros, et s'y tenir.","Article sur Churchill, 12 janvier 1941. Il accuse les autres de ce que fait sa propre propagande."]],
  lien:[["Le recueil de 1941 (en allemand)","https://archive.org/details/DieZeitOhneBeispiel"],["L'article de 1941 (en anglais)","https://jewishvirtuallibrary.org/joseph-goebbels-on-the-quot-big-lie-quot"]],
  but:"Discréditer le messager. Si toute la presse ment, il n'y a plus besoin de répondre aux faits. Critiquer un article est normal ; condamner tous les journaux d'un coup, c'est la manipulation.",
  auj:"« Lügenpresse » est revenu en Allemagne en 2014, dans les manifestations anti-islam de Pegida. Un jury allemand l'a élu « non-mot de l'année ».",
  auj_lien:[["Le communiqué du jury (PDF, en allemand)","https://www.unwortdesjahres.net/wp-content/uploads/2021/06/pressemitteilung_unwort2014.pdf"]]}};
const VRAIES=(()=>{const z=document.querySelector('#sources'),el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x.replace(/ ([»?!:;])/g,'\u00a0$1').replace(/« /g,'«\u00a0');if(c)e.className=c;return e};let retour=null;
 const liens=(d,l)=>{const p=el('p','','liens');for(const [t,u] of l){const a=el('a',t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';p.append(a)}d.append(p)};
 const cite=(d,t,s)=>{const q=el('blockquote','« '+t+' »');q.append(el('cite',s));d.append(q)};
 function fermer(){z.hidden=true;document.body.classList.remove('sobre');const r=retour;retour=null;if(r)r.focus()}
 function ouvrir(){retour=document.activeElement;z.textContent='';const c=el('div');z.append(c);
  const h=el('h1','Vraies phrases ?');h.id='sources-titre';c.append(h);
  c.append(el('p',"Les répliques des Nazes sont inventées. Les idées qu'elles moquent, elles, sont bien réelles. Voici de vraies citations nazies, et comment le procédé sert encore."));
  c.append(el('p',"Employer un de ces mots ne fait pas de quelqu'un un nazi. L'important est de reconnaître le procédé.",'note'));
  for(const k in SOURCES){const s=SOURCES[k],d=el('details'),t=el('summary'),i=document.createElement('canvas'),n=el('span',NAZES[k].nom);i.width=i.height=T;i.getContext('2d').drawImage(IMG[k],0,0,T,T,0,0,T,T);n.append(el('small',s.idee));t.append(i,n);d.append(t);
   d.append(el('h2','Dans le jeu (inventé)'),el('p','« '+NAZES[k].dit[0]+' »'),el('h2','Les vraies citations'),el('p',s.qui));for(const v of s.vrai)cite(d,...v);liens(d,s.lien);
   d.append(el('h2','Dans quel but ?'),el('p',s.but));if(s.rep){d.append(el('h2','Ce qu\'on leur répondait'));d.append(el('p',s.rep[0]));liens(d,[['Le texte (en allemand)',s.rep[1]]])}
   d.append(el('h2',"Et aujourd'hui ?"),el('p',s.auj));liens(d,s.auj_lien);c.append(d)}
  const f=el('details'),g=el('summary');g.append(el('span','La fausse citation'));f.append(g,el('p',"« Un mensonge répété mille fois devient une vérité » : on l'attribue partout à Goebbels, mais personne n'a retrouvé où il l'aurait dit. Nous ne l'utilisons donc pas."));c.append(f);
  c.append(el('p',"Traductions faites par nous, parfois depuis l'anglais. Les crochets et les points de suspension signalent un extrait coupé ou résumé. Les liens ouvrent d'autres sites, qui reçoivent alors ton adresse IP, comme pour tout site. Une erreur ? Dis-le-nous, on corrige.",'note'));
  const b=el('button','Retour');b.onclick=fermer;c.append(b);z.hidden=false;document.body.classList.add('sobre');z.scrollTop=0;h.tabIndex=-1;h.focus()}
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!z.hidden)fermer()});
 return {ouvrir}})();
