/* Sprites v1.35.0 : paladin et mage (planches PNG 8 images de 56x46). Arme toujours visible, aucun ancien dessin, demarrage differe jusqu'au chargement des planches */
(function(){
var CW=56,CH=46,SH={},need=2;
var ORB={0:[29,24],1:[27,20],2:[27,21],3:[27,21],4:[29,21],5:[31,14],6:[35,17],7:[31,25]};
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
if(p>.3&&p<.9)slash=1}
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
if(st.amu){R(c,24+ox,20+oy,1,2,'#f8d838');R(c,23+ox,22+oy,3,3,st.amu===2?'#707890':'#40e0ff');if(st.amu===1)R(c,24+ox,23+oy,1,1,'#fff')}
if(slash){var sx=26+dx,sy=22+oy,a0=-135,a1=-135+185*Math.min(1,Math.max(0,(p-.3)/.55)),rr=mage?26:28,sc2=mage?(el?el[1]:gcl):(swt===3?'#d8a0ff':swt===2?'#ffd060':'#ffffff');for(var a=a0;a<=a1;a+=7){var kk=(a-a0)/(a1-a0||1);c.globalAlpha=.15+.6*kk;R(c,Math.round(sx+cos(a*DEG)*rr),Math.round(sy+sin(a*DEG)*rr),3,3,sc2)}c.globalAlpha=1}
if(pose==='tired'||pose==='weak')R(c,31+ox,9+oy+((t>>1)%10),1,2,'#9ad8ff');
if(st.block){c.globalAlpha=.7;disc(c,36+dx,28+oy,5,'#fff');c.globalAlpha=1}
if(pose==='cheer'||pose==='win')for(var j=0;j<6;j++)R(c,Math.round(20+cos(t/20+j*1.05)*22),Math.round(16+sin(t/17+j)*14),2,2,j%2?'#fff':'#ffe060');
if(run)for(var d=0;d<3;d++)R(c,Math.round(8-((t+d*5)%14)),CH-2-d,2,1,'#c8b890')}
c.restore()}
function install(){
window.drawPaladin=function(c,x,y,sc,st){drawSheet('paladin',c,x,y,sc,st)};
window.drawMage=function(c,x,y,sc,st){drawSheet('mage',c,x,y,sc,st)};
window.drawHeroU=function(c,x,y,sc,st,mg){drawSheet(mg?'mage':'paladin',c,x,y,sc,st)};
window.drawHero=function(c,x,y,sc,st){drawSheet((typeof S!=='undefined'&&S&&S.hero==='mage')?'mage':'paladin',c,x,y,sc,st)}}
install();window.addEventListener('load',install);
})();
