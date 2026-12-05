/* v1.50.20 : vol par attaque : le brigand atterrit maintenant AU MEME NIVEAU que l'ennemi (sur le sol, dans l'ennemi), et non plus au-dessus ; le mot « potion » affiche sur la scene est plus petit et d'une couleur plus discrete mais lisible. v1.50.17 : (a) le vol par attaque devient : approche, un coup par dague (2 coups), PUIS saut sur l'ennemi et vol ; (b) Arsenal du brigand : epees -> dagues, boucliers -> capes (noms, descriptions et icones pixel art au format des autres objets) ; (c) le Couteau de feu devient la Dague de feu, avec une icone au meme format que les armes. v1.50.16 : brigand : (1) un halo de lumiere par couteau ; (2) le sort elementaire du brigand est remplace par le « vol par attaque » : potion (1 cas sur 5), 100 pieces d'or (3 sur 5) ou Dague de feu (1 sur 5) ; (3) la Dague de feu, rangee dans l'Arsenal, permet une fois par quete de declencher au choix le vol par attaque ou le sort de feu, sans toucher a la charge. Seul le heros « rogue » est concerne. */
(function(){
var BLD={0:[25,28],1:[25,28],2:[27,28],3:[26,28],4:[27,28],5:[20,8],6:[42,29],7:[40,30]};
var KN={0:[[39,37]],1:[[23,34]],2:[[28,34]],3:[[24,33]],4:[[30,34]],5:[[12,5],[38,34]],6:[[49,23],[16,31]],7:[[49,23],[16,31]]};
var TK=56,END=100,ST=null,HL=null,inD=0,odh=null,POT=0,KFD='Butin du vol par attaque du brigand. Une fois par quête, elle déclenche au choix le vol par attaque ou le sort de feu.';
function rogue(){try{return S.hero==='rogue'}catch(e){return false}}
function frameOf(st){var pose=st.pose||'idle',t=st.t||0,p=st.p||0,fr=5,rot=0;
if(pose==='walk')fr=1+(Math.floor(t/5)%4);
else if(pose==='tired')rot=6;else if(pose==='weak')rot=15;else if(pose==='hurt')rot=-10;
else if(pose==='cheer'||pose==='win')fr=(Math.floor(t/(pose==='win'?9:6)/Math.PI)%2)?6:5;
else if(pose==='attack')fr=p<.3?5:p<.55?6:p<.82?7:5;
return{fr:fr,rot:rot,lie:pose==='dead'}}
/* ---------- halos : un par couteau ---------- */
var oD=window.disc,oR=window.R;
if(typeof oD==='function'&&typeof oR==='function'){
window.disc=function(c,x,y,r,col){
if(HL&&r===6&&c.globalAlpha<.3&&!inD){var k=KN[HL.fr]||KN[5],b=BLD[HL.fr]||BLD[5],ox=x-b[0],oy=y-b[1],t=HL.t,i,j,al=c.globalAlpha;
for(j=0;j<k.length;j++)oD.call(this,c,Math.round(k[j][0]+ox),Math.round(k[j][1]+oy),6,col);
c.globalAlpha=1;
for(j=0;j<k.length;j++)for(i=0;i<3;i++)oR.call(this,c,Math.round(k[j][0]+ox+Math.cos(t/5+i*2.1+j*1.3)*6),Math.round(k[j][1]+oy+Math.sin(t/4+i*2.1+j*1.3)*6),1,1,i%2?'#ffffff':col);
c.globalAlpha=al;HL.done=1;return}
inD++;try{return oD.apply(this,arguments)}finally{inD--}};
window.R=function(c,x,y,w,h,col){if(HL&&HL.done&&w===1&&h===1&&!inD)return;return oR.apply(this,arguments)}}
/* ---------- animation du vol par attaque ---------- */
function geo(){var E=ENM[kind],D=kind==='dragon',ex=D?132:312-E.w*2;return{ex:ex,tx:ex+E.w,ty:134-E.h,D:D}}
function ease(u){return u*u*(3-2*u)}
function stealPose(f,x0,st0){var x1=x0+ST.dx,x2=Math.max(x1,ST.x2),x=x0,y=0,p=.1,pose='attack',u;
if(f<14){u=f/14;x=x0+(x1-x0)*ease(u);pose='walk'}
else if(f<26){x=x1;p=.42}
else if(f<38){x=x1}
else if(f<54){u=(f-38)/16;x=x1+(x2-x1)*ease(u);y=-Math.round(Math.sin(Math.PI*u)*30)}
else if(f<78){x=x2;if(f<66)p=.7;else{pose='ready';p=0}}
else{u=Math.min(1,(f-78)/22);x=x2+(x0-x2)*ease(u);y=-Math.round(Math.sin(Math.PI*u)*28)}
return{x:Math.round(x),y:y,st:Object.assign({},st0,{pose:pose,p:p,t:st0.t||T})}}
function install(){var cur=window.drawHero;if(typeof cur!=='function'||cur.__r2)return;odh=cur;
window.drawHero=function(c,x,y,sc,st){
if(!rogue())return odh.apply(this,arguments);
if(ST&&y===42&&sc===2&&st&&typeof st==='object'&&typeof mode!=='undefined'&&mode==='quiz'){var o=stealPose(ST.f,x,st);x=o.x;y=42+o.y;st=o.st}
if(st&&typeof st==='object'){var fo=frameOf(st);HL=(fo.rot===0&&!fo.lie)?{fr:fo.fr,t:st.t||0,done:0}:null}
try{return odh.call(this,c,x,y,sc,st)}finally{HL=null}};
window.drawHero.__r2=1}
function slash(tx,ty,n,age,big){var a=1-age/12,L=Math.round((big?26:18)+age*2.2),k,dir=n===2?-1:1,col;if(a<=0)return;cx.globalAlpha=a;
for(k=-L;k<=L;k+=2){col=(k&2)?'#ffffff':(n===3?'#ffe060':n===2?'#9ad0ff':'#8ae8ff');R(cx,Math.round(tx+k),Math.round(ty+dir*k*.8),3,3,col);if(big)R(cx,Math.round(tx+k),Math.round(ty-dir*k*.8),3,3,col)}
if(big)for(k=0;k<10;k++)R(cx,Math.round(tx+Math.cos(k*.628)*age*3.2),Math.round(ty+Math.sin(k*.628)*age*2.6),2,2,k%2?'#fff6a0':'#ffffff');
cx.globalAlpha=1}
function hit(n){eflash=n===3?14:8;shk=n===3?10:4;ST.h[n]=ST.f;try{sfx(n===3?'special':'block')}catch(e){}}
function say(html){try{ST.info.innerHTML+=html}catch(e){}}
function strikeEnd(){var wasBoss=ST.boss,extra='',r=ST.rew,cap=Math.max(run.maxhp||0,4),msg,fx;
if(wasBoss){run.bossHP-=5;run.bossHits=Math.ceil((10-Math.max(run.bossHP,0))/run.bossDmg);ehp=Math.max(0,run.bossHP)/10;
if(run.bossHP<=0){extra=bossKill();killFx(true)}else{eflash=20;shk=14;fl.push({t:'-5 PV',x:200,y:70,c:'#ffe060',life:60})}}
else{run.en.hp=0;ehp=0;killFx(false)}
if(r==='potion'){if(run.hp<cap){run.hp++;run.potions=(run.potions||0)+1;try{sfxx('heal')}catch(e){}msg='🧪 Il lui vole une potion et la boit : +1 ♥';fx='+1 ♥'}else{msg='🧪 Il lui vole une potion, mais tes cœurs sont déjà au maximum.';fx=null;POT=80}}
else if(r==='knife'&&typeof ownd==='function'&&!ownd('kf')){S.owned.push('kf');try{ACT()}catch(e){}msg='🗡🔥 Il lui vole une <b>Dague de feu</b> ! Elle est rangée dans l’Arsenal.';fx='🗡🔥 DAGUE DE FEU !'}
else if(r==='knife'){S.gold+=100;run.earned+=100;msg='🗡🔥 Une Dague de feu : tu en as déjà une, il la revend pour <b>+100 or</b>.';fx='+100 or'}
else{S.gold+=100;run.earned+=100;msg='💰 Il lui vole une bourse : <b>+100 or</b>.';fx='+100 or'}
if(fx)fl.push({t:fx,x:r==='knife'?30:60,y:60,c:r==='potion'?'#60ff90':'#ffd830',life:90});
say('<br><span class="gold">'+msg+'</span>'+extra);save();try{hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog())}catch(e){}}
function finish(){var wasBoss=ST.boss;ST=null;scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
function stepST(){var f=ST.f,g=geo(),h,n;
if(f===16)hit(1);else if(f===28)hit(2);else if(f===54)hit(3);
if(f===TK)strikeEnd();
if(f>=END){finish();return}
for(n=1;n<=3;n++){h=ST.h[n];if(h!==undefined)slash(g.tx,g.ty,n,f-h,n===3)}
ST.f++}
/* mot « potion » discret : petit, gris-vert clair, avec un fin contour sombre */
function drawPot(){if(POT<=0)return;var age=80-POT,y=62-age*.25,al=Math.min(1,POT/20,age/8+.2);
try{cx.save();cx.globalAlpha=al;cx.font='bold 10px sans-serif';cx.textAlign='left';cx.lineWidth=3;cx.lineJoin='round';cx.strokeStyle='rgba(6,8,24,.85)';cx.strokeText('🧪 potion',60,y);cx.fillStyle='#b4c8bc';cx.fillText('🧪 potion',60,y);cx.restore()}catch(e){}
POT--}
function lock(bs,list){bs.forEach(function(b){b.disabled=true});list.forEach(function(b){if(b&&b.remove)b.remove()});dropKf()}
function dropKf(){try{[].slice.call(scr.querySelectorAll('.kfb')).forEach(function(b){b.remove()})}catch(e){}}
function startSteal(bs,info,sp,fb,knife){var wasBoss=run.boss,g=wasBoss?30:10,r=Math.random(),gm=geo();
lock(bs,[sp,fb]);if(knife)run.kfUsed=true;else run.charge=0;run.specials++;S.gold+=g;run.earned+=g;
ST={f:0,boss:wasBoss,rew:r<.2?'potion':r<.8?'gold':'knife',dx:gm.D?0:Math.max(0,gm.ex-100-36),x2:gm.D?66:gm.tx-50,info:info,h:{}};
try{sfxx('special')}catch(e){}
fl.push({t:'🗡 VOL PAR ATTAQUE !',x:10,y:50,c:'#ffe060',life:80});
info.innerHTML+='<hr><span class="gold">🗡 Le brigand frappe deux fois (un coup par dague), puis bondit sur l’ennemi pour le voler… +'+g+' or</span>';
save();try{hud(prog())}catch(e){}}
function fireKnife(bs,info,sp,fb){var wasBoss=run.boss,g=wasBoss?30:10,extra='';
lock(bs,[sp,fb]);run.kfUsed=true;run.specials++;spT=70;spEl='fire';try{sfxx('special')}catch(e){}S.gold+=g;run.earned+=g;
if(wasBoss){run.bossHP-=5;run.bossHits=Math.ceil((10-Math.max(run.bossHP,0))/run.bossDmg);ehp=Math.max(0,run.bossHP)/10;
if(run.bossHP<=0){extra=bossKill();setTimeout(function(){killFx(true)},800)}else setTimeout(function(){eflash=20;shk=14;fl.push({t:'-5 PV',x:200,y:70,c:'#ffe060',life:60})},800)}
else{run.en.hp=0;ehp=0;setTimeout(function(){killFx(false)},800)}
fl.push({t:'🔥 DAGUE DE FEU !',x:10,y:50,c:'#ffe060',life:80});
info.innerHTML+='<hr><span class="gold">🔥 La dague de feu embrase l’ennemi ! '+(wasBoss?'Le dragon encaisse un choc colossal.':'L’ennemi est terrassé sans combat.')+' +'+g+' or</span>'+extra;
save();try{hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog())}catch(e){}
scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
function decorateAsk(){if(!rogue()||!run||ST)return;
var kids=[].slice.call(scr.children),info=kids[0],bs=kids.filter(function(b){return /(^| )ans( |$)/.test(b.className||'')}),
sp=kids.filter(function(b){return b.tagName==='BUTTON'&&/SORT/.test(b.innerHTML)&&!/kfb/.test(b.className)})[0],fb=kids.filter(function(b){return b.tagName==='BUTTON'&&/Fuir/.test(b.innerHTML)})[0];
if(sp)sp.innerHTML='🗡 <b>VOL PAR ATTAQUE</b> <span class="dim">(deux coups, puis il bondit sur l’ennemi pour lui voler un objet : '+(run.boss?'retire la moitié de la vie du dragon':'tue l’ennemi sans question')+')</span>';
if(typeof ownd==='function'&&ownd('kf')&&!run.kfUsed&&info){
var b1=btn('🗡🔥 <b>Dague de feu : vol par attaque</b> <span class="dim">(1 fois par quête, sans toucher à la charge)</span>',function(){startSteal(bs,info,sp,fb,true)},'sel kfb'),
b2=btn('🗡🔥 <b>Dague de feu : sort de feu</b> <span class="dim">(1 fois par quête, sans toucher à la charge)</span>',function(){fireKnife(bs,info,sp,fb)},'sel kfb');
scr.insertBefore(b2,scr.children[1]);scr.insertBefore(b1,scr.children[1])}}
/* ---------- Arsenal du brigand : dagues et capes ---------- */
var RN={sw1:'Dague d’acier',sw2:'Dague du dragon',sw3:'Dague runique',sh1:'Cape de cuir',sh2:'Cape d’ombre',sh3:'Cape du gardien'},RIDS=['sw1','sw2','sw3','sw4','sw5','sh1','sh2','sh3'];
function rName(id,t){return RN[id]||String(t).replace(/^(Épée|Lame)/,'Dague').replace(/^Bouclier/,'Cape')}
function rDesc(d){return String(d||'').replace(/bouclier de chêne/gi,'cape de cuir').replace(/\bboucliers?\b/gi,'cape').replace(/\bépées?\b/gi,'dague').replace(/sort élémentaire/gi,'vol par attaque')}
function swapIn(){var sv={},i,id;for(i=0;i<RIDS.length;i++){id=RIDS[i];if(typeof CAT==='undefined'||!CAT[id])continue;sv[id]={t:CAT[id].t,d:CAT[id].d,ico:(typeof ICO==='object'?ICO[id]:undefined)};
CAT[id].t=rName(id,CAT[id].t);CAT[id].d=rDesc(CAT[id].d);
try{if(typeof ICF==='object'&&ICF['r'+id]&&typeof mkIc==='function')ICO[id]=mkIc('r'+id)}catch(e){}}return sv}
function swapOut(sv){var id;for(id in sv){CAT[id].t=sv[id].t;CAT[id].d=sv[id].d;try{if(sv[id].ico===undefined)delete ICO[id];else ICO[id]=sv[id].ico}catch(e){}}}
function fixTexts(){[].slice.call(scr.children).forEach(function(c){var h=c.innerHTML;if(typeof h!=='string')return;var n=h.replace('Le paladin utilise épées et boucliers, la mage sceptres et tuniques.','Le paladin utilise épées et boucliers, la mage sceptres et tuniques, le brigand dagues et capes.');
if(rogue())n=n.replace('⚔ Épées','🗡 Dagues').replace('🛡 Boucliers','🧥 Capes');if(n!==h)c.innerHTML=n})}
function icons(){if(typeof ICF!=='object')return;
function dag(bl,ed,gu,gr,po,fl){return function(s){var t,x,y;for(t=0;t<=6;t++){x=13-t;y=2+t;s(x,y,bl);s(x+1,y,ed)}s(14,1,ed);
for(t=-2;t<=2;t++){s(5+t,10+t,gu);s(6+t,10+t,gu)}s(4,11,gr);s(5,11,gr);s(3,12,gr);s(4,12,gr);s(2,13,po);s(3,13,po);s(2,14,po);s(3,14,po);
if(fl){s(8,6,fl[0]);s(9,5,fl[1]);s(11,3,fl[2]);s(12,2,fl[0]);s(15,3,fl[1]);s(10,1,fl[2]);s(14,5,fl[0]);s(7,9,fl[1])}}}
function cape(bd,rm,hi,cl){return function(s){var y,x,hw;for(y=1;y<=14;y++){hw=3+Math.floor((y-1)*.34);for(x=8-hw;x<8+hw;x++){if(y===14&&(x%2))continue;s(x,y,(x===8-hw||x===7+hw||y===14)?rm:bd)}}
for(y=3;y<=12;y++)s(5,y,hi);for(x=6;x<=9;x++)s(x,1,rm);s(7,2,cl);s(8,2,cl);s(7,3,cl);s(8,3,'#ffffff');for(y=6;y<=12;y++)s(8,y,rm)}}
ICF.rsw1=dag('#dfe6f7','#ffffff','#a0a8c0','#4a3a30','#a0a8c0');
ICF.rsw2=dag('#ffb04a','#fff0c0','#b02828','#6a3a1c','#f0c040');
ICF.rsw3=dag('#d8c4ff','#ffffff','#8a4ad0','#2a2440','#8a4ad0');
ICF.rsw4=dag('#fff4c0','#ffffff','#f0c040','#4a3a30','#f0c040');
ICF.rsw5=dag('#8ae8ff','#e8ffff','#4a78e0','#2a3c80','#4a78e0');
ICF.rsh1=cape('#8a5a3a','#5a3820','#b07a50','#f0c850');
ICF.rsh2=cape('#3f6a4a','#1f3a2a','#7aa888','#c0c8d8');
ICF.rsh3=cape('#7a4cc0','#f0c040','#b898f0','#ff4060');
ICF.kf=dag('#ff7a30','#ffe080','#b02828','#4a2a1c','#f0c040',['#ff9a30','#ffd040','#fff0a0'])}
window.addEventListener('load',function(){
try{if(typeof CAT!=='undefined')CAT.kf={id:'kf',t:'Dague de feu',cost:0,d:KFD}}catch(e){}
try{install()}catch(e){}
try{var ocs=window.castSpell;if(typeof ocs==='function')window.castSpell=function(bs,info,sp,fb){if(rogue()&&typeof run!=='undefined'&&run&&!ST&&Array.isArray(bs)&&info&&sp)return startSteal(bs,info,sp,fb,false);return ocs.apply(this,arguments)}}catch(e){}
try{var oas=window.ask;if(typeof oas==='function')window.ask=function(){var r=oas.apply(this,arguments);try{decorateAsk()}catch(e){}return r}}catch(e){}
try{var oan=window.answer;if(typeof oan==='function')window.answer=function(){dropKf();return oan.apply(this,arguments)}}catch(e){}
try{var ofl=window.flee;if(typeof ofl==='function')window.flee=function(){dropKf();return ofl.apply(this,arguments)}}catch(e){}
try{var osc=window.scene;if(typeof osc==='function')window.scene=function(){var r=osc.apply(this,arguments);if(ST){try{if(typeof mode!=='undefined'&&mode!=='quiz')ST=null;else stepST()}catch(e){ST=null}}try{drawPot()}catch(e){POT=0}return r}}catch(e){}
try{var obk=window.bossKill;if(typeof obk==='function')window.bossKill=function(){var r=obk.apply(this,arguments);return rogue()&&typeof r==='string'?r.replace('Lame du dragon','Dague du dragon').replace('Bouclier de chêne','Cape de cuir'):r}}catch(e){}
try{icons()}catch(e){}
try{var oar=window.arsenal;if(typeof oar==='function')window.arsenal=function(){var sv=rogue()?swapIn():null,r;try{r=oar.apply(this,arguments)}finally{if(sv)swapOut(sv)}
try{fixTexts();var ch=scr.children;if(typeof ownd==='function'&&ownd('kf')&&ch.length&&!scr.querySelector('.kfbox')){var el=typeof itemRow==='function'?itemRow(CAT.kf,'acc'):box('<b>🗡🔥 Dague de feu</b> <span class="gold">✔ possédée</span><div class="dim">'+KFD+'</div>');el.className+=' kfbox';scr.insertBefore(el,ch[ch.length-1])}}catch(e){}return r}}catch(e){}
});
})();
