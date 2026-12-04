/* v1.50.16 : brigand : (1) un halo de lumiere par couteau, a la place de celui de l'epee du paladin mal place sur ses sprites (meme animation : disque de 6 px qui pulse + 3 etincelles qui tournent) ; (2) le sort elementaire du brigand est remplace par le « vol par attaque » : il bondit sur l'ennemi, porte 3 coups (couteau avant, couteau arriere, puis les deux ensemble) et lui vole un objet : potion (1 cas sur 5), 100 pieces d'or (3 sur 5) ou Couteau de feu (1 sur 5) ; (3) le Couteau de feu, range dans l'Arsenal, permet une fois par quete de declencher au choix le vol par attaque ou le sort de feu, sans toucher a la charge. Seul le heros « rogue » est concerne. */
(function(){
var BLD={0:[25,28],1:[25,28],2:[27,28],3:[26,28],4:[27,28],5:[20,8],6:[42,29],7:[40,30]};
var KN={0:[[39,37]],1:[[23,34]],2:[[28,34]],3:[[24,33]],4:[[30,34]],5:[[12,5],[38,34]],6:[[49,23],[16,31]],7:[[49,23],[16,31]]};
var TK=62,END=96,ST=null,HL=null,inD=0,odh=null,KFD='Butin du vol par attaque du brigand. Une fois par quête, il déclenche au choix le vol par attaque ou le sort de feu.';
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
function stealPose(f,x0,st0){var dx=ST.dx,x=x0,y=0,p=.1,pose='attack',u;
if(f<16){u=f/16;x=x0+dx*ease(u);y=-Math.round(Math.sin(Math.PI*u)*34)}
else if(f<28){x=x0+dx;p=.42}
else if(f<40){x=x0+dx;p=.1}
else if(f<TK){x=x0+dx;p=.7}
else if(f<76){x=x0+dx;pose='ready';p=0}
else{u=Math.min(1,(f-76)/20);x=x0+dx*(1-ease(u));y=-Math.round(Math.sin(Math.PI*u)*30)}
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
if(r==='potion'){if(run.hp<cap){run.hp++;run.potions=(run.potions||0)+1;try{sfxx('heal')}catch(e){}msg='🧪 Il lui vole une potion et la boit : +1 ♥';fx='+1 ♥'}else{msg='🧪 Il lui vole une potion, mais tes cœurs sont déjà au maximum.';fx='🧪 potion'}}
else if(r==='knife'&&typeof ownd==='function'&&!ownd('kf')){S.owned.push('kf');try{ACT()}catch(e){}msg='🗡🔥 Il lui vole un <b>Couteau de feu</b> ! Il est rangé dans l’Arsenal.';fx='🗡🔥 COUTEAU DE FEU !'}
else if(r==='knife'){S.gold+=100;run.earned+=100;msg='🗡🔥 Un Couteau de feu : tu en as déjà un, il le revend pour <b>+100 or</b>.';fx='+100 or'}
else{S.gold+=100;run.earned+=100;msg='💰 Il lui vole une bourse : <b>+100 or</b>.';fx='+100 or'}
fl.push({t:fx,x:r==='knife'?30:60,y:60,c:r==='potion'?'#60ff90':'#ffd830',life:90});
say('<br><span class="gold">'+msg+'</span>'+extra);save();try{hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog())}catch(e){}}
function finish(){var wasBoss=ST.boss;ST=null;scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
function stepST(){var f=ST.f,g=geo(),h,n;
if(f===18)hit(1);else if(f===30)hit(2);else if(f===44)hit(3);
if(f===TK)strikeEnd();
if(f>=END){finish();return}
for(n=1;n<=3;n++){h=ST.h[n];if(h!==undefined)slash(g.tx,g.ty,n,f-h,n===3)}
ST.f++}
function lock(bs,list){bs.forEach(function(b){b.disabled=true});list.forEach(function(b){if(b&&b.remove)b.remove()});dropKf()}
function dropKf(){try{[].slice.call(scr.querySelectorAll('.kfb')).forEach(function(b){b.remove()})}catch(e){}}
function startSteal(bs,info,sp,fb,knife){var wasBoss=run.boss,g=wasBoss?30:10,r=Math.random(),gm=geo();
lock(bs,[sp,fb]);if(knife)run.kfUsed=true;else run.charge=0;run.specials++;S.gold+=g;run.earned+=g;
ST={f:0,boss:wasBoss,rew:r<.2?'potion':r<.8?'gold':'knife',dx:gm.D?0:Math.max(0,gm.ex-100-36),info:info,h:{}};
try{sfxx('special')}catch(e){}
fl.push({t:'🗡 VOL PAR ATTAQUE !',x:10,y:50,c:'#ffe060',life:80});
info.innerHTML+='<hr><span class="gold">🗡 Le brigand bondit sur l’ennemi : un coup par couteau, puis les deux lames ensemble… +'+g+' or</span>';
save();try{hud(prog())}catch(e){}}
function fireKnife(bs,info,sp,fb){var wasBoss=run.boss,g=wasBoss?30:10,extra='';
lock(bs,[sp,fb]);run.kfUsed=true;run.specials++;spT=70;spEl='fire';try{sfxx('special')}catch(e){}S.gold+=g;run.earned+=g;
if(wasBoss){run.bossHP-=5;run.bossHits=Math.ceil((10-Math.max(run.bossHP,0))/run.bossDmg);ehp=Math.max(0,run.bossHP)/10;
if(run.bossHP<=0){extra=bossKill();setTimeout(function(){killFx(true)},800)}else setTimeout(function(){eflash=20;shk=14;fl.push({t:'-5 PV',x:200,y:70,c:'#ffe060',life:60})},800)}
else{run.en.hp=0;ehp=0;setTimeout(function(){killFx(false)},800)}
fl.push({t:'🔥 COUTEAU DE FEU !',x:10,y:50,c:'#ffe060',life:80});
info.innerHTML+='<hr><span class="gold">🔥 Le couteau de feu embrase l’ennemi ! '+(wasBoss?'Le dragon encaisse un choc colossal.':'L’ennemi est terrassé sans combat.')+' +'+g+' or</span>'+extra;
save();try{hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog())}catch(e){}
scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
function decorateAsk(){if(!rogue()||!run||ST)return;
var kids=[].slice.call(scr.children),info=kids[0],bs=kids.filter(function(b){return /(^| )ans( |$)/.test(b.className||'')}),
sp=kids.filter(function(b){return b.tagName==='BUTTON'&&/SORT/.test(b.innerHTML)&&!/kfb/.test(b.className)})[0],fb=kids.filter(function(b){return b.tagName==='BUTTON'&&/Fuir/.test(b.innerHTML)})[0];
if(sp)sp.innerHTML='🗡 <b>VOL PAR ATTAQUE</b> <span class="dim">(il bondit sur l’ennemi, 3 coups, lui vole un objet : '+(run.boss?'retire la moitié de la vie du dragon':'tue l’ennemi sans question')+')</span>';
if(typeof ownd==='function'&&ownd('kf')&&!run.kfUsed&&info){
var b1=btn('🗡🔥 <b>Couteau de feu : vol par attaque</b> <span class="dim">(1 fois par quête, sans toucher à la charge)</span>',function(){startSteal(bs,info,sp,fb,true)},'sel kfb'),
b2=btn('🗡🔥 <b>Couteau de feu : sort de feu</b> <span class="dim">(1 fois par quête, sans toucher à la charge)</span>',function(){fireKnife(bs,info,sp,fb)},'sel kfb');
scr.insertBefore(b2,scr.children[1]);scr.insertBefore(b1,scr.children[1])}}
window.addEventListener('load',function(){
try{if(typeof CAT!=='undefined')CAT.kf={id:'kf',t:'Couteau de feu',cost:0,d:KFD}}catch(e){}
try{install()}catch(e){}
try{var ocs=window.castSpell;if(typeof ocs==='function')window.castSpell=function(bs,info,sp,fb){if(rogue()&&typeof run!=='undefined'&&run&&!ST&&Array.isArray(bs)&&info&&sp)return startSteal(bs,info,sp,fb,false);return ocs.apply(this,arguments)}}catch(e){}
try{var oas=window.ask;if(typeof oas==='function')window.ask=function(){var r=oas.apply(this,arguments);try{decorateAsk()}catch(e){}return r}}catch(e){}
try{var oan=window.answer;if(typeof oan==='function')window.answer=function(){dropKf();return oan.apply(this,arguments)}}catch(e){}
try{var ofl=window.flee;if(typeof ofl==='function')window.flee=function(){dropKf();return ofl.apply(this,arguments)}}catch(e){}
try{var osc=window.scene;if(typeof osc==='function')window.scene=function(){var r=osc.apply(this,arguments);if(ST){try{if(typeof mode!=='undefined'&&mode!=='quiz')ST=null;else stepST()}catch(e){ST=null}}return r}}catch(e){}
try{var oar=window.arsenal;if(typeof oar==='function')window.arsenal=function(){var r=oar.apply(this,arguments);try{var ch=scr.children;if(typeof ownd==='function'&&ownd('kf')&&ch.length&&!scr.querySelector('.kfbox'))scr.insertBefore(box('<b>🗡🔥 Couteau de feu</b> <span class="gold">✔ possédé</span><div class="dim">'+KFD+'</div>','kfbox'),ch[ch.length-1])}catch(e){}return r}}catch(e){}
});
})();
