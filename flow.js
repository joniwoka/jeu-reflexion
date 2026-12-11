/* v1.50.35 : menu en 3 etapes (accueil, heros, theme), boutons pixel art, nuages au lancement, ecran d'attente de mise a jour et fenetre Nouveautes, arsenal masque sur la page du heros, code bonus sur l'accueil. v1.50.35 : la fenetre Nouveautes decrit maintenant aussi les versions 1.50.32 a 1.50.35 (jusqu'a 8 versions listees) ; la tuile du test civique (joueur test) annonce 253 questions. Pour ajouter des nouveautes a la prochaine version, ajouter une ligne en tete de la liste NEWS. Aucune regle de jeu n'est modifiee. Si un element attendu est introuvable, l'ancien ecran reste affiche. */
(function(){
if(window.__flow||typeof title!=='function'||typeof scr==='undefined')return;window.__flow=1;
var TT=title,OA=(typeof arsenal==='function')?arsenal:null,step='home',invOpen=false;
var FR='0 -3px 0 #e8e8f4,0 3px 0 #e8e8f4,-3px 0 0 #e8e8f4,3px 0 0 #e8e8f4',FRD='0 -3px 0 #8a96c8,0 3px 0 #8a96c8,-3px 0 0 #8a96c8,3px 0 0 #8a96c8';
function css(){if(document.getElementById('flowcss'))return;var s=document.createElement('style');s.id='flowcss';
s.textContent='.fstep{font-size:12px;color:#9aa6c4;margin-bottom:2px}.fnav{display:flex;justify-content:space-between;align-items:stretch;gap:16px;margin:18px 4px 6px}.fnav button.win{margin:0;width:auto;text-align:center}.fnav button.fb{flex:0 0 40%}.fnav button.cta{flex:1}'
+'.tiles.f3{grid-template-columns:repeat(3,1fr);gap:14px;margin:14px 4px 6px}.tiles.f4{grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 4px 6px}'
+'button.win.cta,.fnav button.win,.tiles button.win.tile{border:0;border-radius:0;color:#fff;font-weight:700;letter-spacing:.4px;text-shadow:2px 2px 0 #0c0c24;transition:none}'
+'button.win.cta{display:flex;align-items:center;justify-content:center;text-align:center;min-height:58px;margin:14px 4px 8px;width:calc(100% - 8px);font-size:17px;background:#27408f;box-shadow:'+FR+',0 7px 0 0 #0c0c24,inset 0 -4px 0 rgba(0,0,0,.3),inset 0 4px 0 rgba(255,255,255,.14)}'
+'button.win.cta:active{transform:translateY(3px);background:#27408f;box-shadow:'+FR+',0 4px 0 0 #0c0c24,inset 0 -4px 0 rgba(0,0,0,.3)}'
+'.fnav button.win{min-height:56px;font-size:15px}.fnav button.cta{margin:0;width:auto}'
+'.fnav button.fb,.tiles button.win.tile{background:#10142a;color:#e8e8f4;box-shadow:'+FRD+',0 7px 0 0 #0c0c24;font-size:14px}'
+'.fnav button.fb{display:flex;align-items:center}.fnav button.fa{justify-content:center;text-align:center}'
+'.fnav button.fb:active,.tiles button.win.tile:active{transform:translateY(3px);background:#1b2348;box-shadow:'+FRD+',0 4px 0 0 #0c0c24}'
+'.fnav button.fb.on,.tiles button.win.tile.on{background:#1b2348;color:#ffd24a}'
+'.tiles button.win.tile{min-height:72px;padding:8px 2px}.tiles button.win.tile b{text-shadow:none}'
+'.fnav button.win::before,button.win.cta::before{content:none}'
+'.fov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:10000;background:rgba(4,6,26,.94);display:flex;align-items:center;justify-content:center;padding:18px}'
+'.fbx{width:100%;max-width:420px;max-height:84vh;overflow:auto;background:#10142a;color:#e8e8f4;padding:16px 16px 18px;box-shadow:'+FRD+',0 7px 0 0 #0c0c24}'
+'.fbx h2{margin:0 0 8px;font-size:18px;color:#ffd24a;text-shadow:2px 2px 0 #0c0c24}.fbx .fv{margin:12px 0 4px;font-weight:700;color:#9ad0ff;font-size:14px}.fbx ul{margin:0;padding-left:18px;font-size:14px;line-height:1.45}.fbx li{margin:3px 0}'
+'.fbx .fbar{display:flex;gap:6px;margin:14px 0 4px;justify-content:center}.fbx .fbar i{display:block;width:14px;height:14px;background:#27408f;box-shadow:0 0 0 2px #e8e8f4;opacity:.25}.fbx .fbar i.on{opacity:1;background:#ffd830}'
+'.fbx button.win{margin:14px 0 0;width:100%}';
document.head.appendChild(s)}
function isCls(n,c){return (' '+String(n&&n.className||'')+' ').indexOf(' '+c+' ')>=0}
function top(){try{window.scrollTo(0,0)}catch(e){}}
function pieces(){TT();var P={hero:null,wrap:null,code:null,rest:[]};
[].slice.call(scr.children).forEach(function(k){
if(isCls(k,'qzw'))P.wrap=k;
else if(k.tagName!=='BUTTON'&&k.querySelector&&k.querySelector('.hrow'))P.hero=k;
else if(k.querySelector&&k.querySelector('#codeIn'))P.code=k;
else P.rest.push(k)});return P}
function nav(leftFn,rightLabel,rightFn){var d=document.createElement('div');d.className='fnav';
d.appendChild(btn('\ud83c\udfe0 Accueil',leftFn,'fb'));d.appendChild(btn(rightLabel,rightFn,'cta'));return d}
function homeStep(){step='home';css();var P=pieces(),items=P.rest,ti=-1,tl=null,i;
items.forEach(function(k,j){if(isCls(k,'tiles')){ti=j;tl=k;
[].slice.call(k.querySelectorAll('button')).forEach(function(b){if(/Arsenal|Accueil/.test(b.textContent||''))b.parentNode.removeChild(b)});
k.className+=P.code?' f4':' f3'}});
if(tl&&P.code){var cb=btn('<b>\ud83d\udd11</b>Code',function(){
if(P.code.parentNode){P.code.parentNode.removeChild(P.code);cb.className=cb.className.replace(' on','')}
else{tl.parentNode.insertBefore(P.code,tl.nextSibling);cb.className+=' on';var el=document.getElementById('codeIn');if(el){try{el.focus()}catch(e){}}}},'tile');tl.appendChild(cb)}
var go=btn('\u2694 Commencer la partie',openHero,'cta');
if(ti>=0)items.splice(ti,0,go);else items.splice(Math.min(1,items.length),0,go);
set.apply(null,items);top()}
function fixDesc(h){if(!h)return;[].slice.call(h.querySelectorAll('.dim')).forEach(function(d){if(/p\u00e9es et boucliers/.test(d.textContent||''))d.textContent='Agile et rus\u00e9, ma\u00eetre des dagues. \u00c9quip\u00e9 de dagues et de capes.'})}
function openHero(){invOpen=false;heroStep()}
function toggleInv(){invOpen=!invOpen;heroStep(true)}
function heroStep(keep){step='hero';css();var P=pieces(),inv=[];
if(OA&&invOpen){try{OA();inv=[].slice.call(scr.children).filter(function(k){return !(k.querySelector&&k.querySelector('.hrow'))&&!/Menu principal|Retour|\u25c0/.test(k.textContent||'')})}catch(e){inv=[]}}
fixDesc(P.hero);
var hdr=box('<div class="fstep">\u00c9tape 2 sur 3</div><h2>\ud83e\uddd9 Choisis ton h\u00e9ros</h2><div class="dim">Appuie sur \u00ab Arsenal \u00bb pour voir l\u2019inventaire du h\u00e9ros et ce que tu peux acheter.</div>');
var act=document.createElement('div');act.className='fnav';
act.appendChild(btn('\ud83d\udee1 '+(invOpen?'Masquer l\u2019arsenal':'Arsenal'),toggleInv,'fb fa'+(invOpen?' on':'')));act.appendChild(btn('Choisir le th\u00e8me \u25b6',themeStep,'cta'));
var back=document.createElement('div');back.className='fnav';back.appendChild(btn('\ud83c\udfe0 Accueil',homeStep,'fb'));
var items=[hdr];if(P.hero)items.push(P.hero);items.push(act);inv.forEach(function(k){items.push(k)});items.push(back);
set.apply(null,items);if(keep!==true)top()}
function themeStep(){step='theme';css();var P=pieces();if(!P.wrap){return}
var items=[P.wrap];
items.push(nav(homeStep,'\u25c0 Changer de h\u00e9ros',openHero));set.apply(null,items);top()}
title=function(){return homeStep()};
themePick=function(){return step==='hero'?heroStep():themeStep()};
arsenal=function(){if(step==='hero')return heroStep(true);return OA?OA.apply(this,arguments):undefined};
if(typeof startQuiz==='function'){var oq=startQuiz;startQuiz=function(){step='play';return oq.apply(this,arguments)}}
css();
/* tuile du test civique : 253 questions */
function fixCivic(){try{[].slice.call(scr.querySelectorAll('.qzs')).forEach(function(e){var t=e.textContent||'';if(t.indexOf('200 questions')>=0)e.textContent=t.replace('200 questions','253 questions')})}catch(e){}}
try{new MutationObserver(fixCivic).observe(scr,{childList:true})}catch(e){}
/* ---------- envolee de nuages translucides au lancement ---------- */
var CL=[[.90,46,0,1500],[.45,30,150,1250],[.70,52,350,1700],[.20,34,500,1350],[0,26,250,1100],[.55,40,650,1550],[.12,22,800,1200]],BASE=.34;
function bumps(r){return [[0,0,r],[-r*.8,r*.25,r*.7],[r*.85,r*.2,r*.75],[-r*.3,-r*.35,r*.6],[r*.35,-r*.45,r*.55]]}
function drawCloud(c,x,y,r,al){var b=bumps(r),yy,i,mn,mx,h,dy,rr,st=2;c.globalAlpha=al;
for(yy=-Math.ceil(r*1.1);yy<=Math.ceil(r*.7);yy+=st){mn=1e9;mx=-1e9;
for(i=0;i<b.length;i++){dy=yy-b[i][1];rr=b[i][2];if(Math.abs(dy)<=rr){h=Math.sqrt(rr*rr-dy*dy);mn=Math.min(mn,b[i][0]-h);mx=Math.max(mx,b[i][0]+h)}}
if(mx>mn){c.fillStyle=yy>r*.25?'#b8c4f0':yy>-r*.1?'#e4eaff':'#ffffff';c.fillRect(Math.round((x+mn)/2)*2,Math.round((y+yy)/2)*2,Math.max(2,Math.round((mx-mn)/2)*2),st)}}
c.globalAlpha=1}
function sm(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function sweep(){try{if(window.__fc)return;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cv=document.getElementById('cv');if(!cv)return;window.__fc=1;var r=cv.getBoundingClientRect(),o=document.createElement('canvas');
o.width=320;o.height=180;o.style.cssText='position:absolute;left:'+(r.left+window.pageXOffset)+'px;top:'+(r.top+window.pageYOffset)+'px;width:'+r.width+'px;height:'+r.height+'px;image-rendering:pixelated;pointer-events:none;z-index:6;border-radius:12px';
document.body.appendChild(o);var c=o.getContext('2d'),t0=null;c.imageSmoothingEnabled=false;
function fr(ts){if(t0===null)t0=ts;var t=ts-t0,i,q,pp,x,al,fade,alive=false;c.clearRect(0,0,320,180);
for(i=0;i<CL.length;i++){q=CL[i];pp=(t-q[2])/q[3];if(pp<1)alive=true;if(pp<0)continue;pp=Math.min(1,pp);
x=-q[1]*1.8+(320+q[1]*3.6)*pp;
fade=1-sm((x-110)/(210+q[1]*1.4));al=BASE*sm(pp*7)*fade;
if(al>.004)drawCloud(c,x,q[0]*150+14,q[1],al)}
if(!alive||t>6000){if(o.parentNode)o.parentNode.removeChild(o);return}
requestAnimationFrame(fr)}
requestAnimationFrame(fr)}catch(e){}}
function start(cb){setTimeout(cb,250)}
var de=document.documentElement;
function afterIntro(cb){if(de.classList.contains('introgo'))start(cb);
else{try{var mo=new MutationObserver(function(){if(de.classList.contains('introgo')){mo.disconnect();start(cb)}});mo.observe(de,{attributes:true,attributeFilter:['class']})}catch(e){}setTimeout(function(){start(cb)},4500)}}
afterIntro(sweep);
/* ---------- nouveautes (plus recent en premier) ---------- */
var NEWS=[
['1.50.35',['La fenêtre « Nouveautés » décrit maintenant les versions 1.50.32 à 1.50.35.']],
['1.50.34',['Attaque de Noël du lutin plus spectaculaire : le traîneau du Père Noël lance des cadeaux et des boules de Noël qui grossissent en approchant, avec de grosses explosions étoilées.','Nouvelle seconde attaque, une fois sur deux : un assaut de rennes de Noël au premier plan.']],
['1.50.33',['Nouveau héros : le lutin de Noël, plus petit que les autres et armé d’une hache. Il se débloque avec le code NOEL, puis se choisit dans le choix du héros.','Son attaque spéciale : le traîneau du Père Noël fonce et lance des cadeaux qui explosent sur l’ennemi.','Son arsenal : haches et bonnets.']],
['1.50.32',['La page « Qui joue ? » n’affiche plus le héros.','Nouvelle musique épique pendant le choix du héros, de l’arsenal et du thème.']],
['1.50.31',['La fen\u00eatre \u00ab Nouveaut\u00e9s \u00bb d\u00e9crit de nouveau toutes les versions.','La tuile du test civique annonce 253 questions.']],
['1.50.30',['Test civique : 53 questions de mise en situation (harc\u00e8lement, secours, discriminations, travail, vote, justice, la\u00efcit\u00e9\u2026), soit 253 questions au total.']],
['1.50.29',['Attaque \u00e9l\u00e9mentaire du paladin et de la mage : le h\u00e9ros reste sur place, un halo incandescent sort de son arme, puis une boule de lumi\u00e8re part vers l\u2019ennemi.']],
['1.50.28',['Mage : le halo de lumi\u00e8re est plac\u00e9 sur le haut du sceptre dans toutes les images.']],
['1.50.27',['Mage : nouvelle planche de sprites en pixel art.']],
['1.50.26',['Paladin : \u00e9p\u00e9e plus longue.','Marche plus fluide pour les h\u00e9ros.']],
['1.50.25',['Paladin : nouvelle planche de sprites en pixel art, avec une seule \u00e9p\u00e9e visible sur toutes les images.']],
['1.50.24',['Code bonus d\u00e9plac\u00e9 sur la page d\u2019accueil : un bouton \u00ab Code \u00bb, \u00e0 c\u00f4t\u00e9 d\u2019Options, d\u00e9roule le champ de saisie.']],
['1.50.23',['Page du choix du h\u00e9ros all\u00e9g\u00e9e : l\u2019arsenal est cach\u00e9 et s\u2019ouvre avec le bouton \u00ab Arsenal \u00bb, plac\u00e9 \u00e0 c\u00f4t\u00e9 de \u00ab Choisir le th\u00e8me \u00bb.']],
['1.50.22',['Mise \u00e0 jour : un \u00e9cran d\u2019attente bloque le jeu jusqu\u2019\u00e0 la fin de l\u2019installation, puis le jeu red\u00e9marre tout seul.','Nouvelle fen\u00eatre \u00ab Nouveaut\u00e9s \u00bb apr\u00e8s chaque mise \u00e0 jour.']],
['1.50.21',['Image d\u2019intro : la phrase \u00ab Culture g\u00e9n\u00e9rale vid\u00e9oludique \u00bb est retir\u00e9e.','Nuages du lancement plus transparents, qui s\u2019effacent en fondu vers la droite et sortent enti\u00e8rement de l\u2019\u00e9cran.']],
['1.50.20',['Brigand : son saut de vol par attaque le fait atterrir au m\u00eame niveau que l\u2019ennemi.','Le mot \u00ab potion \u00bb affich\u00e9 sur la sc\u00e8ne est plus petit et plus discret.']],
['1.50.19',['Boutons du menu uniformis\u00e9s dans le style pixel art du jeu.','Envol\u00e9e de nuages sur la sc\u00e8ne du h\u00e9ros au lancement.']],
['1.50.18',['Menu en 3 \u00e9tapes : accueil, choix du h\u00e9ros avec son inventaire, puis choix du th\u00e8me.']],
['1.50.17',['Brigand : vol par attaque en deux coups puis saut sur l\u2019ennemi.','Arsenal du brigand : dagues et capes. Le Couteau de feu devient la Dague de feu.']]];
function vcmp(a,b){a=String(a).split('.');b=String(b).split('.');for(var i=0;i<3;i++){var d=(+a[i]||0)-(+b[i]||0);if(d)return d}return 0}
function ver(){try{return String(self.APP_VERSION||'')}catch(e){return ''}}
function esc2(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function modal(inner,id){var o=document.createElement('div');o.className='fov';o.id=id;var b=document.createElement('div');b.className='fbx';b.innerHTML=inner;o.appendChild(b);document.body.appendChild(o);return o}
function showNews(){try{var cur=ver(),last=null,sv,list,html,i,j;if(!cur)return;
try{last=localStorage.getItem('qsv_lastver')}catch(e){}
try{localStorage.setItem('qsv_lastver',cur)}catch(e){}
if(last===cur)return;
if(!last){var old=false;try{old=!!(S&&((S.best|0)>0||(S.gold|0)>0||(S.items&&S.items.length)||(S.unlocked&&S.unlocked.length)))}catch(e){}if(!old)return;last='0.0.0'}
list=NEWS.filter(function(n){return vcmp(n[0],last)>0&&vcmp(n[0],cur)<=0}).slice(0,8);if(!list.length)return;
html='<h2>\u2728 Mise \u00e0 jour install\u00e9e</h2><div class="dim">Version '+esc2(cur)+(last!=='0.0.0'?' (depuis la '+esc2(last)+')':'')+'</div>';
for(i=0;i<list.length;i++){html+='<div class="fv">Version '+esc2(list[i][0])+'</div><ul>';for(j=0;j<list[i][1].length;j++)html+='<li>'+esc2(list[i][1][j])+'</li>';html+='</ul>'}
var o=modal(html,'fnews');var b=btn('\u25b6 Continuer',function(){if(o.parentNode)o.parentNode.removeChild(o)},'cta');o.firstChild.appendChild(b)}catch(e){}}
afterIntro(function(){setTimeout(showNews,500)});
/* ---------- mise a jour : attente obligatoire jusqu'a la fin de l'installation ---------- */
var UPD=null,UT=null,UI=null;
function hideUpd(){if(UI){clearInterval(UI);UI=null}if(UT){clearTimeout(UT);UT=null}if(UPD&&UPD.parentNode)UPD.parentNode.removeChild(UPD);UPD=null}
function showUpd(){if(UPD)return;css();UPD=modal('<h2>\u27f3 Mise \u00e0 jour en cours</h2><div id="fut">Installation de la nouvelle version\u2026 Ne ferme pas le jeu : il red\u00e9marrera tout seul quand ce sera termin\u00e9.</div><div class="fbar"><i></i><i></i><i></i><i></i><i></i></div>','fupd');
var k=0,bars=UPD.querySelectorAll('.fbar i');UI=setInterval(function(){k=(k+1)%(bars.length+1);for(var i=0;i<bars.length;i++)bars[i].className=i<k?'on':''},320);
UT=setTimeout(function(){try{var t=document.getElementById('fut');if(t)t.textContent='L\u2019installation est plus longue que pr\u00e9vu (connexion lente ?). Tu peux attendre encore ou continuer \u00e0 jouer : la mise \u00e0 jour s\u2019appliquera plus tard.';var b=btn('Continuer sans attendre',hideUpd,'cta');UPD.firstChild.appendChild(b)}catch(e){}},45000)}
function track(w){try{if(!w||!navigator.serviceWorker.controller)return;showUpd();
w.addEventListener('statechange',function(){if(w.state==='activating'||w.state==='activated'){var t=document.getElementById('fut');if(t)t.textContent='Installation termin\u00e9e. Red\u00e9marrage du jeu\u2026'}
if(w.state==='redundant')hideUpd()})}catch(e){}}
try{if('serviceWorker' in navigator){navigator.serviceWorker.getRegistration().then(function(reg){if(!reg)return;if(reg.installing)track(reg.installing);reg.addEventListener('updatefound',function(){track(reg.installing)})}).catch(function(){})}}catch(e){}
})();
