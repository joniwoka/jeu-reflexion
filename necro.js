/* v1.50.41 (chimere agrandie, echelle 2) / v1.50.39 : heros « Nécromancien » (S.hero==='necro'), sans arme. (1) Sprite du heros : planche 56x46 (8 images : debout, marche x4, pose pretee, geste 1 et geste 2 du bras) integree en base64, dessinee directement (aucune arme, aucun arc de coup). (2) Volatile hybride jaune-orange (planche 40x40 de 7 images : 5 positions d'ailes, elan, charge) constamment anime : il vole a cote du heros en battant des ailes, avec un halo blanc-gris et des etincelles. (3) Coup simple : le volatile fonce sur l'ennemi en laissant une traine blanche et grise puis revient ; le heros reste sur place. (4) Attaque elementaire (effet identique a celle des autres heros : l'ennemi est tue, le dragon perd la moitie de sa vie), 2 fois sur 3 : un trou noir s'ouvre, une chimere en sort et crache un jet de feu bleute ; 1 fois sur 3 : un trou noir s'ouvre sous les pieds de l'ennemi et des mains sombres le poussent a l'interieur. La description de l'attaque speciale n'est pas affichee avant son declenchement. (5) Equipement du paladin renomme : orbes et talismans, avec icones. Charge par version.js avant flow.js ; si l'image n'est pas chargee, rien n'est dessine pour ce heros. */
(function(){
if(window.__nec)return;window.__nec=1;
var B1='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',B2='iVBORw0KGgoAAAANSUhEUgAAARgAAAAoCAMAAAASXRWnAAAASFBMVEUAAADvtlHSlVL5x1K6m3nkpFDSsYP812eugVj901exjWeHZUnCjFfXo1zIom/94YPImGLzyGsAAAAAAAAAAAAAAAAAAAAAAAAdMLA4AAAAGHRSTlMA//////////////////////8AAAAAAAAZxwiVAAAE80lEQVR42u1Z224lOQhsML5fuvv/f3YLJ5ndh23jUY5GGenwlEgIm6K6DJzjeNvb3va2t73tbX/I6huCL0st/fff6xUxi+x6ivxcZFonz/yFTvLtBcDwFX4Bv/b819EI+Tvn76FdrKMTk8uO6Jr8acm/gIae+gifqS8JwzT2cv2Kt2OXbGCHo5cRa2L25BzFSKjulRKl7+IiJXmXuYfJnvR8zYsTRTPjIkFa87RLrquxecN2jUHriCBMjtGBNTkm4FgC129/Sp4IEZUNkio9xhOv5/ZgscV3hvm+A00rvEHDgtv57JYRU+qTMQCGjkBAJpXvIuNdzATAr2NwGY9ICwiTnXPDQoZyRia0A02hxmSySxK76Fy8F44NRcN3hDxyPAah2rf7LjAgvpsBS/BNUnoEEMyCRRUieSRW6Z4ATIw3d6unCCWhylmRkbpOGudq6Y5a15TJ2cU6OjvPZ18RrG1UzenXmSE0oKDz8XpUaS2JAqh5PBFVLsRTTkdilZylCM6a5DiOUlbML6DVrSUJSZ4SqlAZUBXgZB4g91k9L9WauJkqMxnj8hXwVyV+Ltz0c+WAhNCTTIvecPolcJqoLHVVgYFwaeayeDj1ZOeEXY/lkQT6MHnldOL7PENP68+EqJnvdXaICcY0OgOXVeG0xKXQXc/xmCzcYC434Zho1QIoIEgYAc8aZQWg1w85+TP5Z6A1mGc9OZxLnqLPKZdmnEpdMRoPNiK6efAR6upNBDA0C1J6eVYOnz8QTCucxydltHR8nktmoWfzgMafISwSqRXR0ADjik8tR0OLPKtGXet3te54VQ9GPC2J9RbrwRp1WZADnQyp49pvfLROszU77TYUfhxNr8oNfu4h3rj6ZChEFbLaC7SI+ZRlfzR7D/OCZTraeXz4+UUiIQRcEv1iUR08V44DvhDxtHGusgYqHM+HUnjCs5/RdcQzRnS19w2NXlJVagJtnHFyQJ9cE0X7fqgwHM9VH6iPiMPTAP1d4TKoz66I0eKd9qnoup27n+oFQ5Z4/LVNZgjHUjpQEMFzub6gXrH7yZdswQcbrbF7jicSMNZEnfp8W35xQR9++HkQxtgmDOUgNQAoy2Y7TeXgZhFw9D4doZjnMl39OnFBs1MNs8Tc3KLBCnGONp4bPpGFnoYbPIEjJLwaw0/XQYkYj7bVn4RwgQZk1nfO6x69wvJh1TFEz63JuGFAj/rp+PwlkcdX7nmueBbxAvkbXaUvH37VmESyA8i1VgvDMOBljFJBW9kMXDTh5Q0h5cTmBYELIJyt08JP04jUgrWJlN7BF7a3HQHUQsS5bMCxRunm3dZ7iYE0TiT8EfA5E2ig4mKPhaGzpmIljJY4s734KgI6k+0X7jhHyBcs7n6l8YsIS5hlzBlkY72jFLRkcn5L5DcWE6Jdk7m+C/cczjy/Chfk26OLfmN5PDCF7CzwRD53O9bijpk2joWk2n5QewZhIpfjdcjoioB3SqdDyNiKiEbRdhQezLJzbvFsLseCR33pdYSZVN0D5rj6oJ1Mjs7XjhhJkdY2FrOXFDb2wjKEoubxQmAwkfbstxa0Q+RqG2QVno5if3SbizRgWGzie3abu/pdyojfXf7vhizHHzd2Hg8dv/KXL1Ca+Qf/lLZJK1T3YuLwSmTmcPX3I3OF0jAB/fU1fjkyqn8i8gbmf1T6bW9720+wfwDsYCj/D6moTwAAAABJRU5ErkJggg==';
var NG=new Image(),BD=new Image(),NGo=0,BDo=0,CW=56,CH=46,SN=null,odh=null,FLAP=[0,1,2,3,4,3,2,1],ENF=null,ENK=null;
NG.onload=function(){NGo=1};BD.onload=function(){BDo=1};
NG.src='data:image/png;base64,'+B1;BD.src='data:image/png;base64,'+B2;
function nec(){try{return S.hero==='necro'}catch(e){return false}}
function lerp(a,b,u){return a+(b-a)*u}
function ez(u){u=u<0?0:u>1?1:u;return u*u*(3-2*u)}
function tnow(){try{return T}catch(e){return Date.now()/16}}
/* ---------- heros ---------- */
function drawNec(c,x,y,sc,st){
if(!NGo)return;
var pose=st.pose||'idle',t=st.t||0,p=st.p||0,sin=Math.sin,cos=Math.cos,DEG=Math.PI/180,fr=5,dx=0,dy=0,rot=0,al=1,hop=0,lie=false,run=0,w,br=sin(t/16)>0?0:1,j,d;
if(pose==='walk'){fr=1+(Math.floor(t/5)%4);run=1;dx=1}
else if(pose==='ready'){dy=br;if(st.block)dx=3}
else if(pose==='tired'){dy=1;rot=6;dx=1}
else if(pose==='weak'){dy=2;rot=15;dx=2}
else if(pose==='hurt'){rot=-10;dx=-3;al=(Math.floor(t/3)%2)?.5:1}
else if(pose==='dead'){lie=true}
else if(pose==='cheer'||pose==='win'){w=pose==='win';hop=Math.round(Math.abs(sin(t/(w?9:6)))*(w?6:4));fr=(Math.floor(t/(w?9:6)/Math.PI)%2)?6:5}
else if(pose==='attack'){fr=p<.3?6:p<.82?7:5;dx=(p>=.3&&p<.82)?1:0}
else dy=br;
c.save();c.translate(st.flip?x+40*sc:x,y);c.scale(st.flip?-sc:sc,sc);
if(st.special){c.globalAlpha=.2+.08*sin(t/2);disc(c,22,28,27,'#7f9cff');c.globalAlpha=.16;disc(c,22,28,18,'#ffffff');c.globalAlpha=1}
var shw=26-Math.round(hop*1.2);R(c,Math.round(22-shw/2),CH-1,shw,2,'rgba(0,0,0,.35)');
c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al;
if(lie){c.translate(44,CH-12);c.rotate(-Math.PI/2)}else{c.translate(22+dx,CH+dy-hop);c.rotate(rot*DEG)}
c.drawImage(NG,fr*CW,0,CW,CH,-22,-CH,CW,CH);
c.restore();
if(!lie){
if(pose==='tired'||pose==='weak')R(c,31+dx,9+dy+((t>>1)%10),1,2,'#9ad8ff');
if(st.block){c.globalAlpha=.7;disc(c,36+dx,28+dy,5,'#fff');c.globalAlpha=1}
if(pose==='cheer'||pose==='win')for(j=0;j<6;j++)R(c,Math.round(20+cos(t/20+j*1.05)*22),Math.round(16+sin(t/17+j)*14),2,2,j%2?'#fff':'#ffe060');
if(run)for(d=0;d<3;d++)R(c,Math.round(8-((t+d*5)%14)),CH-2-d,2,1,'#c8b890')}
c.restore()}
/* ---------- volatile hybride ---------- */
function burst(c,x,y,k){var i,a;x=Math.round(x);y=Math.round(y);c.globalAlpha=.55*(1-k);disc(c,x,y,Math.round(8+k*14),'#ffffff');c.globalAlpha=.4*(1-k);disc(c,x,y,Math.round(14+k*20),'#c8ccd6');c.globalAlpha=1-k;
for(i=0;i<8;i++){a=i*.785+k;R(c,Math.round(x+Math.cos(a)*(6+k*26)),Math.round(y+Math.sin(a)*(6+k*20)),2,2,i%2?'#ffffff':'#c8ccd6')}c.globalAlpha=1}
function trail(c,sx,sy,px,py,fade){var i,N=16,dxx=sx-px,dyy=sy-py,L=Math.sqrt(dxx*dxx+dyy*dyy)||1,K=Math.min(1,110/L),q,s,j;
for(i=1;i<=N;i++){q=i/N*K;s=Math.max(2,Math.round(13*(1-i/(N+1))));c.globalAlpha=Math.max(0,.62*(1-i/(N+1))*fade);R(c,Math.round(px+dxx*q-s/2),Math.round(py+dyy*q-s/2),s,s,i%2?'#ffffff':'#bfc4cf')}
for(j=-2;j<=2;j++){c.globalAlpha=.4*fade;R(c,Math.round(px-70*K+(j%2?10:0)),Math.round(py+j*5+dyy*.05),Math.round(60*K)+((j+3)*4),1,j%2?'#ffffff':'#aab0bc')}
c.globalAlpha=1}
function drawBird(c,x,y,sc,st){
if(!BDo)return;
var pose=st.pose||'idle',tt=tnow(),sin=Math.sin,cos=Math.cos,f=FLAP[Math.floor(tt/3)&7],hx=11+sin(tt/17)*1.8,hy=14+sin(tt/11)*2.2,i,flip=false,dash=0,fade=1,tg=null,p;
if(pose==='walk'){hx=12;hy=12.5+sin(tt/4)*1.2}
else if(pose==='cheer'||pose==='win'){hx=22+cos(tt/14)*15;hy=5+sin(tt/9)*3}
else if(pose==='dead'){hx=27;hy=17+sin(tt/8)*2}
else if(pose==='hurt'){hx=5;hy=12}
else if(pose==='tired'||pose==='weak'){hx=13;hy=18+sin(tt/9)*1.5}
if(st.special){hx=14+sin(tt/6)*3;hy=9+sin(tt/5)*3}
var bx=x+hx*sc,by=y+hy*sc,hb=bx,hby=by,wx=x+53*sc,wy=y+18*sc,tx=0,ty=0;
if(pose==='attack'&&!st.special&&typeof st.p==='number'){
p=st.p;tg=window.mageBallPos?window.mageBallPos(.86,x,y,sc):null;tx=tg?tg.x:x+190;ty=tg?tg.y:y+50;
if(p<.3){var u=ez(p/.3);bx=lerp(hb,wx,u);by=lerp(hby,wy,u);f=5}
else if(p<.8){var u2=(p-.3)/.5,e=u2*u2;bx=lerp(wx,tx,e);by=lerp(wy,ty,e);f=6;dash=1}
else{var u3=ez((p-.8)/.2);bx=lerp(tx,hb,u3);by=lerp(ty,hby,u3);flip=true;fade=1-u3;dash=2}}
if(dash===1)trail(c,wx,wy,bx,by,1);
else if(dash===2)trail(c,wx,wy,bx,by,fade*.6);
c.globalAlpha=.2+.07*sin(tt/6);disc(c,Math.round(bx),Math.round(by),Math.round(17*sc),'#9aa0ad');
c.globalAlpha=.3+.08*sin(tt/5);disc(c,Math.round(bx),Math.round(by),Math.round(12*sc),'#e8ecf4');
c.globalAlpha=.3;disc(c,Math.round(bx),Math.round(by),Math.round(7*sc),'#ffffff');c.globalAlpha=1;
for(i=0;i<5;i++){var a=tt/19+i*1.26,rr=(12+(i%3)*4)*sc*.9;if(((tt>>3)+i)%3)R(c,Math.round(bx+cos(a)*rr),Math.round(by+sin(a*1.2)*rr*.8),i%2?2:1,i%2?2:1,'#ffffff')}
c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(bx),Math.round(by));c.scale(flip?-1:1,1);c.drawImage(BD,f*40,0,40,40,Math.round(-20*sc),Math.round(-20*sc),40*sc,40*sc);c.restore();
if(tg&&pose==='attack'&&st.p>.76&&st.p<.94)burst(c,tx,ty,(st.p-.76)/.18)}
function installHero(){
var cur=window.drawHero;if(typeof cur!=='function'||cur.__nec)return;odh=cur;
window.drawHero=function(c,x,y,sc,st){
if(!nec())return odh.apply(this,arguments);
if(!st||typeof st!=='object')st={pose:st?'attack':'idle',t:Date.now()/16,p:.5,glow:!!st};
var m=(typeof mode!=='undefined')?mode:'';if(m==='home'||m==='title'||m==='shop'||m==='gal')x=8;
if(st.pose==='attack'&&!st.special&&typeof atk!=='undefined'&&atk>0&&typeof lunge==='function')x-=lunge(atk);
drawNec(c,x,y,sc,st);try{drawBird(c,x,y,sc,st)}catch(e){}};
window.drawHero.__nec=1;for(var k in cur){try{window.drawHero[k]=cur[k]}catch(e){}}}
/* ---------- chimere (sprite pixel art du jeu) ---------- */
function chim(v){return pxSprite('chim'+v,58,46,function(g){var R2=PXR,BL=['#a8bcff','#7690f0','#4f66c8','#34479a','#202c66'],MN=R2.ghost,DK=['#101030','#101030','#101030','#101030','#101030'];
pxPoly(g,[[24,22],[12,9],[17,12],[19,3],[26,10],[32,6],[32,22]],R2.violet,[.5,.8]);
pxLine(g,24,22,12,9,1,R2.bone);pxLine(g,24,22,19,3,1,R2.bone);pxLine(g,24,22,32,6,1,R2.bone);
pxLine(g,8,31,3,27,3,R2.green);pxLine(g,3,27,3,18,3,R2.green);pxLine(g,3,18,7,13,3,R2.green);pxBall(g,9,11,3.2,2.6,R2.green);pxS(g,10,10,'#101030');pxS(g,13,12,'#ff4060');
pxBox(g,6,37,6,8,BL,1);pxBox(g,14,38,6,7,BL,1);
pxBall(g,19,31,14,9,BL);pxBall(g,12,30,8,8,BL);
pxBox(g,26,37,6,8,BL,1);pxBox(g,33,37,6,8,BL,1);
[[5,43],[13,44],[25,43],[32,43]].forEach(function(f){pxBox(g,f[0],f[1],8,2,R2.bone,1)});
pxBall(g,36,22,9,10,MN);
pxLine(g,24,25,25,13,4,MN);pxBall(g,26,11,4.6,4.2,MN);
pxPoly(g,[[22,8],[19,1],[25,6]],R2.bone,[.5,.8]);pxPoly(g,[[28,7],[30,1],[32,8]],R2.bone,[.5,.8]);pxS(g,28,11,'#101030');pxS(g,30,13,'#a0a8c8');
pxBall(g,40,23,7,6.6,BL);
pxPoly(g,[[43,21],[53,24],[53,29],[43,29]],BL,[.4,.9]);
pxS(g,41,20,'#ffe060');pxS(g,42,20,'#ffe060');pxS(g,42,21,'#101030');pxS(g,52,23,'#101030');
pxTri(g,38,12,6,2,R2.bone);
if(v==='a'){pxPoly(g,[[44,26],[53,26],[52,34],[44,30]],DK,[.3,.9]);pxPoly(g,[[46,27],[51,27],[50,32]],['#e8faff','#a8e8ff','#58b8ff','#58b8ff','#2f5fff'],[.3,.9]);for(var i=0;i<3;i++)pxTri(g,46+i*2,26,2,.8,R2.bone)}
else{pxBox(g,45,28,7,1,DK,0);pxS(g,46,29,'#f0f0ff');pxS(g,50,29,'#f0f0ff')}})}
/* ---------- attaque elementaire ---------- */
function geo(){var E=ENM[kind],D=kind==='dragon',ex=D?132:312-E.w*2;return{tx:ex+E.w,ty:134-E.h,E:E}}
function dim(f){var a=Math.min(1,f/8)*Math.min(1,(SN.end-f)/10)*.28;if(a<=0)return;cx.globalAlpha=a;R(cx,0,0,W,H,'#0a0640');cx.globalAlpha=1}
function hole(c,x,y,rw,t,op){var w=rw*op,h=Math.max(1,Math.round(w*.3)),i,a,r;if(w<2)return;x=Math.round(x);y=Math.round(y);
c.save();c.globalAlpha=.35*op;c.fillStyle='#7a5ae0';c.beginPath();c.ellipse(x,y,w+6,h+3,0,0,6.2832);c.fill();
c.globalAlpha=1;c.fillStyle='#2a1a5a';c.beginPath();c.ellipse(x,y,w,h,0,0,6.2832);c.fill();
c.fillStyle='#0a0618';c.beginPath();c.ellipse(x,y,w*.82,h*.8,0,0,6.2832);c.fill();
c.fillStyle='#000000';c.beginPath();c.ellipse(x,y+.5,w*.6,h*.6,0,0,6.2832);c.fill();
for(i=0;i<12;i++){a=t/11+i*.5236;r=1-((t/14+i*.37)%1);R(c,Math.round(x+Math.cos(a)*w*.95*r),Math.round(y+Math.sin(a)*h*.95*r),1,1,i%2?'#b8a0ff':'#6a4ad0')}
c.restore()}
function hand(c,x,y,len,t,k){var j,xx,ty,e='#5a46a0',d='#150f2c',s=k%2?1:-1;if(len<3)return;
for(j=0;j<len;j+=2){xx=Math.round(x+Math.sin(j/7+t/6+k)*3+s*j*.05);R(c,xx-3,y-j-2,6,3,e);R(c,xx-2,y-j-2,4,3,d)}
xx=Math.round(x+Math.sin(len/7+t/6+k)*3+s*len*.05);ty=y-len;
R(c,xx-5,ty-5,10,7,e);R(c,xx-4,ty-5,8,6,d);
for(j=0;j<4;j++){var fy=ty-11-(((t>>2)+j+k)%3===0?1:0)-((j===1||j===2)?2:0);R(c,xx-5+j*3,fy,2,7,e);R(c,xx-5+j*3,fy+1,1,6,d)}
R(c,xx+(s>0?5:-8),ty-3,3,2,e);R(c,xx+(s>0?5:-7),ty-3,2,2,d)}
function jet(c,sx,sy,tx,ty,k,t){var i,N=22,u,px,py,r,dxx=tx-sx,dyy=ty-sy;
for(i=0;i<=N;i++){u=i/N;px=sx+dxx*u+Math.sin(t/2+i*1.3)*2*u;py=sy+dyy*u+Math.cos(t/2.2+i)*2*u;r=Math.round((3+u*8)*k);
c.globalAlpha=.45*k;disc(c,Math.round(px),Math.round(py),r+3,'#2f5fff');c.globalAlpha=.8*k;disc(c,Math.round(px),Math.round(py),r+1,'#58b8ff');c.globalAlpha=k;disc(c,Math.round(px),Math.round(py),Math.max(1,r-1),'#e8faff')}
for(i=0;i<10;i++){u=((t*.07+i*.1)%1);R(c,Math.round(sx+dxx*u+Math.sin(i*3+t/3)*6),Math.round(sy+dyy*u+Math.cos(i*2+t/3)*6),2,2,i%2?'#e8faff':'#58b8ff')}c.globalAlpha=1}
function wrapEnemy(){var E=ENM[kind];ENK=kind;ENF=E.f;E.f=function(c,x,y,s){if(!SN||SN.v!=='hole'||!SN.sink)return ENF.call(this,c,x,y,s);c.save();c.beginPath();c.rect(0,0,W,SN.hy+1);c.clip();ENF.call(this,c,x,y+SN.sink,s);c.restore()}}
function unwrapEnemy(){try{if(ENK&&ENF)ENM[ENK].f=ENF}catch(e){}ENK=null;ENF=null}
function say(h){try{SN.info.innerHTML+=h}catch(e){}}
function endHit(){var wasBoss=SN.boss,extra='';
if(wasBoss){run.bossHP-=5;run.bossHits=Math.ceil((10-Math.max(run.bossHP,0))/run.bossDmg);ehp=Math.max(0,run.bossHP)/10;
if(run.bossHP<=0){extra=bossKill();killFx(true)}else{eflash=20;shk=14;fl.push({t:'-5 PV',x:200,y:70,c:'#ffe060',life:60})}}
else{run.en.hp=0;ehp=0;killFx(false)}
if(extra)say(extra);save();try{hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog())}catch(e){}}
function finish(){var wasBoss=SN.boss;unwrapEnemy();SN=null;scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
function abort(){unwrapEnemy();SN=null}
function stepSN(){var f=SN.f,t=tnow(),g=geo(),i,op,rise,CS=2,sp,hS,top,mx,my,k,len,n,hx0;dim(f);
if(SN.v==='chim'){
op=f<22?ez(f/22):f>=112?1-ez((f-112)/14):1;
rise=f<22?0:f<52?ez((f-22)/30):f<100?1:1-ez((f-100)/20);
hole(cx,SN.hx,SN.hy,SN.rw,t,op);
sp=chim(f>=52&&f<104?'a':'i');hS=(46+2)*CS;top=SN.hy-hS+(1-rise)*hS+2;
if(rise>0){cx.save();cx.beginPath();cx.rect(0,0,W,SN.hy+2);cx.clip();pxBlit(cx,sp,Math.round(SN.hx-30*CS),Math.round(top),CS,false);cx.restore()}
mx=SN.hx-30*CS+53*CS;my=top+25*CS;
if(f>=58&&f<102){k=Math.min(1,(f-58)/8)*(f>96?(102-f)/6:1);jet(cx,mx,my,g.tx,g.ty,k,t);
if(f>=SN.tk&&f<SN.tk+22){if(f%6===0&&!edead)eflash=Math.max(eflash,3);k=(f-SN.tk)/22;burst(cx,g.tx,g.ty,Math.min(1,k*1.5)*.6)}}
if(f===58){try{sfx('special')}catch(e){}}}
else{
op=f<24?ez(f/24):f>=70?1-ez((f-70)/22):1;
var smax=SN.boss?22:g.E.h*2+12,lmax=SN.boss?30:g.E.h*2*.6+14;
SN.sink=f<30?0:f<62?ez((f-30)/32)*smax:(SN.boss?smax*(1-ez((f-62)/12)):smax);
len=f<18?0:f<56?ez((f-18)/38)*lmax:f<70?lmax:lmax*(1-ez((f-70)/18));
hole(cx,SN.hx,SN.hy,SN.rw,t,op);
n=Math.max(4,Math.min(9,Math.round(g.E.w/7)));
for(i=0;i<n;i++){hx0=SN.hx-SN.rw*.8+i*(SN.rw*1.6/(n-1));hand(cx,hx0,SN.hy+(i%2?2:0),len*(.75+.25*((i*5)%3)/2),t,i)}
if(f===30){try{sfx('special')}catch(e){}}}
if(f===SN.tk){try{sfx('special')}catch(e){}if(SN.v==='chim'){}}
if(f===SN.tk)endHit();
if(f>=SN.end){finish();return}
SN.f++}
function start(bs,info,sp,fb){var wasBoss=run.boss,g=wasBoss?30:10,ch=Math.random()<2/3,gg=geo();
bs.forEach(function(b){b.disabled=true});if(sp&&sp.remove)sp.remove();if(fb&&fb.remove)fb.remove();
run.charge=0;run.specials++;S.gold+=g;run.earned+=g;
SN={f:0,boss:wasBoss,info:info,v:ch?'chim':'hole',tk:ch?74:62,end:ch?128:94,hx:ch?150:gg.tx,hy:ch?136:134,rw:ch?46:Math.max(30,gg.E.w+8),sink:0};
if(!ch)wrapEnemy();
try{sfxx('special')}catch(e){}
fl.push({t:ch?'🔮 CHIMÈRE !':'🕳 TROU NOIR !',x:6,y:50,c:'#a8bcff',life:90});
info.innerHTML+='<hr><span class="gold">'+(ch?'🔮 Un trou noir s’ouvre, une chimère en surgit et crache un jet de flammes bleutées sur l’ennemi ! ':'🕳 Un trou noir s’ouvre sous les pieds de l’ennemi : des mains sombres le poussent à l’intérieur ! ')+(wasBoss?'Le dragon encaisse un choc colossal.':'L’ennemi est englouti sans combat.')+' +'+g+' or</span>';
save();try{hud(prog())}catch(e){}}
function decorateAsk(){if(!nec()||!run||SN)return;
var sp=[].slice.call(scr.children).filter(function(b){return b.tagName==='BUTTON'&&/SORT/.test(b.innerHTML)})[0];
if(sp)sp.innerHTML='🔮 <b>ATTAQUE SPÉCIALE</b> <span class="dim">(surprise : '+(run.boss?'retire la moitié de la vie du dragon':'tue l’ennemi sans question')+')</span>'}
/* ---------- carte du heros ---------- */
var DESC='Invocateur sans arme, accompagné d’un volatile hybride qui charge les ennemis. Son attaque spéciale est une surprise.';
function card(){try{var r=scr.querySelector('.hrow');if(!r||r.querySelector('.ncb'))return;
var b=btn('<b>🔮 Nécromancien</b><div class="dim">'+DESC+'</div>',function(){S.hero='necro';save();try{themePick()}catch(e){}},'hsel ncb'+(S.hero==='necro'?' sel':''));b.style.gridColumn='1/-1';r.appendChild(b)}catch(e){}}
/* ---------- equipement : orbes et talismans ---------- */
var EN={sw1:'Orbe de brume',sw2:'Orbe du dragon',sw3:'Orbe runique',sh1:'Talisman de lin',sh2:'Talisman givré',sh3:'Talisman du gardien'},EIDS=['sw1','sw2','sw3','sw4','sw5','sh1','sh2','sh3'];
function eName(id,t){return EN[id]||String(t).replace(/^(Épée|Lame)/,'Orbe').replace(/^Bouclier/,'Talisman')}
function eDesc(d){return String(d||'').replace(/bouclier de chêne/gi,'talisman de lin').replace(/\b[lL][’']épée/g,'l’orbe').replace(/\bboucliers?\b/gi,'talisman').replace(/\bépées?\b/gi,'orbe').replace(/sort élémentaire/gi,'attaque spéciale')}
function swapIn(){var sv={},i,id;for(i=0;i<EIDS.length;i++){id=EIDS[i];if(typeof CAT==='undefined'||!CAT[id])continue;sv[id]={t:CAT[id].t,d:CAT[id].d,ico:(typeof ICO==='object'?ICO[id]:undefined)};
CAT[id].t=eName(id,CAT[id].t);CAT[id].d=eDesc(CAT[id].d);
try{if(typeof ICF==='object'&&ICF['n'+id]&&typeof mkIc==='function')ICO[id]=mkIc('n'+id)}catch(e){}}return sv}
function swapOut(sv){var id;for(id in sv){CAT[id].t=sv[id].t;CAT[id].d=sv[id].d;try{if(sv[id].ico===undefined)delete ICO[id];else ICO[id]=sv[id].ico}catch(e){}}}
function fixTexts(){[].slice.call(scr.children).forEach(function(c){var h=c.innerHTML;if(typeof h!=='string')return;var n=h.replace(/(le lutin haches et bonnets|le brigand dagues et capes)\./,'$1, le nécromancien orbes et talismans.');
if(nec())n=n.replace('⚔ Épées','🔮 Orbes').replace('🛡 Boucliers','📿 Talismans');if(n!==h)c.innerHTML=n})}
function icons(){if(typeof ICF!=='object')return;
function orb(c1,c2,hl){return function(s){var x,y,d;for(y=2;y<=14;y++)for(x=2;x<=14;x++){d=Math.sqrt((x-8)*(x-8)+(y-8)*(y-8));if(d<=5.6)s(x,y,d>4.4?c2:c1);else if(d<=6.6&&(x+y)%2===0)s(x,y,hl)}s(6,6,'#ffffff');s(7,5,'#ffffff');s(6,7,hl)}}
function tal(bd,gm,ch){return function(s){var y,x,hw;for(y=1;y<=5;y++){s(4+y,y,ch);s(12-y,y,ch)}for(y=6;y<=13;y++){hw=Math.max(0,4-Math.floor((y-6)*.55));for(x=8-hw-1;x<=8+hw;x++)s(x,y,bd)}s(7,9,gm);s(8,9,gm);s(7,10,gm);s(8,10,gm);s(7,8,'#ffffff')}}
ICF.nsw1=orb('#8aa8e8','#4a62b8','#c8d4ff');ICF.nsw2=orb('#ffb04a','#c06a20','#ffe0a0');ICF.nsw3=orb('#b8a0f0','#6a48c0','#e0d4ff');ICF.nsw4=orb('#f0e8a0','#c8a830','#fff8d0');ICF.nsw5=orb('#8ae8ff','#2a8ab8','#d8f8ff');
ICF.nsh1=tal('#9aa0b8','#a8bcff','#707890');ICF.nsh2=tal('#a8d0f0','#e8faff','#6a8aa8');ICF.nsh3=tal('#7a68c0','#ffe060','#4a3a88')}
/* ---------- installation ---------- */
try{if(typeof MutationObserver==='function'&&typeof scr!=='undefined'){new MutationObserver(card).observe(scr,{childList:true});card()}}catch(e){}
try{installHero()}catch(e){}
try{icons()}catch(e){}
try{var ocs=window.castSpell;if(typeof ocs==='function')window.castSpell=function(bs,info,sp,fb){if(nec()&&typeof run!=='undefined'&&run&&!SN&&Array.isArray(bs)&&info&&sp&&ENM[kind])return start(bs,info,sp,fb);return ocs.apply(this,arguments)}}catch(e){}
try{var oas=window.ask;if(typeof oas==='function')window.ask=function(){var r=oas.apply(this,arguments);try{decorateAsk()}catch(e){}return r}}catch(e){}
try{var oh0=window.heroState0;if(typeof oh0==='function')window.heroState0=function(){if(SN&&nec())return SN.f<SN.tk+4?{pose:'attack',p:.5,t:tnow(),special:1}:{pose:'cheer',t:tnow()};return oh0.apply(this,arguments)}}catch(e){}
try{var osc=window.scene;if(typeof osc==='function')window.scene=function(){var r=osc.apply(this,arguments);if(SN){try{if(typeof mode!=='undefined'&&mode!=='quiz')abort();else stepSN()}catch(e){abort()}}return r}}catch(e){}
try{var obk=window.bossKill;if(typeof obk==='function')window.bossKill=function(){var r=obk.apply(this,arguments);return nec()&&typeof r==='string'?r.replace('Lame du dragon','Orbe du dragon').replace('Bouclier de chêne','Talisman de lin'):r}}catch(e){}
try{var oar=window.arsenal;if(typeof oar==='function')window.arsenal=function(){var sv=nec()?swapIn():null,r;try{r=oar.apply(this,arguments)}finally{if(sv)swapOut(sv)}try{fixTexts()}catch(e){}return r}}catch(e){}
})();
