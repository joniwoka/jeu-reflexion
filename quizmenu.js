/* v1.50.13 : menu principal (tuiles des themes, choix du heros, joueur « test » = test civique seul sans code et avec 8 coeurs, epreuve civique sans boss ni mage noir avec potions, theme Francais a la demande). v1.50.13 : encadres du choix du joueur en pixel art (cadre carre a coins crantes, ombre dure, aucun arrondi) et tete avatar pixel art propre a chaque joueur, calculee a partir du pseudo (le meme pseudo a toujours la meme tete). */
(function(){
var COL=['#4f8cff','#3fbf7f','#e0a030','#d0605a','#9a70e0','#40b8c8','#e07ab0','#8aa0b8'],tpOrig=null;
function css(){if(document.getElementById('qzcss'))return;var s=document.createElement('style');s.id='qzcss';
s.textContent='.qzh{margin:14px 2px 0;font-size:17px;font-weight:700;color:#ffd24a}.qzp{margin:2px 2px 0;font-size:13px;color:#9aa6c4}.qz{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}.qz>button.win{margin:0;min-height:112px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;padding:10px 8px;border-top:4px solid var(--qc,#4f8cff);background:linear-gradient(180deg,#232a42,#1b2030)}.qz>button.win:active{background:#2b3552}.qz>button.win:last-child:nth-child(odd){grid-column:1/-1;min-height:84px;flex-direction:row;gap:14px}.qzi{font-size:38px;line-height:1}.qzn{font-size:16px;font-weight:700;color:#fff}.qzs{font-size:12px;color:#9aa6c4}';
s.textContent+='.qprow{gap:14px;margin-top:14px}.qprow>button.win:first-child{display:flex;align-items:center;gap:12px;margin:0;padding:8px 12px;min-height:64px;border:0;border-radius:0;background:#27408f;color:#fff;font-weight:700;letter-spacing:.4px;text-shadow:2px 2px 0 #0c0c24;box-shadow:0 -3px 0 #e8e8f4,0 3px 0 #e8e8f4,-3px 0 0 #e8e8f4,3px 0 0 #e8e8f4,0 7px 0 0 #0c0c24,inset 0 -4px 0 rgba(0,0,0,.3),inset 0 4px 0 rgba(255,255,255,.14)}.qprow>button.win:first-child:active{transform:translateY(3px);box-shadow:0 -3px 0 #e8e8f4,0 3px 0 #e8e8f4,-3px 0 0 #e8e8f4,3px 0 0 #e8e8f4,0 4px 0 0 #0c0c24,inset 0 -4px 0 rgba(0,0,0,.3)}.qprow>button.win:last-child{margin:0;min-height:64px;border:0;border-radius:0;background:#10142a;color:#e8e8f4;box-shadow:0 -3px 0 #8a96c8,0 3px 0 #8a96c8,-3px 0 0 #8a96c8,3px 0 0 #8a96c8,0 7px 0 0 #0c0c24}button.win.qpnew{margin:16px 4px 0;width:calc(100% - 8px);border:0;border-radius:0;background:#10142a;color:#c8d0f0;box-shadow:0 -3px 0 #5a6490,0 3px 0 #5a6490,-3px 0 0 #5a6490,3px 0 0 #5a6490}button.win.qprof{display:flex;align-items:center;gap:10px;margin:16px 4px 8px;width:calc(100% - 8px);border:0;border-radius:0;background:#1b2348;font-weight:700;text-shadow:2px 2px 0 #0c0c24;box-shadow:0 -3px 0 #e8e8f4,0 3px 0 #e8e8f4,-3px 0 0 #e8e8f4,3px 0 0 #e8e8f4,0 7px 0 0 #0c0c24}button.win.qprof::before,button.win.qpnew::before{content:none}.qav{flex:none;width:44px;height:44px;image-rendering:pixelated;box-shadow:0 0 0 3px #0c0c24}button.win.qprof .qav{width:30px;height:30px;box-shadow:0 0 0 2px #0c0c24}.qtx{flex:1;min-width:0;text-align:left}.qtx .dim{font-size:12px;color:#c8d8ff;text-shadow:none}';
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
/* ---------- tete avatar pixel art (14x14) calculee a partir du pseudo : meme pseudo = meme tete ---------- */
var AV_SK=['#f8d0a8','#f0b890','#d89868','#b87848','#8a5430','#f4c8c0'],AV_HR=['#20140c','#4a2c14','#8a4a1c','#d8a838','#c03030','#3058b8','#38985c','#9898a8','#7a3898','#e8e0d0'],AV_OUT='#0c0c24';
function hsh(s){var h=5381,i;s=String(s||'').trim().toLowerCase();for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return h>>>0}
function avatarSVG(name){var h=hsh(name),P={},x,y,k,skin=AV_SK[h%AV_SK.length],hair=AV_HR[(h>>>3)%AV_HR.length],bg=COL[(h>>>6)%COL.length],shirt=COL[((h>>>6)+3+(h>>>20)%4)%COL.length],st=(h>>>9)%5,mo=(h>>>12)%3,ey=(h>>>14)%3,gl=((h>>>16)%4)===0;
function set(a,b,c){P[a+','+b]=c}
function row(a,b,yy,c){var i;for(i=a;i<=b;i++)set(i,yy,c)}
for(y=3;y<=11;y++)row(3,10,y,skin);set(3,3,null);set(10,3,null);set(3,11,null);set(10,11,null);
row(2,11,12,shirt);row(2,11,13,shirt);row(6,7,12,skin);
if(st===0){row(4,9,2,hair);row(3,10,3,hair);set(3,4,hair);set(10,4,hair)}
else if(st===1){row(4,9,2,hair);row(3,10,3,hair);for(y=3;y<=9;y++){set(2,y,hair);set(11,y,hair)}for(y=4;y<=9;y++){set(3,y,hair);set(10,y,hair)}}
else if(st===2){set(4,1,hair);set(6,1,hair);set(8,1,hair);row(3,10,2,hair);row(3,10,3,hair)}
else if(st===3){row(3,10,2,shirt);row(3,10,3,shirt);row(2,11,4,shirt)}
else{row(4,9,1,hair);row(3,10,2,hair);row(2,11,3,hair);for(y=4;y<=7;y++){set(2,y,hair);set(11,y,hair)}set(3,4,hair);set(10,4,hair)}
set(5,6,AV_OUT);set(8,6,AV_OUT);
if(ey===1){set(5,7,AV_OUT);set(8,7,AV_OUT)}else if(ey===2){set(5,5,hair);set(8,5,hair)}
if(gl){set(4,5,AV_OUT);set(5,5,AV_OUT);set(4,6,AV_OUT);set(4,7,AV_OUT);set(5,7,AV_OUT);set(8,5,AV_OUT);set(9,5,AV_OUT);set(9,6,AV_OUT);set(8,7,AV_OUT);set(9,7,AV_OUT);set(6,6,AV_OUT);set(7,6,AV_OUT)}
if(mo===0){row(6,7,9,'#a03030');set(5,8,'#a03030');set(8,8,'#a03030')}else if(mo===1){row(6,7,9,'#a03030')}else{row(6,7,9,'#a03030');row(6,7,10,'#601818')}
var O={};for(k in P){if(!P[k])continue;var q=k.split(','),a=+q[0],b=+q[1];[[a+1,b],[a-1,b],[a,b+1],[a,b-1]].forEach(function(n){var kk=n[0]+','+n[1];if(!P[kk]&&n[0]>=0&&n[1]>=0&&n[0]<14&&n[1]<14)O[kk]=1})}
for(k in O)P[k]=AV_OUT;
var s="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14' shape-rendering='crispEdges'><rect width='14' height='14' fill='"+bg+"'/>";
for(y=0;y<14;y++){x=0;while(x<14){var c=P[x+','+y];if(!c){x++;continue}var e=x;while(e+1<14&&P[(e+1)+','+y]===c)e++;s+="<rect x='"+x+"' y='"+y+"' width='"+(e-x+1)+"' height='1' fill='"+c+"'/>";x=e+1}}
return s+'</svg>'}
function avatarURI(name){return 'data:image/svg+xml,'+encodeURIComponent(avatarSVG(name))}
function avatarImg(name,sz){return '<img class="qav" alt="" width="'+sz+'" height="'+sz+'" src="'+avatarURI(name)+'">'}
function hasCls(n,c){return (' '+String(n&&n.className||'')+' ').indexOf(' '+c+' ')>=0}
function decoratePlayers(){try{
var kids=[].slice.call(scr.children||[]),pl=(window.QPROF&&window.QPROF.list&&window.QPROF.list())||[],cur=window.QPROF&&window.QPROF.current&&window.QPROF.current(),i=0;
kids.forEach(function(r){
if(hasCls(r,'qprow')){var p=pl[i++],b=r.children&&r.children[0];if(p&&b&&!hasCls(b,'qavd')){b.innerHTML=avatarImg(p.name,44)+'<span class="qtx">'+b.innerHTML+'</span>';b.className=String(b.className||'')+' qavd'}}
else if(hasCls(r,'qprof')&&cur&&!hasCls(r,'qavd')){r.innerHTML=avatarImg(cur.name,30)+'<span class="qtx">'+String(r.innerHTML||'').replace(/^\s*👤\s*/,'')+'</span>';r.className=String(r.className||'')+' qavd'}})}catch(e){}}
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
window.addEventListener('load',function(){try{if(typeof MutationObserver==='function'&&typeof scr!=='undefined')new MutationObserver(function(){decoratePlayers()}).observe(scr,{childList:true})}catch(e){}try{hookCivic()}catch(e){}try{hookStart()}catch(e){}try{hookScene()}catch(e){}try{css();
if(typeof themePick==='function'&&typeof title==='function'){tpOrig=themePick;var ot=title;
title=function(){var Q=null;try{Q=collect()}catch(e){}var r=ot.apply(this,arguments);try{decorate(Q)}catch(e){}decoratePlayers();return r};
themePick=function(){return title()}}}catch(e){}});
})();
