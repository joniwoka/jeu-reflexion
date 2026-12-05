/* v1.50.21 : menu en 3 etapes. 1) Accueil : Commencer, Musique, Galerie, Options (+ joueur). 2) Choix du heros avec, juste dessous, son inventaire / ce qu'il peut acheter (l'Arsenal), bouton Accueil en bas a gauche. 3) Choix du theme (+ code bonus). v1.50.19 : boutons du menu uniformises dans le style pixel art du jeu. v1.50.21 : nuages du lancement plus transparents, qui s'effacent en fondu en allant vers la droite et sortent entierement de l'ecran avant la fin de l'animation (plus de disparition brusque). Aucune regle de jeu n'est modifiee. Si un element attendu est introuvable, l'ancien ecran reste affiche. */
(function(){
if(window.__flow||typeof title!=='function'||typeof scr==='undefined')return;window.__flow=1;
var TT=title,OA=(typeof arsenal==='function')?arsenal:null,step='home';
var FR='0 -3px 0 #e8e8f4,0 3px 0 #e8e8f4,-3px 0 0 #e8e8f4,3px 0 0 #e8e8f4',FRD='0 -3px 0 #8a96c8,0 3px 0 #8a96c8,-3px 0 0 #8a96c8,3px 0 0 #8a96c8';
function css(){if(document.getElementById('flowcss'))return;var s=document.createElement('style');s.id='flowcss';
s.textContent='.fstep{font-size:12px;color:#9aa6c4;margin-bottom:2px}.fnav{display:flex;justify-content:space-between;align-items:stretch;gap:16px;margin:18px 4px 6px}.fnav button.win{margin:0;width:auto;text-align:center}.fnav button.fb{flex:0 0 40%}.fnav button.cta{flex:1}'
+'.tiles.f3{grid-template-columns:repeat(3,1fr);gap:14px;margin:14px 4px 6px}'
+'button.win.cta,.fnav button.win,.tiles button.win.tile{border:0;border-radius:0;color:#fff;font-weight:700;letter-spacing:.4px;text-shadow:2px 2px 0 #0c0c24;transition:none}'
+'button.win.cta{display:flex;align-items:center;justify-content:center;text-align:center;min-height:58px;margin:14px 4px 8px;width:calc(100% - 8px);font-size:17px;background:#27408f;box-shadow:'+FR+',0 7px 0 0 #0c0c24,inset 0 -4px 0 rgba(0,0,0,.3),inset 0 4px 0 rgba(255,255,255,.14)}'
+'button.win.cta:active{transform:translateY(3px);background:#27408f;box-shadow:'+FR+',0 4px 0 0 #0c0c24,inset 0 -4px 0 rgba(0,0,0,.3)}'
+'.fnav button.win{min-height:56px;font-size:15px}.fnav button.cta{margin:0;width:auto}'
+'.fnav button.fb,.tiles button.win.tile{background:#10142a;color:#e8e8f4;box-shadow:'+FRD+',0 7px 0 0 #0c0c24;font-size:14px}'
+'.fnav button.fb{display:flex;align-items:center}'
+'.fnav button.fb:active,.tiles button.win.tile:active{transform:translateY(3px);background:#1b2348;box-shadow:'+FRD+',0 4px 0 0 #0c0c24}'
+'.tiles button.win.tile{min-height:72px;padding:8px 2px}.tiles button.win.tile b{text-shadow:none}'
+'.fnav button.win::before,button.win.cta::before{content:none}';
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
function homeStep(){step='home';css();var P=pieces(),items=P.rest,ti=-1,i;
items.forEach(function(k,j){if(isCls(k,'tiles')){ti=j;
[].slice.call(k.querySelectorAll('button')).forEach(function(b){if(/Arsenal|Accueil/.test(b.textContent||''))b.parentNode.removeChild(b)});
k.className+=' f3'}});
var go=btn('\u2694 Commencer la partie',heroStep,'cta');
if(ti>=0)items.splice(ti,0,go);else items.splice(Math.min(1,items.length),0,go);
set.apply(null,items);top()}
function fixDesc(h){if(!h)return;[].slice.call(h.querySelectorAll('.dim')).forEach(function(d){if(/p\u00e9es et boucliers/.test(d.textContent||''))d.textContent='Agile et rus\u00e9, ma\u00eetre des dagues. \u00c9quip\u00e9 de dagues et de capes.'})}
function heroStep(){step='hero';css();var P=pieces(),inv=[];
if(OA){try{OA();inv=[].slice.call(scr.children).filter(function(k){return !(k.querySelector&&k.querySelector('.hrow'))&&!/Menu principal|Retour|\u25c0/.test(k.textContent||'')})}catch(e){inv=[]}}
fixDesc(P.hero);
var hdr=box('<div class="fstep">\u00c9tape 2 sur 3</div><h2>\ud83e\uddd9 Choisis ton h\u00e9ros</h2><div class="dim">Son inventaire et ce que tu peux acheter s\u2019affichent juste en dessous.</div>');
var items=[hdr];if(P.hero)items.push(P.hero);inv.forEach(function(k){items.push(k)});
items.push(nav(homeStep,'Choisir le th\u00e8me \u25b6',themeStep));set.apply(null,items);top()}
function themeStep(){step='theme';css();var P=pieces();if(!P.wrap){return}
var items=[P.wrap];if(P.code)items.push(P.code);
items.push(nav(homeStep,'\u25c0 Changer de h\u00e9ros',heroStep));set.apply(null,items);top()}
title=function(){return homeStep()};
themePick=function(){return step==='hero'?heroStep():themeStep()};
arsenal=function(){if(step==='hero')return heroStep();return OA?OA.apply(this,arguments):undefined};
if(typeof startQuiz==='function'){var oq=startQuiz;startQuiz=function(){step='play';return oq.apply(this,arguments)}}
css();
/* ---------- envolee de nuages translucides au lancement ---------- */
/* [hauteur 0..1, rayon, depart (ms), duree de traversee (ms)] : chaque nuage traverse tout l'ecran, de hors-champ a hors-champ */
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
function start(){setTimeout(sweep,250)}
var de=document.documentElement;
if(de.classList.contains('introgo'))start();
else{try{var mo=new MutationObserver(function(){if(de.classList.contains('introgo')){mo.disconnect();start()}});mo.observe(de,{attributes:true,attributeFilter:['class']})}catch(e){}setTimeout(function(){start()},4500)}
})();
