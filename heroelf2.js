/* v1.50.37 : heros « Lutin de Noel » (S.hero==='elf'). (1) Debloque avec le code NOEL (S.elf, sauvegarde du joueur) ; une carte « Lutin de Noel » apparait alors dans le choix du heros. (2) Arme : hache ; Arsenal du lutin : haches et bonnets (noms, descriptions et icones pixel art). (3) Attaque speciale, une chance sur deux : (a) TRAINEAU DU PERE NOEL : le traineau et ses 2 rennes traversent la scene sombre et lancent 8 projectiles (cadeaux et boules de Noel) qui grossissent en approchant de l'ecran (zoom) puis explosent sur l'ennemi en grosses explosions etoilees ; (b) ASSAUT DES RENNES : quatre rennes, au premier plan, foncent sur l'ennemi, bondissent dessus et le font exploser. Effet de jeu identique au sort elementaire (l'ennemi est tue, le dragon perd la moitie de sa vie). v1.50.36 : l'attaque speciale n'est plus decrite dans le jeu : elle reste une surprise. v1.50.37 : les rennes utilisent un sprite pixel art de renne au galop (planche de 4 images de 48x42 px integree en base64, nez rouge lumineux pour le premier) avec une trainee d'etoiles ; ancien dessin conserve en secours si l'image n'est pas chargee. (4) Halo de lumiere sur la hache pendant les attaques. La planche de sprites du lutin est dans heroelf.js. Charge par version.js avant flow.js. Aucune regle de jeu n'est modifiee pour les autres heros. */
(function(){
if(window.__he2)return;window.__he2=1;
var AX=[[24,36],[22,36],[21,35],[23,35],[20,34],[19,17],[33,33],[33,33]];
var BLD={0:[25,28],1:[25,28],2:[27,28],3:[26,28],4:[27,28],5:[20,8],6:[42,29],7:[40,30]};
var DESC='Petit mais vaillant lutin du Père Noël. Il manie la hache et cache une attaque spéciale surprise.';
var SLG=[26,30,34,38,42,46,50,54],GC=['#e03030','#30a850','#3070e0','#f0c040','#c040c0','#40c0d0','#e07020','#ffffff'],HY=[170,160,174,156],SL=null,HL=null,inD=0,oD=null,oR=null,odh=null;
var RS=new Image(),RSOK=0,RW=48,RH=42,RN=[[32,14],[35,15],[27,13],[38,17]];RS.onload=function(){RSOK=1};
RS.src='data:image/png;base64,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';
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
/* ---------- attaque de Noel ---------- */
function geo(){var E=ENM[kind],D=kind==='dragon',ex=D?132:312-E.w*2;return{tx:ex+E.w,ty:134-E.h}}
function sxf(f){return -92+7*(f-4)}
function lerp(a,b,u){return a+(b-a)*u}
function dim(f,k){var a=Math.min(1,f/8)*Math.min(1,(SL.end-f)/10)*.3;if(a<=0)return;cx.globalAlpha=a;R(cx,0,0,W,H,'#0a0640');cx.globalAlpha=1}
function star(c,x,y,r,col){x=Math.round(x);y=Math.round(y);var d,m=Math.round(r*.6);R(c,x-r,y,r*2+1,1,col);R(c,x,y-r,1,r*2+1,col);
for(d=1;d<=m;d++){R(c,x+d,y+d,1,1,col);R(c,x-d,y+d,1,1,col);R(c,x+d,y-d,1,1,col);R(c,x-d,y-d,1,1,col)}R(c,x-1,y-1,3,3,'#ffffff')}
function trail(c,x,y,t,n,sp,sz){var k,r;for(k=1;k<=n;k++){r=Math.max(1,Math.round(sz*(1-k/(n+1))));c.globalAlpha=Math.max(0,.95-k*.9/n);
star(c,x-k*sp,y+Math.round(Math.sin(t/2+k*1.3)*sz*1.2),r,(k+(t>>2))%2?'#fff6a0':'#ffd040');
if((k+t)%3===0)R(c,Math.round(x-k*sp+sp/2),Math.round(y-sz*2-2),2,2,'#ffffff')}c.globalAlpha=1}
function reindeerOld(c,x,y,s,t,lead){var off=Math.round(Math.sin(t/1.4)*3);c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
R(c,-2,-13,3,3,'#e8e0d0');R(c,0,-14,15,7,'#8a5a30');R(c,0,-14,15,2,'#a87040');R(c,6,-14,2,7,'#f0c040');R(c,6,-8,2,2,'#ffe060');
R(c,12,-20,6,8,'#8a5a30');R(c,16,-18,4,3,'#a87040');R(c,17,-19,1,1,'#202020');R(c,19,-17,2,2,lead?'#ff2020':'#3a2418');
R(c,13,-27,1,7,'#d8c8a0');R(c,15,-26,1,5,'#d8c8a0');R(c,10,-26,4,1,'#d8c8a0');R(c,16,-25,3,1,'#d8c8a0');
R(c,1+off,-7,2,7,'#6a4020');R(c,4-off,-7,2,7,'#6a4020');R(c,10+off,-7,2,7,'#6a4020');R(c,13-off,-7,2,7,'#6a4020');
if(lead){c.globalAlpha=.5;disc(c,20,-16,5,'#ff3030');c.globalAlpha=1}
c.restore()}
function deer(c,x,y,s,t,lead){if(!RSOK)return reindeerOld(c,x,y,s*1.5,t,lead);
var f=Math.floor(t/2)&3,dx=Math.round(x),dy=Math.round(y-RH*s);c.imageSmoothingEnabled=false;
c.drawImage(RS,f*RW,0,RW,RH,dx,dy,Math.round(RW*s),Math.round(RH*s));
if(lead){c.globalAlpha=.4+.15*Math.sin(t/3);disc(c,Math.round(dx+RN[f][0]*s),Math.round(dy+RN[f][1]*s),Math.round(4*s)+1,'#ff3030');c.globalAlpha=1}}
function sleigh(c,x,y,t){var i,k,rx;
R(c,x-2,y,38,2,'#d8b040');R(c,x+31,y-3,4,3,'#d8b040');R(c,x+34,y-5,2,3,'#f0d060');
R(c,x+2,y-12,28,10,'#c01820');R(c,x+2,y-12,28,2,'#e84040');R(c,x+2,y-3,28,2,'#801010');R(c,x+2,y-8,28,1,'#f0c040');
R(c,x+27,y-16,5,6,'#c01820');R(c,x-2,y-17,5,10,'#c01820');R(c,x-2,y-17,5,2,'#e84040');
R(c,x+5,y-20,9,8,'#8a5a30');R(c,x+6,y-21,7,2,'#a87040');R(c,x+8,y-23,3,3,'#f0c040');
R(c,x+14,y-17,5,5,'#30a850');R(c,x+16,y-17,1,5,'#ffffff');R(c,x+14,y-15,5,1,'#ffffff');
R(c,x+19,y-16,4,4,'#3070e0');R(c,x+20,y-16,1,4,'#f0f0f0');
R(c,x+20,y-22,7,10,'#d02020');R(c,x+21,y-27,5,5,'#f4c8a0');R(c,x+21,y-24,5,3,'#ffffff');R(c,x+24,y-26,1,1,'#202020');
R(c,x+20,y-31,7,4,'#d02020');R(c,x+19,y-28,9,2,'#ffffff');R(c,x+26,y-32,3,3,'#ffffff');
R(c,x+25,y-18,6,2,'#d02020');R(c,x+30,y-19,2,3,'#f4c8a0');
for(i=0;i<2;i++){rx=x+40+i*(RSOK?52:24);
R(c,x+34,y-10,rx-x-34+(RSOK?8:0),1,'#f0c040');
deer(c,rx,y+2,1,t+i*3,i===1)}
trail(c,x-4,y-10,t,9,11,3)}
function gift(c,x,y,col,t,s){x=Math.round(x);y=Math.round(y);var h=Math.max(3,Math.round(4*s)),rb=Math.max(2,Math.round(s*1.5));
R(c,x-h-1,y-h-1,h*2+2,h*2+2,'#0c0c24');R(c,x-h,y-h,h*2,h*2,col);R(c,x-Math.floor(rb/2),y-h,rb,h*2,'#ffffff');R(c,x-h,y-Math.floor(rb/2),h*2,rb,'#ffffff');
R(c,x-rb-1,y-h-rb,rb,rb,'#ffffff');R(c,x+1,y-h-rb,rb,rb,'#ffffff');if((t>>1)%2)R(c,x-h-3,y-h-3,2,2,'#ffffff')}
function ball(c,x,y,col,t,s){x=Math.round(x);y=Math.round(y);var r=Math.max(3,Math.round(4*s)),q=Math.max(1,Math.round(s));
disc(c,x,y,r+1,'#0c0c24');disc(c,x,y,r,col);R(c,x-Math.round(r*.5),y-Math.round(r*.55),q+1,q+1,'#ffffff');R(c,x-r+1,y+Math.round(r*.2),r*2-2,q,'#ffe8a0');
R(c,x-1,y-r-3,3,3,'#f0c040');R(c,x,y-r-4,1,1,'#f0c040');if((t>>1)%2)R(c,x+r,y-r,2,2,'#ffffff')}
function boom(c,x,y,age,sz){var a=1-age/16,k,ang,d,r,SC=['#ffe060','#ffffff','#ff5050','#60e060','#ffb030'];if(a<=0)return;x=Math.round(x);y=Math.round(y);
if(sz>1.5&&age<3){c.globalAlpha=.4*(1-age/3);R(c,0,0,W,H,'#fff6c0');c.globalAlpha=1}
c.globalAlpha=a*.8;disc(c,x,y,Math.round((6+age*2.4)*sz),'#ff7a20');
c.globalAlpha=Math.min(1,a*1.3);disc(c,x,y,Math.round((4+age*1.6)*sz),'#ffd040');disc(c,x,y,Math.max(1,Math.round((3+age*.8)*sz)),'#fff6c0');
c.globalAlpha=a;c.strokeStyle='#fff0a0';c.lineWidth=2;c.beginPath();c.arc(x,y,Math.round((5+age*3.2)*sz),0,6.283);c.stroke();
for(k=0;k<9;k++){ang=k*.698+age*.04;d=(6+age*4.2)*sz;r=Math.max(1,Math.round((2+(k%3)*2)*sz*(1-age/20)));star(c,x+Math.cos(ang)*d,y+Math.sin(ang)*d*.8,r,SC[k%5])}
for(k=0;k<8;k++){ang=k*.785+1;d=age*5.5*sz;disc(c,Math.round(x+Math.cos(ang)*d),Math.round(y+Math.sin(ang)*d*.8+age*age*.12),Math.max(1,Math.round(1.6*sz)),k%2?'#e03030':'#30a850')}
star(c,x,y,Math.max(2,Math.round((9+age*.6)*sz*(1-age/16))),'#ffffff');c.globalAlpha=1}
function say(h){try{SL.info.innerHTML+=h}catch(e){}}
function endHit(){var wasBoss=SL.boss,extra='';
if(wasBoss){run.bossHP-=5;run.bossHits=Math.ceil((10-Math.max(run.bossHP,0))/run.bossDmg);ehp=Math.max(0,run.bossHP)/10;
if(run.bossHP<=0){extra=bossKill();killFx(true)}else{eflash=20;shk=14;fl.push({t:'-5 PV',x:200,y:70,c:'#ffe060',life:60})}}
else{run.en.hp=0;ehp=0;killFx(false)}
if(extra)say(extra);save();try{hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog())}catch(e){}}
function finish(){var wasBoss=SL.boss;SL=null;scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
function stepSleigh(f){var g=geo(),i,x,y,u,s,q,age,SY=60+Math.round(Math.sin(f/5)*2),t=T;dim(f);
if(sxf(f)<330)sleigh(cx,sxf(f),SY,t);
for(i=0;i<SLG.length;i++){var f0=SLG[i];
if(f===f0)SL.g[i]={x0:sxf(f)+24,y0:SY-26,tx:g.tx+(i-3.5)*6,ty:g.ty+((i%2)?-6:6)};
q=SL.g[i];if(!q)continue;u=(f-f0)/13;
if(u>=0&&u<1){s=lerp(.8,2.8,u*u);x=lerp(q.x0,q.tx,u);y=lerp(q.y0,q.ty,u)-Math.sin(Math.PI*u)*20;
R(cx,Math.round(x-12*u*4),Math.round(y+2),Math.round(10*u*4),1,'#ffe060');
if(i%2)ball(cx,x,y,GC[i],t,s);else gift(cx,x,y,GC[i],t,s)}
else if(u>=1){age=f-f0-13;if(age===0){eflash=i===7?16:8;shk=i===7?22:9;try{sfx(i===7?'special':'block')}catch(e){}}if(age<16)boom(cx,q.tx,q.ty,age,i===7?1.9:1.2)}}}
function stepHerd(f){var g=geo(),i,j,k,x,y,fx,lift,age,h,ord=[3,1,0,2],t=T,S2=2;dim(f);
cx.globalAlpha=.35;for(k=0;k<10;k++)R(cx,((f*34+k*61)%380)-30,96+k*8,26,1,'#ffffff');cx.globalAlpha=1;
for(j=0;j<4;j++){i=ord[j];x=-100+8*(f-2)-i*40;fx=x+RW*S2;lift=Math.round(Math.max(0,30-Math.abs(fx-g.tx-10)*.5));y=HY[i]-lift;
if(x>-110&&x<340){trail(cx,x+8,y-RH*S2*.5,t+i*5,8,13,4);deer(cx,x,y,S2,t+i*3,i===0)}
if(SL.h[i]===undefined&&fx>=g.tx-14){SL.h[i]=f}}
for(i=0;i<4;i++){h=SL.h[i];if(h===undefined)continue;age=f-h;
if(age===0){eflash=i===3?16:9;shk=i===3?22:10;try{sfx(i===3?'special':'block')}catch(e){}}
if(age<16)boom(cx,g.tx+((i%2)?8:-8),g.ty+(i-1.5)*8,age,i===3?1.9:1.3)}}
function stepSL(){var f=SL.f;if(SL.v==='herd')stepHerd(f);else stepSleigh(f);
if(f===SL.tk)endHit();
if(f>=SL.end){finish();return}
SL.f++}
function startSpecial(bs,info,sp,fb){var wasBoss=run.boss,g=wasBoss?30:10,herd=Math.random()<.5;
bs.forEach(function(b){b.disabled=true});if(sp&&sp.remove)sp.remove();if(fb&&fb.remove)fb.remove();
run.charge=0;run.specials++;S.gold+=g;run.earned+=g;
SL={f:0,boss:wasBoss,info:info,g:[],h:[],v:herd?'herd':'sleigh',tk:herd?60:72,end:herd?90:98};
try{sfxx('special')}catch(e){}
fl.push({t:herd?'🦌 ASSAUT DES RENNES !':'🎅 TRAÎNEAU DU PÈRE NOËL !',x:6,y:50,c:'#ffe060',life:90});
info.innerHTML+='<hr><span class="gold">'+(herd?'🦌 Une horde de rennes de Noël déferle au premier plan et charge l’ennemi ! ':'🎅 Le traîneau du Père Noël fonce et bombarde l’ennemi de cadeaux et de boules de Noël explosifs ! ')+(wasBoss?'Le dragon encaisse un choc colossal.':'L’ennemi est terrassé sans combat.')+' +'+g+' or</span>';
save();try{hud(prog())}catch(e){}}
function decorateAsk(){if(!elf()||!run||SL)return;
var sp=[].slice.call(scr.children).filter(function(b){return b.tagName==='BUTTON'&&/SORT/.test(b.innerHTML)})[0];
if(sp)sp.innerHTML='🎅 <b>ATTAQUE SPÉCIALE</b> <span class="dim">(surprise de Noël : '+(run.boss?'retire la moitié de la vie du dragon':'tue l’ennemi sans question')+')</span>'}
/* ---------- Arsenal du lutin : haches et bonnets ---------- */
var EN={sw1:'Hache d’acier',sw2:'Hache du dragon',sw3:'Hache runique',sh1:'Bonnet de feutre',sh2:'Bonnet givré',sh3:'Bonnet du Pôle'},EIDS=['sw1','sw2','sw3','sw4','sw5','sh1','sh2','sh3'];
function eName(id,t){return EN[id]||String(t).replace(/^(Épée|Lame)/,'Hache').replace(/^Bouclier/,'Bonnet')}
function eDesc(d){return String(d||'').replace(/bouclier de chêne/gi,'bonnet de feutre').replace(/\b[lL][’']épée/g,'la hache').replace(/\bboucliers?\b/gi,'bonnet').replace(/\bépées?\b/gi,'hache').replace(/sort élémentaire/gi,'attaque spéciale')}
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
try{var ocs=window.castSpell;if(typeof ocs==='function')window.castSpell=function(bs,info,sp,fb){if(elf()&&typeof run!=='undefined'&&run&&!SL&&Array.isArray(bs)&&info&&sp&&ENM[kind])return startSpecial(bs,info,sp,fb);return ocs.apply(this,arguments)}}catch(e){}
try{var oas=window.ask;if(typeof oas==='function')window.ask=function(){var r=oas.apply(this,arguments);try{decorateAsk()}catch(e){}return r}}catch(e){}
try{var oh0=window.heroState0;if(typeof oh0==='function')window.heroState0=function(){if(SL)return SL.f<SL.tk?{pose:'ready',t:T,special:1}:{pose:'cheer',t:T};return oh0.apply(this,arguments)}}catch(e){}
try{var osc=window.scene;if(typeof osc==='function')window.scene=function(){var r=osc.apply(this,arguments);if(SL){try{if(typeof mode!=='undefined'&&mode!=='quiz')SL=null;else stepSL()}catch(e){SL=null}}return r}}catch(e){}
try{var obk=window.bossKill;if(typeof obk==='function')window.bossKill=function(){var r=obk.apply(this,arguments);return elf()&&typeof r==='string'?r.replace('Lame du dragon','Hache du dragon').replace('Bouclier de chêne','Bonnet de feutre'):r}}catch(e){}
try{var oar=window.arsenal;if(typeof oar==='function')window.arsenal=function(){var sv=elf()?swapIn():null,r;try{r=oar.apply(this,arguments)}finally{if(sv)swapOut(sv)}try{fixTexts()}catch(e){}return r}}catch(e){}
})();
