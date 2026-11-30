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
