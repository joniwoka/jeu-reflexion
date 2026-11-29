/* Sprites v1.33.0 : paladin et mage en planches PNG (8 images de 56x46) */
(function(){
var CW=56,CH=46,SH={},OLD={paladin:drawPaladin,mage:drawMage};
function load(k){var im=new Image();im.onload=function(){SH[k]=im};im.src='hero_'+k+'.png'}
load('paladin');load('mage');
function drawSheet(key,c,x,y,sc,st){
if(!st||typeof st!=='object')st={pose:st?'attack':'idle',t:Date.now()/16,p:.5,glow:!!st};
var im=SH[key];if(!im)return OLD[key](c,x,y,sc,st);
var pose=st.pose||'idle',t=st.t||0,p=st.p||0,sin=Math.sin,cos=Math.cos,mage=key==='mage';
var fr=0,dx=0,dy=0,sx=1,sy=1,al=1,hop=0;
if(pose==='walk'){fr=1+(Math.floor(t/5)%4)}
else if(pose==='attack'){fr=mage?(p<.3?5:p<.85?6:5):(p<.3?5:p<.65?6:7);dx=(p>.35&&p<.8)?2:0}
else if(pose==='ready')fr=5;
else if(pose==='cheer'||pose==='win'){fr=mage?6:5;hop=Math.abs(sin(t/(pose==='win'?9:6)))*(pose==='win'?6:4);dy=-Math.round(hop)}
else if(pose==='hurt'){dx=-3;dy=1;al=(Math.floor(t/3)%2)?.55:1}
else if(pose==='tired'){dx=1;dy=1}
else if(pose==='weak'){sy=.78;dx=2}
else if(pose==='dead'){sy=.5;sx=1.12;dx=3;al=.85}
else dy=sin(t/16)>0?0:1;
c.save();c.translate(st.flip?x+40*sc:x,y);c.scale(st.flip?-sc:sc,sc);
if(st.special){c.globalAlpha=.22+.1*sin(t/2);disc(c,22,28,27,'#a0e0ff');c.globalAlpha=.18;disc(c,22,28,18,'#fff');c.globalAlpha=1}
R(c,8,CH-1,26,2,'rgba(0,0,0,.35)');
c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al;c.translate(22+dx,CH+dy);c.scale(sx,sy);
c.drawImage(im,fr*CW,0,CW,CH,-22,-CH,CW,CH);
c.restore();
if(st.block){c.globalAlpha=.7;disc(c,31,29,5,'#fff');c.globalAlpha=1}
if(pose==='cheer'||pose==='win')for(var i=0;i<6;i++)R(c,Math.round(20+cos(t/20+i*1.05)*22),Math.round(16+sin(t/17+i)*14),2,2,i%2?'#fff':'#ffe060');
if(pose==='walk')for(var j=0;j<3;j++)R(c,Math.round(8-((t+j*5)%14)),CH-2-j,2,1,'#c8b890');
c.restore()}
drawPaladin=function(c,x,y,sc,st){drawSheet('paladin',c,x,y,sc,st)};
drawMage=function(c,x,y,sc,st){drawSheet('mage',c,x,y,sc,st)};
})();
