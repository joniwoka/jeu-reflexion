/* v1.39.4 : code cache permanent INFINITY (toutes les armes, accessoires et gants pour une quete) */
(function(){
var ALL=WPN.concat(ARM,SCP,TUN,['am1','am2','gl1']),SL=[['sw',WPN],['sh',ARM],['sc',SCP],['tu',TUN]];
function grant(){ALL.forEach(function(id){if(!ownd(id))S.owned.push(id)})}
function infOn(){if(S.infB){grant();ACT();save();return{ok:true,m:'∞ Infinity est déjà actif : l’équipement a été complété (gants de valeur inclus) jusqu’à la fin de ta prochaine quête.'}}
S.infB={o:S.owned.slice(),e:JSON.parse(JSON.stringify(S.eq))};grant();
SL.forEach(function(p){S.eq[p[0]]=p[1][p[1].length-1]});ACT();save();
return{ok:true,m:'∞ Code Infinity accepté : toutes les armes, boucliers, sceptres, tuniques, accessoires et les gants de valeur sont à toi jusqu’à la fin de ta prochaine quête. Choisis ton équipement dans l’Arsenal.'}}
function infOff(){var b=S.infB;if(!b)return;var keep=[];if(run&&run.bossDone){var l=S.hero==='mage'?'sc2':'sw2';if(b.o.indexOf(l)<0)keep.push(l)}
S.owned=S.owned.filter(function(id){return b.o.indexOf(id)>=0||keep.indexOf(id)>=0});S.eq=b.e||{};
SL.forEach(function(p){if(!S.eq[p[0]]||!ownd(S.eq[p[0]]))S.eq[p[0]]=lastOwned(p[1])});S.infB=null;ACT();save()}
var orc13=redeemCode;
redeemCode=function(raw){var c=String(raw||'').trim().toUpperCase().split(' ').join('');if(c==='INFINITY')return infOn();return orc13(raw)};
var oe13=end;end=function(){oe13();infOff()};
var oa13=abandonRun;abandonRun=function(){var r=run;oa13();if(r&&r.over)infOff()};
var oh13=hud;hud=function(e){oh13(e);var g=document.querySelector('#hud .gold');if(g&&S.infB)g.textContent+=' ∞'};
if(S.infB){try{grant();ACT();save()}catch(e){}}
})();
/* v1.49.14 : plus de notion fille/garcon dans le choix du heros : les mots « Garçon. » et « Fille. » en tete des descriptions sont retires */
(function(){var RX=/^\s*(Garçon|Garcon|Fille)\s*[.:]\s*/i;
function clean(root){try{var ds=root.querySelectorAll('.dim'),i,n,t;for(i=0;i<ds.length;i++){n=ds[i].firstChild;if(n&&n.nodeType===3&&RX.test(n.nodeValue)){t=n.nodeValue.replace(RX,'');n.nodeValue=t.charAt(0).toUpperCase()+t.slice(1)}}}catch(e){}}
try{new MutationObserver(function(){clean(scr)}).observe(scr,{childList:true,subtree:true})}catch(e){}
clean(scr)})();
/* v1.49.15 : ecran d'accueil : le sous-titre « Culture générale vidéoludique » est supprime (le titre reste) */
try{TXH=TXH||{t:pixText('QUÊTE DU SAVOIR',14,'#ffd830','#4a1800')};TXH.s=mkc(1,1)}catch(e){}
/* v1.49.16 : theme doux du menu sans percussion : l'intensite est plafonnee sous le seuil de la grosse caisse (0,25), decouvert par les tests */
try{TRK.title.sp.sec.forEach(function(s){if(s.int>.24)s.int=.24})}catch(e){}
/* v1.49.23 : code INFINITY : +2 coeurs et charge maximale a 1 seule barre (le sort est pret des la 1re bonne reponse) pendant la quete */
(function(){
var cm0=typeof chMax==='function'?chMax:function(){return 4};
try{chMax=function(){return S.infB?1:cm0.apply(this,arguments)}}catch(e){}
var oh0=typeof hearts==='function'?hearts:null;
if(oh0)try{hearts=function(){try{return oh0.apply(this,arguments)}catch(e){var h=Math.max(run.hp,0),m=Math.max(run.maxhp||0,h);return '♥'.repeat(h)+'♡'.repeat(Math.max(0,m-h))}}}catch(e){}
var oask=ask;
ask=function(){if(S.infB&&run&&!run.infBonus){run.infBonus=1;run.hp+=2;run.maxhp=Math.max(run.maxhp||0,run.hp);try{hud(prog())}catch(e){}}return oask.apply(this,arguments)};
})();
/* v1.49.23 : la baisse de vie de l'ennemi n'apparait qu'au moment de l'impact (coup du heros ou magie), pas au moment de la reponse */
(function(){
var L={en:null,kind:null,v:1,hold:null,t:0};
function sync(){
if(typeof ehp!=='number'||typeof run==='undefined'||!run||mode!=='quiz'){L.hold=null;L.en=null;return}
var en=run.boss?'boss':run.en;
if(L.hold!==null){
if(L.en!==en||L.kind!==kind){L.hold=null;L.en=en;L.kind=kind;L.v=ehp;return}
if(ehp<L.v-1e-6)L.hold=Math.min(L.hold,ehp);
if(eflash>0||edead||Date.now()-L.t>900){ehp=L.hold;L.hold=null;L.v=ehp;return}
ehp=L.v;return}
if(L.en===en&&L.kind===kind&&ehp<L.v-1e-6&&!edead&&eflash<=0){L.hold=ehp;ehp=L.v;L.t=Date.now();return}
L.en=en;L.kind=kind;L.v=ehp}
var osc13=window.scene;
if(typeof osc13==='function')window.scene=function(){try{sync()}catch(e){}return osc13.apply(this,arguments)};
var oask2=ask;
ask=function(){L.hold=null;L.en=null;return oask2.apply(this,arguments)};
})();
