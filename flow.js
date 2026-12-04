/* v1.50.18 : menu en 3 etapes. 1) Accueil : Commencer, Musique, Galerie, Options (+ joueur). 2) Choix du heros avec, juste dessous, son inventaire / ce qu'il peut acheter (l'Arsenal), bouton Accueil en bas a gauche. 3) Choix du theme (+ code bonus). Aucune regle de jeu n'est modifiee : on reutilise les ecrans existants et on ne fait que les repartir sur 3 pages. Si un element attendu est introuvable, l'ancien ecran reste affiche. */
(function(){
if(window.__flow||typeof title!=='function'||typeof scr==='undefined')return;window.__flow=1;
var TT=title,OA=(typeof arsenal==='function')?arsenal:null,step='home';
function css(){if(document.getElementById('flowcss'))return;var s=document.createElement('style');s.id='flowcss';
s.textContent='.fstep{font-size:12px;color:#9aa6c4;margin-bottom:2px}.fnav{display:flex;justify-content:space-between;align-items:stretch;gap:10px;margin-top:16px}.fnav button.win{margin:0;min-height:52px;width:auto;text-align:center}.fnav button.win::before{content:none}.fnav button.fb{flex:0 0 38%;text-align:left}.fnav button.cta{flex:1}.tiles.f3{grid-template-columns:repeat(3,1fr)}';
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
})();
