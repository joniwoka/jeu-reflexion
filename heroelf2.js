/* v1.50.33 : heros « Lutin de Noel » (S.hero==='elf'). (1) Debloque avec le code NOEL (S.elf, sauvegarde du joueur) ; une carte « Lutin de Noel » apparait alors dans le choix du heros. (2) Arme : hache ; Arsenal du lutin : haches et bonnets (noms, descriptions et icones pixel art). (3) Attaque speciale : le traineau du Pere Noel fonce au-dessus de la scene et lance 5 cadeaux qui explosent sur l'ennemi (meme effet de jeu que le sort elementaire : l'ennemi est tue, le dragon perd la moitie de sa vie). (4) Un halo de lumiere sur la hache pendant les attaques. La planche de sprites est dans heroelf.js. Charge par version.js avant flow.js. Aucune regle de jeu n'est modifiee pour les autres heros. */
(function(){
if(window.__he2)return;window.__he2=1;
var AX=[[24,36],[22,36],[21,35],[23,35],[20,34],[19,17],[33,33],[33,33]];
var BLD={0:[25,28],1:[25,28],2:[27,28],3:[26,28],4:[27,28],5:[20,8],6:[42,29],7:[40,30]};
var DESC='Petit mais vaillant lutin du Père Noël. Il manie la hache et lance le traîneau du Père Noël.';
var TK=66,END=86,GF=[30,35,40,45,50],GC=['#e03030','#30a850','#3070e0','#f0c040','#c040c0'],SL=null,HL=null,inD=0,oD=null,oR=null,odh=null;
function elf(){try{return S.hero==='elf'}catch(e){return false}}
/* ---------- code NOEL ---------- */
function hookCode(){if(typeof redeemCode!=='function')return;var orc=redeemCode;
redeemCode=function(raw){var c=String(raw||'').trim().toUpperCase().replace(/\s+/g,'');
if(c==='NOEL'||c==='NOËL'){if(S.elf)return{ok:true,m:'🎅 Le lutin de Noël est déjà débloqué : choisis-le dans le choix du héros.'};S.elf=1;try{save()}catch(e){}return{ok:true,m:'🎅 Lutin de Noël débloqué ! Il t’attend dans le choix du héros.'}}
return orc.apply(this,arguments)}}
/* ---------- carte du heros ---------- */
function card(){try{if(!S.elf)return;var r=scr.querySelector('.hrow');if(!r||r.querySelector('.elb'))return;
var b=btn('<b>🎅 Lutin de Noël</b><div class="dim">'+DESC+'</div>',function(){S.hero='elf';save();try{themePick()}catch(e){}},'hsel elb'+(S.hero==='elf'?' sel':''));b.style.gridColumn='1/-1';r.appendChild(b)}catch(e){}}
/* ---------- halo sur la hache ---------- */
function frameOf(st){var pose=st.pose||'idle',t=st.t||0,p=st.p||0,fr=5,rot=0;
if(pose==='walk')fr=1+(Math.floor(t/5)%4);
else if(pose==='tired')rot=6;else if(pose==='weak')rot=15;else if(pose==='hurt')rot=-10;
else if(pose==='cheer'||pose==='win')fr=(Math.floor(t/(pose==='win'?9:6)/Math.PI)%2)?6:5;
else if(pose==='attack')fr=p<.3?5:p<.55?6:p<.82?7:5;
return{fr:fr,rot:rot,lie:pose==='dead'}}
function installHero(){var cur=window.drawHero;if(typeof cur!=='function'||cur.__he)return;odh=cur;oD=window.disc;oR=window.R;
if(typeof oD==='function'&&typeof oR==='function'){
window.disc=function(c,x,y,r,col){
if(HL&&r===6&&c.globalAlpha<.3&&!inD){var k=AX[HL.fr]||AX[5],b=BLD[HL.fr]||BLD[5],ox=x-b[0],oy=y-b[1],t=HL.t,i,al=c.globalAlpha;
oD.call(this,c,Math.round(k[0]+ox),Math.round(k[1]+oy),6,col);c.globalAlpha=1;
for(i=0;i<3;i++)oR.call(this,c,Math.round(k[0]+ox+Math.cos(t/5+i*2.1)*6),Math.round(k[1]+oy+Math.sin(t/4+i*2.1)*6),1,1,i%2?'#ffffff':col);
c.globalAlpha=al;HL.done=1;return}
inD++;try{return oD.apply(this,arguments)}finally{inD--}};
window.R=function(c,x,y,w,h,col){if(HL&&HL.done&&w===1&&h===1&&!inD)return;return oR.apply(this,arguments)}}
window.drawHero=function(c,x,y,sc,st){
if(!elf())return odh.apply(this,arguments);
if(st&&typeof st==='object'){var fo=frameOf(st);HL=(fo.rot===0&&!fo.lie)?{fr:fo.fr,t:st.t||0,done:0}:null}
try{return odh.call(this,c,x,y,sc,st)}finally{HL=null}};
window.drawHero.__he=1;for(var k in cur){try{window.drawHero[k]=cur[k]}catch(e){}}}
/* ---------- traineau du Pere Noel ---------- */
function geo(){var E=ENM[kind],D=kind==='dragon',ex=D?132:312-E.w*2;return{tx:ex+E.w,ty:134-E.h}}
function sxf(f){return -92+7*(f-4)}
function lerp(a,b,u){return a+(b-a)*u}
function sleigh(c,x,y,t){var i,k,rx,off;
R(c,x-2,y,38,2,'#d8b040');R(c,x+31,y-3,4,3,'#d8b040');R(c,x+34,y-5,2,3,'#f0d060');
R(c,x+2,y-12,28,10,'#c01820');R(c,x+2,y-12,28,2,'#e84040');R(c,x+2,y-3,28,2,'#801010');R(c,x+2,y-8,28,1,'#f0c040');
R(c,x+27,y-16,5,6,'#c01820');R(c,x-2,y-17,5,10,'#c01820');R(c,x-2,y-17,5,2,'#e84040');
R(c,x+5,y-20,9,8,'#8a5a30');R(c,x+6,y-21,7,2,'#a87040');R(c,x+8,y-23,3,3,'#f0c040');
R(c,x+14,y-17,5,5,'#30a850');R(c,x+16,y-17,1,5,'#ffffff');R(c,x+14,y-15,5,1,'#ffffff');
R(c,x+19,y-16,4,4,'#3070e0');R(c,x+20,y-16,1,4,'#f0f0f0');
R(c,x+20,y-22,7,10,'#d02020');R(c,x+21,y-27,5,5,'#f4c8a0');R(c,x+21,y-24,5,3,'#ffffff');R(c,x+24,y-26,1,1,'#202020');
R(c,x+20,y-31,7,4,'#d02020');R(c,x+19,y-28,9,2,'#ffffff');R(c,x+26,y-32,3,3,'#ffffff');
R(c,x+25,y-18,6,2,'#d02020');R(c,x+30,y-19,2,3,'#f4c8a0');
for(i=0;i<2;i++){rx=x+40+i*24;off=Math.round(Math.sin(t/2+i*1.6)*2);
R(c,x+34,y-10,rx-x-34,1,'#f0c040');
R(c,rx,y-13,15,7,'#8a5a30');R(c,rx,y-13,15,2,'#a87040');R(c,rx-2,y-12,3,3,'#a87040');
R(c,rx+12,y-19,6,8,'#8a5a30');R(c,rx+16,y-17,4,3,'#a87040');R(c,rx+17,y-21,1,1,'#202020');
R(c,rx+13,y-26,1,7,'#d8c8a0');R(c,rx+15,y-25,1,5,'#d8c8a0');R(c,rx+10,y-25,4,1,'#d8c8a0');R(c,rx+16,y-24,3,1,'#d8c8a0');
R(c,rx+1+off,y-6,2,6,'#6a4020');R(c,rx+4-off,y-6,2,6,'#6a4020');R(c,rx+10+off,y-6,2,6,'#6a4020');R(c,rx+13-off,y-6,2,6,'#6a4020');
if(i===1){c.globalAlpha=.4+.2*Math.sin(t/3);disc(c,rx+19,y-15,5,'#ff3030');c.globalAlpha=1;R(c,rx+19,y-16,2,2,'#ff2020')}}
for(k=1;k<=10;k++){c.globalAlpha=Math.max(0,.7-k*.07);R(c,x-4-k*6,y-8+Math.round(Math.sin(t/3+k)*3),k%2?3:2,2,k%2?'#ffe060':'#ffffff')}c.globalAlpha=1}
function gift(c,x,y,col,t){x=Math.round(x);y=Math.round(y);R(c,x-4,y-4,8,8,'#0c0c24');R(c,x-3,y-3,6,6,col);R(c,x-1,y-3,2,6,'#ffffff');R(c,x-3,y-1,6,2,'#ffffff');if((t>>1)%2)R(c,x-5,y-6,2,2,'#ffffff')}
function boom(c,x,y,age,big){var a=1-age/12,k,ang,d;if(a<=0)return;x=Math.round(x);y=Math.round(y);
c.globalAlpha=a;disc(c,x,y,Math.round((big?9:6)+age*(big?2.4:1.8)),'#ff9a30');
c.globalAlpha=Math.min(1,a*1.4);disc(c,x,y,Math.round((big?6:4)+age*(big?1.4:1)),'#ffe060');disc(c,x,y,Math.max(1,Math.round((big?4:2.5)+age*.6)),'#ffffff');
for(k=0;k<10;k++){ang=k*.628+age*.05;d=age*(big?4.2:3.2);R(c,Math.round(x+Math.cos(ang)*d),Math.round(y+Math.sin(ang)*d*.8-age*.3),2,2,k%3===0?'#ff4040':k%3===1?'#40c040':'#ffe060')}
c.globalAlpha=1}
function say(h){try{SL.info.innerHTML+=h}catch(e){}}
function endHit(){var wasBoss=SL.boss,extra='';
if(wasBoss){run.bossHP-=5;run.bossHits=Math.ceil((10-Math.max(run.bossHP,0))/run.bossDmg);ehp=Math.max(0,run.bossHP)/10;
if(run.bossHP<=0){extra=bossKill();killFx(true)}else{eflash=20;shk=14;fl.push({t:'-5 PV',x:200,y:70,c:'#ffe060',life:60})}}
else{run.en.hp=0;ehp=0;killFx(false)}
if(extra)say(extra);save();try{hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog())}catch(e){}}
function finish(){var wasBoss=SL.boss;SL=null;scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
function stepSL(){var f=SL.f,g=geo(),i,x,y,u,SY=60+Math.round(Math.sin(f/5)*2),t=T;
if(sxf(f)<330)sleigh(cx,sxf(f),SY,t);
for(i=0;i<GF.length;i++){var f0=GF[i];
if(f===f0)SL.g[i]={x0:sxf(f)+24,y0:SY-26,tx:g.tx+(i-2)*7,ty:g.ty+((i%2)?-4:4)};
if(SL.g[i]){var q=SL.g[i];u=(f-f0)/13;
if(u>=0&&u<1){x=lerp(q.x0,q.tx,u);y=lerp(q.y0,q.ty,u)-Math.sin(Math.PI*u)*18;gift(cx,x,y,GC[i],t)}
else if(u>=1){var age=f-f0-13;if(age===0){eflash=i===4?14:8;shk=i===4?12:5;try{sfx(i===4?'special':'block')}catch(e){}}boom(cx,q.tx,q.ty,age,i===4)}}}
if(f===TK)endHit();
if(f>=END){finish();return}
SL.f++}
function startSleigh(bs,info,sp,fb){var wasBoss=run.boss,g=wasBoss?30:10;
bs.forEach(function(b){b.disabled=true});if(sp&&sp.remove)sp.remove();if(fb&&fb.remove)fb.remove();
run.charge=0;run.specials++;S.gold+=g;run.earned+=g;
SL={f:0,boss:wasBoss,info:info,g:[]};
try{sfxx('special')}catch(e){}
fl.push({t:'🎅 TRAÎNEAU DU PÈRE NOËL !',x:6,y:50,c:'#ffe060',life:90});
info.innerHTML+='<hr><span class="gold">🎅 Le traîneau du Père Noël fonce et bombarde l’ennemi de cadeaux explosifs ! '+(wasBoss?'Le dragon encaisse un choc colossal.':'L’ennemi est terrassé sans combat.')+' +'+g+' or</span>';
save();try{hud(prog())}catch(e){}}
function decorateAsk(){if(!elf()||!run||SL)return;
var sp=[].slice.call(scr.children).filter(function(b){return b.tagName==='BUTTON'&&/SORT/.test(b.innerHTML)})[0];
if(sp)sp.innerHTML='🎅 <b>TRAÎNEAU DU PÈRE NOËL</b> <span class="dim">(le traîneau fonce et lance des cadeaux explosifs : '+(run.boss?'retire la moitié de la vie du dragon':'tue l’ennemi sans question')+')</span>'}
/* ---------- Arsenal du lutin : haches et bonnets ---------- */
var EN={sw1:'Hache d’acier',sw2:'Hache du dragon',sw3:'Hache runique',sh1:'Bonnet de feutre',sh2:'Bonnet givré',sh3:'Bonnet du Pôle'},EIDS=['sw1','sw2','sw3','sw4','sw5','sh1','sh2','sh3'];
function eName(id,t){return EN[id]||String(t).replace(/^(Épée|Lame)/,'Hache').replace(/^Bouclier/,'Bonnet')}
function eDesc(d){return String(d||'').replace(/bouclier de chêne/gi,'bonnet de feutre').replace(/\b[lL][’']épée/g,'la hache').replace(/\bboucliers?\b/gi,'bonnet').replace(/\bépées?\b/gi,'hache').replace(/sort élémentaire/gi,'traîneau du Père Noël')}
function swapIn(){var sv={},i,id;for(i=0;i<EIDS.length;i++){id=EIDS[i];if(typeof CAT==='undefined'||!CAT[id])continue;sv[id]={t:CAT[id].t,d:CAT[id].d,ico:(typeof ICO==='object'?ICO[id]:undefined)};
CAT[id].t=eName(id,CAT[id].t);CAT[id].d=eDesc(CAT[id].d);
try{if(typeof ICF==='object'&&ICF['e'+id]&&typeof mkIc==='function')ICO[id]=mkIc('e'+id)}catch(e){}}return sv}
function swapOut(sv){var id;for(id in sv){CAT[id].t=sv[id].t;CAT[id].d=sv[id].d;try{if(sv[id].ico===undefined)delete ICO[id];else ICO[id]=sv[id].ico}catch(e){}}}
function fixTexts(){[].slice.call(scr.children).forEach(function(c){var h=c.innerHTML;if(typeof h!=='string')return;var n=h.replace('le brigand dagues et capes.','le brigand dagues et capes, le lutin haches et bonnets.');
if(elf())n=n.replace('⚔ Épées','🪓 Haches').replace('🛡 Boucliers','🎅 Bonnets');if(n!==h)c.innerHTML=n})}
function icons(){if(typeof ICF!=='object')return;
function axe(bl,ed,hd){return function(s){var t,y,x,a,b;for(t=0;t<=9;t++){s(2+t,14-t,hd);s(3+t,14-t,hd)}
for(y=2;y<=7;y++){a=(y===2||y===7)?9:8;b=(y===2||y===7)?12:(y===3||y===6)?13:14;for(x=a;x<=b;x++)s(x,y,x>=b-1?ed:bl)}}}
function hat(bd,tr,pm){return function(s){var y,x,hw;for(y=3;y<=11;y++){hw=1+Math.floor((y-3)*.65);for(x=8-hw;x<8+hw;x++)s(x,y,bd)}for(x=3;x<=12;x++){s(x,12,tr);s(x,13,tr)}s(10,2,pm);s(11,2,pm);s(10,3,pm);s(11,3,pm)}}
ICF.esw1=axe('#c8d0e0','#ffffff','#7a4a28');ICF.esw2=axe('#ffb04a','#fff0c0','#6a2a1c');ICF.esw3=axe('#d8c4ff','#ffffff','#3a2a60');ICF.esw4=axe('#fff4c0','#ffffff','#7a4a28');ICF.esw5=axe('#8ae8ff','#e8ffff','#2a3c80');
ICF.esh1=hat('#c82828','#ffffff','#ffffff');ICF.esh2=hat('#3a7ac8','#e8f4ff','#ffffff');ICF.esh3=hat('#2a8a48','#ffe060','#ff4060')}
/* ---------- installation ---------- */
try{hookCode()}catch(e){}
try{if(typeof MutationObserver==='function'&&typeof scr!=='undefined'){new MutationObserver(card).observe(scr,{childList:true});card()}}catch(e){}
try{installHero()}catch(e){}
try{icons()}catch(e){}
try{var ocs=window.castSpell;if(typeof ocs==='function')window.castSpell=function(bs,info,sp,fb){if(elf()&&typeof run!=='undefined'&&run&&!SL&&Array.isArray(bs)&&info&&sp&&ENM[kind])return startSleigh(bs,info,sp,fb);return ocs.apply(this,arguments)}}catch(e){}
try{var oas=window.ask;if(typeof oas==='function')window.ask=function(){var r=oas.apply(this,arguments);try{decorateAsk()}catch(e){}return r}}catch(e){}
try{var oh0=window.heroState0;if(typeof oh0==='function')window.heroState0=function(){if(SL)return SL.f<TK?{pose:'ready',t:T,special:1}:{pose:'cheer',t:T};return oh0.apply(this,arguments)}}catch(e){}
try{var osc=window.scene;if(typeof osc==='function')window.scene=function(){var r=osc.apply(this,arguments);if(SL){try{if(typeof mode!=='undefined'&&mode!=='quiz')SL=null;else stepSL()}catch(e){SL=null}}return r}}catch(e){}
try{var obk=window.bossKill;if(typeof obk==='function')window.bossKill=function(){var r=obk.apply(this,arguments);return elf()&&typeof r==='string'?r.replace('Lame du dragon','Hache du dragon').replace('Bouclier de chêne','Bonnet de feutre'):r}}catch(e){}
try{var oar=window.arsenal;if(typeof oar==='function')window.arsenal=function(){var sv=elf()?swapIn():null,r;try{r=oar.apply(this,arguments)}finally{if(sv)swapOut(sv)}try{fixTexts()}catch(e){}return r}}catch(e){}
})();
