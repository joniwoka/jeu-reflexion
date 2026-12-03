/* v1.50.12 : menu principal : les themes en avant. Les themes de la page « Choisis ta quete » deviennent de grandes tuiles (icone + nom + nombre de questions) directement dans le menu principal ; Arsenal, Musique, Galerie, Options restent en petites tuiles. Les boutons d'origine sont reutilises tels quels (aucune liste de themes en dur). v1.50.1 : le choix du heros (Paladin / Mage) reste dans le menu principal. v1.50.2 : le code CIVIC (test civique cache) charge civic.js a la demande et lance le test. v1.50.3 : le choix du heros est au-dessus des themes ; pour le joueur « test », le seul theme affiche est le test civique (plus besoin du code). v1.50.4 : le test civique compte 200 questions (civic.js puis civic2.js, charges l'un apres l'autre) et se joue en series de 40 questions. v1.50.6 : joueur « test » : plus de saisie de code (zone masquee et codes refuses) et 8 coeurs en debut de partie. v1.50.7 : 8 coeurs aussi a la 1re question (methode INFINITY). v1.50.8 : 8 coeurs pleins a la 1re image. v1.50.9 : les 8 coeurs pleins sont imposes a CHAQUE image tant que le joueur n'a pas encore repondu a une question. v1.50.10 : pas de boss (dragon) dans l'epreuve civique, pour tous les joueurs : le declencheur du boss (run.bossAt) est neutralise a chaque image tant que le theme est « civic ». v1.50.11 : epreuve civique : pas de mage noir non plus (dark.js n'en fait pas apparaitre apres un mage noir : on declare toujours que le dernier etait un mage noir) ; potion de guerison (+1 coeur, bue aussitot) avec 1 chance sur 10 quand un monstre est battu et que le heros n'a pas tous ses coeurs. Un monstre tue par un sort ou une fuite ne compte pas dans les questions posees : run.asked ne monte qu'au clic sur une reponse (ux.js). v1.50.12 : nouvelle tuile « Francais (CM1 · CM2) » pour tous les joueurs sauf « test » : q_fr.js (100 questions) est charge a la demande, puis le theme « fr » demarre avec les regles normales (15 bonnes reponses). */
(function(){
var COL=['#4f8cff','#3fbf7f','#e0a030','#d0605a','#9a70e0','#40b8c8','#e07ab0','#8aa0b8'],tpOrig=null;
function css(){if(document.getElementById('qzcss'))return;var s=document.createElement('style');s.id='qzcss';
s.textContent='.qzh{margin:14px 2px 0;font-size:17px;font-weight:700;color:#ffd24a}.qzp{margin:2px 2px 0;font-size:13px;color:#9aa6c4}.qz{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}.qz>button.win{margin:0;min-height:112px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;padding:10px 8px;border-top:4px solid var(--qc,#4f8cff);background:linear-gradient(180deg,#232a42,#1b2030)}.qz>button.win:active{background:#2b3552}.qz>button.win:last-child:nth-child(odd){grid-column:1/-1;min-height:84px;flex-direction:row;gap:14px}.qzi{font-size:38px;line-height:1}.qzn{font-size:16px;font-weight:700;color:#fff}.qzs{font-size:12px;color:#9aa6c4}';
document.head.appendChild(s)}
function plain(h){return String(h||'').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()}
function isUtil(t){return /Menu principal|Retour|◀/.test(t)}
function parts(b){var h=String(b.innerHTML||''),m=/<span[^>]*class=['"]?dim['"]?[^>]*>([\s\S]*?)<\/span>/.exec(h),sub=m?plain(m[1]).replace(/^\(|\)$/g,''):'',t=plain(m?h.replace(m[0],''):h),mm=/^(\S+)\s+([\s\S]+)$/.exec(t),icon='📚',name=t;
if(mm&&!/[A-Za-zÀ-ÿ0-9]/.test(mm[1])){icon=mm[1];name=mm[2]}
return{icon:icon,name:name,sub:sub}}
function tile(b,i){var p=parts(b);b.innerHTML='';b.className='win qzt';b.style.setProperty('--qc',COL[i%COL.length]);
[['qzi',p.icon],['qzn',p.name],p.sub?['qzs',p.sub]:null].forEach(function(x){if(!x)return;var s=document.createElement('span');s.className=x[0];s.textContent=x[1];b.appendChild(s)});return b}
function collect(){if(typeof tpOrig!=='function')return null;tpOrig();
var kids=[].slice.call(scr.children||[]),btns=kids.filter(function(e){return e.tagName==='BUTTON'&&!isUtil(plain(e.innerHTML))}),ci=scr.querySelector('#codeIn'),
hero=kids.filter(function(e){return e.tagName!=='BUTTON'&&String(e.innerHTML||'').indexOf('Ton héros')>=0})[0]||null;
return{btns:btns,code:ci?ci.parentNode:null,hero:hero}}
/* ---------- joueur « test » : seul le test civique est propose, pas de code, 8 coeurs ---------- */
function curName(){try{var p=window.QPROF&&window.QPROF.current&&window.QPROF.current();return String((p&&p.name)||'').trim().toLowerCase()}catch(e){return ''}}
function isTest(){return curName()==='test'}
function civicTile(){return btn('🇫🇷 Test civique <span class="dim">(200 questions · séries de 40)</span>',loadCivic,'menu')}
/* ---------- theme Francais (CM1 · CM2) : q_fr.js charge a la demande ; la tuile n'existe que si le registre des themes (QB) existe ---------- */
function frReady(){return typeof QB!=='undefined'&&QB.fr&&QB.fr.length>=90}
function loadFr(){if(frReady()){pickBank('fr');return}
var s=document.createElement('script');s.src='q_fr.js?v='+(self.APP_VERSION||'0');s.onload=function(){setTimeout(function(){pickBank('fr')},0)};s.onerror=function(){try{alert('Questions de français indisponibles : connecte-toi une première fois à Internet.')}catch(e){}};document.head.appendChild(s)}
function frTile(){return btn('📖 Français <span class="dim">(CM1 · CM2 · 100 questions)</span>',loadFr,'menu')}
function decorate(Q){if(!Q||!Q.btns.length)return;
var start=[].slice.call(scr.children||[]).filter(function(e){return e.tagName==='BUTTON'&&/Commencer|Nouvelle qu/i.test(plain(e.innerHTML))})[0];if(!start)return;
var btns=isTest()?[civicTile()]:Q.btns;
if(!isTest()&&typeof QB!=='undefined')btns=btns.concat([frTile()]);
var wrap=document.createElement('div'),h=document.createElement('div'),p=document.createElement('div'),g=document.createElement('div');
wrap.className='qzw';h.className='qzh';h.textContent='📚 Choisis ton thème';p.className='qzp';p.textContent='Chaque bonne réponse te fait avancer dans la quête.';g.className='qz';
btns.forEach(function(b,i){g.appendChild(tile(b,i))});wrap.appendChild(h);wrap.appendChild(p);wrap.appendChild(g);scr.replaceChild(wrap,start);
if(Q.hero)scr.insertBefore(Q.hero,wrap);
if(Q.code&&!isTest()){var q=scr.querySelector('.qprof');if(q)scr.insertBefore(Q.code,q);else scr.appendChild(Q.code)}}
/* ---------- test civique cache (code CIVIC ou joueur « test ») : civic.js puis civic2.js, charges a la demande ---------- */
var CIVIC_FILES=['civic.js','civic2.js'];
function civicReady(){return typeof QB!=='undefined'&&QB.civic&&QB.civic.length>=200}
function startCivic(){setTimeout(function(){pickBank('civic')},300)}
function loadCivic(){if(civicReady()){startCivic();return}
var i=0;(function nxt(){if(i>=CIVIC_FILES.length){startCivic();return}
var s=document.createElement('script');s.src=CIVIC_FILES[i++]+'?v='+(self.APP_VERSION||'0');s.onload=nxt;s.onerror=function(){try{alert('Test civique indisponible : connecte-toi une première fois à Internet.')}catch(e){}};document.head.appendChild(s)})()}
function hookCivic(){if(typeof redeemCode!=='function')return;var orc=redeemCode;
redeemCode=function(raw){if(isTest())return{ok:false,m:'Les codes sont désactivés pour ce joueur.'};var c=String(raw||'').trim().toUpperCase().replace(/\s+/g,'');if(c==='CIVIC'){loadCivic();return{ok:true,m:'🇫🇷 Test civique : 200 questions du livret du citoyen, séries de 40. Chargement…'}}return orc.apply(this,arguments)}}
function give8(){if(isTest()&&typeof run!=='undefined'&&run&&!run.hp8){run.hp8=1;run.hp=Math.max(run.hp||0,8);run.maxhp=Math.max(run.maxhp||0,8)}}
/* epreuve civique : jamais de boss (le dragon se declenche quand run.reg atteint run.bossAt ; -1 = pas de boss) */
function civ(){return typeof curBank!=='undefined'&&curBank==='civic'&&typeof run!=='undefined'&&run&&!run.over}
function noBoss(){try{if(civ()&&!run.boss)run.bossAt=-1}catch(e){}}
/* epreuve civique : jamais de mage noir (dark.js n'en fait pas apparaitre juste apres un mage noir : on declare que le dernier en etait un) */
function noDarkBefore(){try{if(civ())run.lastDark=true}catch(e){}}
function noDarkAfter(){try{if(civ()&&run.en&&run.en.kind==='darkmage'){run.en={kind:'wolf',hp:2,max:2};run.lastDark=false}}catch(e){}}
/* epreuve civique : 1 monstre battu sur 10 laisse une potion de guerison (+1 coeur, bue aussitot) si le heros n'a pas tous ses coeurs ; pas de double potion avec celle de game.js (35 % sous 4 coeurs) */
function potion(boss){try{if(!civ()||boss||run.boss)return;
var p=run.potions||0;if(p>(run.potKill||0)){run.potKill=p;return}
var cap=Math.max(run.maxhp||0,4);if(!(run.hp>0&&run.hp<cap))return;if(!(Math.random()<0.1))return;
run.hp++;run.potions=p+1;run.potKill=run.potions;
try{sfxx('heal')}catch(e){}
try{fl.push({t:'+1 ♥',x:50,y:60,c:'#60ff90',life:60})}catch(e){}
try{var inf=scr.firstChild;if(inf&&typeof inf.innerHTML==='string')inf.innerHTML+="<br><span style='color:#80ff9a'>🧪 Le monstre laisse une potion de guérison : +1 ♥ (bue aussitôt)</span>"}catch(e){}
try{hud(prog())}catch(e){}}catch(e){}}
function hookStart(){if(typeof startQuiz==='function'){var osq=startQuiz;
startQuiz=function(){var r=osq.apply(this,arguments);try{give8()}catch(e){}noBoss();return r}}
if(typeof ask==='function'){var oas=ask;
ask=function(){try{give8()}catch(e){}noBoss();return oas.apply(this,arguments)}}
if(typeof next==='function'){var onx=next;
next=function(){noBoss();return onx.apply(this,arguments)}}
if(typeof spawn==='function'){var osp=spawn;
spawn=function(){noDarkBefore();var r=osp.apply(this,arguments);noDarkAfter();return r}}
if(typeof killFx==='function'){var okf=killFx;
killFx=function(b){var r=okf.apply(this,arguments);potion(b);return r}}}
/* a CHAQUE image tant qu'aucune reponse n'a ete donnee (run.asked, compte par ux.js au clic sur une reponse) : 8 coeurs pleins. Aucun degat n'est possible avant la 1re reponse, donc rien n'est annule. */
function hookScene(){var osc=window.scene;if(typeof osc!=='function')return;
window.scene=function(){try{noBoss();if(isTest()&&typeof run!=='undefined'&&run&&!run.over&&!(run.asked>0)){run.hp=Math.max(run.hp||0,8);run.maxhp=Math.max(run.maxhp||0,8)}}catch(e){}return osc.apply(this,arguments)}}
window.addEventListener('load',function(){try{hookCivic()}catch(e){}try{hookStart()}catch(e){}try{hookScene()}catch(e){}try{css();
if(typeof themePick==='function'&&typeof title==='function'){tpOrig=themePick;var ot=title;
title=function(){var Q=null;try{Q=collect()}catch(e){}var r=ot.apply(this,arguments);try{decorate(Q)}catch(e){}return r};
themePick=function(){return title()}}}catch(e){}});
})();
