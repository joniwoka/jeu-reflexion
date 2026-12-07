/* Sprites v1.36.1 : planches PNG (8 images 56x46), arme toujours visible, heros a gauche dans les menus, sort "Pluie d'etoiles" securise ; v1.49.7 : la pluie d'etoiles tombe de la gauche vers la droite ; v1.49.17 : le mage lance une boule d'energie sur place (attaque classique) au lieu de foncer et de frapper ; v1.49.18 : boule visee au centre reel de l'ennemi, traine en comete ; v1.49.20 : le pendentif cyan du collier de fuite n'est plus dessine sur les heros ; v1.50.28 : ORB (halo et depart de la boule du mage) recale sur le haut du sceptre de la nouvelle planche de la mage */
(function(){
var CW=56,CH=46,SH={},need=2;
var ORB={0:[32,28],1:[29,24],2:[29,24],3:[30,20],4:[32,26],5:[10,3],6:[49,21],7:[49,21]};
var BLD={0:[25,28],1:[25,28],2:[27,28],3:[26,28],4:[27,28],5:[20,8],6:[42,29],7:[40,30]};
function done(){if(--need<=0&&window.__heroOpen)window.__heroOpen()}
function load(k){var im=new Image();im.onload=function(){SH[k]=im;done()};im.onerror=function(){if(window.showErr)showErr('sprite '+k+' introuvable');done()};im.src='hero_'+k+'.png?v='+(self.APP_VERSION||'0')}
load('paladin');load('mage');
function drawSheet(key,c,x,y,sc,st){
if(!st||typeof st!=='object')st={pose:st?'attack':'idle',t:Date.now()/16,p:.5,glow:!!st};
var im=SH[key];if(!im)return;
var mage=key==='mage',pose=st.pose||'idle',t=st.t||0,p=st.p||0,sin=Math.sin,cos=Math.cos,DEG=Math.PI/180,swt=st.sw||0;
var fr=5,dx=0,dy=0,rot=0,al=1,hop=0,lie=false,run=0,slash=0,w;
var br=sin(t/16)>0?0:1;
var el=(st.el&&typeof PXEL!=='undefined')?PXEL[st.el]:null;
var gcl=el?el[0]:(mage?'#7ad8ff':['#a0e0ff','#80c0ff','#ff9a30','#c060ff'][swt]);
if(pose==='walk'){fr=1+(Math.floor(t/5)%4);run=1;dx=1}
else if(pose==='ready'){dy=br;if(st.block)dx=3}
else if(pose==='tired'){dy=1;rot=6;dx=1}
else if(pose==='weak'){dy=2;rot=15;dx=2}
else if(pose==='hurt'){rot=-10;dx=-3;al=(Math.floor(t/3)%2)?.5:1}
else if(pose==='dead'){lie=true}
else if(pose==='cheer'||pose==='win'){w=pose==='win';hop=Math.round(Math.abs(sin(t/(w?9:6)))*(w?6:4));fr=(Math.floor(t/(w?9:6)/Math.PI)%2)?6:5}
else if(pose==='attack'){
if(mage){fr=p<.3?5:p<.85?6:5;dx=(p>.3&&p<.85)?2:0}
else if(p<.3){fr=5;dx=-1}else if(p<.55){fr=6;dx=3}else if(p<.82){fr=7;dx=4}else{fr=5}
if(!mage&&p>.3&&p<.9)slash=1}
else{dy=br}
c.save();c.translate(st.flip?x+40*sc:x,y);c.scale(st.flip?-sc:sc,sc);
if(st.special){c.globalAlpha=.22+.1*sin(t/2);disc(c,22,28,27,gcl);c.globalAlpha=.18;disc(c,22,28,18,'#fff');c.globalAlpha=1}
var shw=26-Math.round(hop*1.2);R(c,Math.round(22-shw/2),CH-1,shw,2,'rgba(0,0,0,.35)');
c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al;
if(lie){c.translate(44,CH-12);c.rotate(-Math.PI/2)}else{c.translate(22+dx,CH+dy-hop);c.rotate(rot*DEG)}
c.drawImage(im,fr*CW,0,CW,CH,-22,-CH,CW,CH);
c.restore();
if(!lie){
var oy=dy-hop,ox=dx;
if(rot===0){
if(mage){if(st.glow||st.special||el||pose==='attack'||pose==='ready'||pose==='idle'||pose==='cheer'||pose==='win'){var o=ORB[fr]||ORB[0],ocx=Math.round(o[0]+ox),ocy=Math.round(o[1]+oy);c.globalAlpha=.22+.1*sin(t/6);disc(c,ocx,ocy,8,gcl);c.globalAlpha=.4+.15*sin(t/5);disc(c,ocx,ocy,4,'#fff');c.globalAlpha=1}}
else if(st.glow||st.special||el||pose==='attack'){var b=BLD[fr]||BLD[0];c.globalAlpha=.16+.08*sin(t/6);disc(c,Math.round(b[0]+ox),Math.round(b[1]+oy),6,gcl);c.globalAlpha=1;for(var i=0;i<3;i++)R(c,Math.round(b[0]+ox+cos(t/5+i*2.1)*6),Math.round(b[1]+oy+sin(t/4+i*2.1)*6),1,1,i%2?'#ffffff':gcl)}}
if(slash){var sx=26+dx,sy=22+oy,a0=-135,a1=-135+185*Math.min(1,Math.max(0,(p-.3)/.55)),rr=mage?26:28,sc2=mage?(el?el[1]:gcl):(swt===3?'#d8a0ff':swt===2?'#ffd060':'#ffffff');for(var a=a0;a<=a1;a+=7){var kk=(a-a0)/(a1-a0||1);c.globalAlpha=.15+.6*kk;R(c,Math.round(sx+cos(a*DEG)*rr),Math.round(sy+sin(a*DEG)*rr),3,3,sc2)}c.globalAlpha=1}
if(pose==='tired'||pose==='weak')R(c,31+ox,9+oy+((t>>1)%10),1,2,'#9ad8ff');
if(st.block){c.globalAlpha=.7;disc(c,36+dx,28+oy,5,'#fff');c.globalAlpha=1}
if(pose==='cheer'||pose==='win')for(var j=0;j<6;j++)R(c,Math.round(20+cos(t/20+j*1.05)*22),Math.round(16+sin(t/17+j)*14),2,2,j%2?'#fff':'#ffe060');
if(run)for(var d=0;d<3;d++)R(c,Math.round(8-((t+d*5)%14)),CH-2-d,2,1,'#c8b890')}
c.restore()}
/* ---------- Attaque classique du mage : il reste sur place et lance une boule d'energie ---------- */
function mageCast(st){return !!(st&&st.pose==='attack'&&!st.special&&typeof S!=='undefined'&&S&&S.hero==='mage')}
var BB={};
function enemyCenter(k){
var E=ENM[k],ex=(k==='dragon'?132:312-E.w*2),ey=134-E.h*2,r=BB[k];
if(!r){r=[E.w,E.h];
try{var OX=90,OY=90,w=Math.ceil(E.w*2)+OX+60,h=Math.ceil(E.h*2)+OY+40,cv=document.createElement('canvas'),c,d,i,j,x0=1e9,x1=-1,y0=1e9,y1=-1;
cv.width=w;cv.height=h;c=cv.getContext('2d');E.f(c,OX,OY,2);d=c.getImageData(0,0,w,h).data;
for(j=0;j<h;j++)for(i=0;i<w;i++)if(d[(j*w+i)*4+3]>180){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}
if(x1>=0)r=[(x0+x1+1)/2-OX,(y0+y1+1)/2-OY]}catch(err){}
BB[k]=r}
return{x:ex+r[0],y:ey+r[1]}}
window.mageBallPos=function(p,x,y,sc){
if(!(p>=.2&&p<=.86)||typeof ENM==='undefined'||typeof kind==='undefined'||!ENM[kind])return null;
var o=ORB[6],t=enemyCenter(kind),sx=x+(o[0]+3)*sc,sy=y+o[1]*sc,u=Math.min(1,(p-.2)/.6),e=u*u*(3-2*u);
return{x:sx+(t.x-sx)*e,y:sy+(t.y-sy)*e-Math.sin(Math.PI*u)*6,sx:sx,sy:sy,u:u,e:e}};
function drawBall(c,x,y,sc,st){
var p=st.p||0,b=window.mageBallPos(p,x,y,sc);if(!b)return;
var el=(st.el&&typeof PXEL!=='undefined')?PXEL[st.el]:null,col=el?el[0]:(['#7ad8ff','#80c0ff','#ffb050','#d890ff'][st.sw||0]||'#7ad8ff'),t=st.t||0,N=14,k,q,a,i,bx=Math.round(b.x),by=Math.round(b.y);
c.save();c.globalCompositeOperation='lighter';
for(k=N;k>=1;k--){q=window.mageBallPos(Math.max(.2,p-k*.012),x,y,sc);if(!q)continue;a=1-k/(N+1);c.globalAlpha=.5*a*a;disc(c,Math.round(q.x),Math.round(q.y),Math.max(1,Math.round(5*a)),col)}
c.globalAlpha=.16;disc(c,bx,by,12,col);c.globalAlpha=.3;disc(c,bx,by,8,col);
c.globalCompositeOperation='source-over';c.globalAlpha=1;
disc(c,bx,by,5,col);disc(c,bx,by,3,'#ffffff');disc(c,bx,by,2,'#ffffff');
for(i=0;i<3;i++){q=window.mageBallPos(Math.max(.2,p-(4+i*3)*.012),x,y,sc);if(q)R(c,Math.round(q.x+Math.sin(t/2+i*2.1)*4),Math.round(q.y+Math.cos(t/2.3+i*1.7)*4),1,1,i%2?'#ffffff':col)}
if(b.u>=1){c.globalAlpha=.4;disc(c,bx,by,13,col);c.globalAlpha=.85;disc(c,bx,by,7,'#ffffff')}
c.restore()}
function install(){
window.drawPaladin=function(c,x,y,sc,st){drawSheet('paladin',c,x,y,sc,st)};
window.drawMage=function(c,x,y,sc,st){drawSheet('mage',c,x,y,sc,st)};
window.drawHeroU=function(c,x,y,sc,st,mg){drawSheet(mg?'mage':'paladin',c,x,y,sc,st)};
window.drawHero=function(c,x,y,sc,st){var m=(typeof mode!=='undefined')?mode:'';if(m==='home'||m==='title'||m==='shop'||m==='gal')x=8;
var cast=mageCast(st)&&typeof atk!=='undefined'&&atk>0&&typeof lunge==='function';if(cast)x-=lunge(atk);
drawSheet((typeof S!=='undefined'&&S&&S.hero==='mage')?'mage':'paladin',c,x,y,sc,st);if(cast)drawBall(c,x,y,sc,st)}}
install();window.addEventListener('load',install);
/* ---------- Pluie d'etoiles : 1 sort elementaire sur 3, 5 secondes, tue l'ennemi (boss compris) ---------- */
var STAR=null,DUR=5,KILL=3.8;
function sparkle(c,x,y,r,col){R(c,x-r,y,r*2+1,1,col);R(c,x,y-r,1,r*2+1,col);var d=r>>1;if(d<1)d=1;R(c,x-d,y-d,d*2+1,d*2+1,col)}
function starTarget(){var E=ENM[kind],D=kind==='dragon',ex=D?132:312-E.w*2;return{tx:ex+E.w,ty:134-E.h,tw:E.w,th:E.h}}
function drawStar(c){
var e=(performance.now()-STAR.t0)/1000;if(e>=DUR){STAR=null;return}
var o=starTarget(),tx=o.tx,ty=o.ty,i,k,u,x,y,rd=Math.round,rn=rnd;
var sh=(e>KILL&&e<KILL+.8)?6:(e>1.2&&e<KILL)?1.5:0;
c.save();if(sh)c.translate(rd((Math.random()-.5)*sh*2),rd((Math.random()-.5)*sh));
var dark=e<.6?e/.6*.4:e<KILL?.4:Math.max(0,.4-(e-KILL)*.5);
c.globalAlpha=dark;R(c,-8,-8,W+16,H+16,'#080430');c.globalAlpha=1;
if(e<KILL){c.globalAlpha=(e<.6?e/.6:1)*(.25+.1*Math.sin(e*14));R(c,76,0,5,48,'#fff0a0');c.globalAlpha=1;
for(i=0;i<8;i++){y=48-((e*60+i*17)%48);R(c,76+rd(Math.sin(e*5+i)*5),rd(y),1,2,'#ffe060')}}
var N=110;
for(i=0;i<N;i++){var ts=.6+Math.pow(i/N,.85)*3.0,gx=tx+(rn(i+11)-.5)*o.tw*2.4,gy=Math.max(12,Math.min(136,ty+(rn(i+57)-.35)*o.th*1.5));u=(e-ts)/.5;
if(u>=0&&u<1){x=gx-(1-u)*120;y=gy-(1-u)*190;
for(k=1;k<=5;k++){var uu=u-k*.025;if(uu<0)break;c.globalAlpha=.5*(1-k/6);R(c,rd(gx-(1-uu)*120),rd(gy-(1-uu)*190),2,2,'#ffd040')}
c.globalAlpha=1;sparkle(c,rd(x),rd(y),2+(i%3),i%2?'#fff6a0':'#ffd040')}
else if(u>=1&&u<1.5){var f=(u-1)*2;c.globalAlpha=1-f;disc(c,rd(gx),rd(gy),rd(5*(1-f))+1,'#fff6c0');for(k=0;k<8;k++)R(c,rd(gx+Math.cos(k*.785)*f*16),rd(gy+Math.sin(k*.785)*f*10),2,2,k%2?'#fff':'#ffd040');c.globalAlpha=1;
if(!STAR.hit[i]){STAR.hit[i]=1;if(!edead)eflash=Math.max(eflash,3);if(i%5===0)shk=Math.max(shk,4)}}}
if(e>=3&&e<KILL){u=(e-3)/(KILL-3);x=tx-(1-u)*140;y=ty-(1-u)*220;
for(k=14;k>=0;k--){var uk=Math.max(0,u-k*.012);c.globalAlpha=(1-k/15)*.5;disc(c,rd(tx-(1-uk)*140),rd(ty-(1-uk)*220),Math.max(2,rd(12-k*.5)),'#ffe060')}
c.globalAlpha=.4;disc(c,rd(x),rd(y),22,'#fff0a0');c.globalAlpha=1;disc(c,rd(x),rd(y),12,'#ffe060');disc(c,rd(x),rd(y),8,'#fff');sparkle(c,rd(x),rd(y),16,'#fff')}
if(e>=KILL){var ee=e-KILL,life=Math.max(0,1-ee/1.2),fa=ee<.08?1:Math.max(0,1-(ee-.08)/.55);
if(ee<.5){c.globalAlpha=.25*(1-ee/.5);R(c,-8,-8,W+16,H+16,'#ff8020');c.globalAlpha=1}
var r1=rd(Math.sin(Math.min(1,ee/.7)*Math.PI/2)*(o.tw*1.3+40));
c.globalAlpha=.55*life;disc(c,tx,ty,r1,'#c03010');c.globalAlpha=.7*life;disc(c,tx,ty,rd(r1*.78),'#ff7a20');c.globalAlpha=.85*life;disc(c,tx,ty,rd(r1*.55),'#ffd040');c.globalAlpha=life;disc(c,tx,ty,rd(r1*.3),'#fff6c0');c.globalAlpha=1;
c.globalAlpha=.3*life;c.fillStyle='#fff0a0';for(k=0;k<12;k++){var a1=k*.5236+ee*.8,a2=a1+.07,L=60+ee*230;c.beginPath();c.moveTo(tx,ty);c.lineTo(tx+Math.cos(a1)*L,ty+Math.sin(a1)*L);c.lineTo(tx+Math.cos(a2)*L,ty+Math.sin(a2)*L);c.fill()}c.globalAlpha=1;
for(k=0;k<3;k++){var re=ee-k*.12;if(re>0&&re<.9){var rr=rd(re*260);c.globalAlpha=Math.max(0,1-re/.9)*.9;c.strokeStyle=k?'#ffe060':'#ffffff';c.lineWidth=3-k*.7;c.beginPath();c.ellipse(tx,ty+8,rr,rr*.45,0,0,6.283);c.stroke();c.globalAlpha=1}}
for(i=0;i<46;i++){var a=rn(i+300)*6.283,spd=60+rn(i+400)*170;c.globalAlpha=life;sparkle(c,rd(tx+Math.cos(a)*spd*ee),rd(ty+Math.sin(a)*spd*ee*.8+120*ee*ee),1+(i%3?0:2),i%3===0?'#fff':i%3===1?'#ffd040':'#ff8a30')}
c.globalAlpha=1;
for(i=0;i<40;i++){c.globalAlpha=Math.min(1,ee*2)*life;R(c,rd(rn(i+700)*W),rd((rn(i+800)*H+ee*45)%H),1,1,i%2?'#fff6a0':'#ffd040')}c.globalAlpha=1;
if(fa>0){c.globalAlpha=fa;R(c,-8,-8,W+16,H+16,'#fffbe0');c.globalAlpha=1}}
c.restore()}
function safeStar(c){c.save();try{drawStar(c)}catch(err){STAR=null;c.globalAlpha=1;if(window.showErr)showErr('etoiles (dessin): '+err.message)}c.restore()}
function castStar(bs,info,sp,fb){
var wasBoss=run.boss;bs.forEach(function(b){b.disabled=true});sp.remove();if(fb)fb.remove();
run.charge=0;run.specials++;STAR={t0:performance.now(),hit:{}};
sfxx('special');setTimeout(function(){sfxx('charge')},3000);setTimeout(function(){sfxx('special')},KILL*1000);
var g=wasBoss?30:10,extra='';S.gold+=g;run.earned+=g;
if(wasBoss){run.bossHP=0;run.bossHits=run.bossNeed;extra=bossKill()}else{run.en.hp=0}
setTimeout(function(){ehp=0;shk=Math.max(shk,30);killFx(wasBoss)},KILL*1000);
fl.push({t:"✦ PLUIE D'ÉTOILES ✦",x:30,y:50,c:'#ffe060',life:120});
info.innerHTML+="<hr><span class='gold'>✦ Une pluie d'étoiles s'abat du ciel ! "+(wasBoss?"Le dragon est anéanti d'un seul coup.":"L'ennemi est anéanti sans combat.")+" +"+g+" or</span>"+extra;
save();hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog());
setTimeout(function(){scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))},DUR*1000)}
var ocs=window.castSpell,oh0=window.heroState0,osc=window.scene,ohs=window.heroState;
if(typeof ohs==='function')window.heroState=function(){var o=ohs.apply(this,arguments);if(o&&typeof o==='object')o.amu=0;return o};
if(typeof ocs==='function')window.castSpell=function(bs,info,sp,fb){if(!STAR&&typeof run!=='undefined'&&run&&Array.isArray(bs)&&info&&sp&&typeof sp.remove==='function'&&ENM[kind]&&(run.boss||run.en)&&Math.random()<1/3){try{return castStar(bs,info,sp,fb)}catch(err){STAR=null;if(window.showErr)showErr('etoiles (sort): '+err.message)}}return ocs.apply(this,arguments)};
if(typeof oh0==='function')window.heroState0=function(){if(STAR){var e=(performance.now()-STAR.t0)/1000;return e<KILL?{pose:'ready',t:T,special:1}:{pose:'cheer',t:T}}return oh0.apply(this,arguments)};
if(typeof osc==='function')window.scene=function(){osc.apply(this,arguments);if(STAR)safeStar(cx)};
})();
