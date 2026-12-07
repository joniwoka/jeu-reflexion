/* v1.50.29 : attaque elementaire (paladin et mage) : (1) le heros reste sur place pendant tout le sort (plus d'elan vers l'ennemi) ; (2) un halo de lumiere incandescent (coeur blanc-dore, couronne orange, rayons et etincelles, teinte selon l'element) sort de l'arme : il grandit pendant la charge, puis une boule de lumiere part de l'arme vers l'ennemi avant l'apparition du sort. Le brigand n'est pas concerne. Charge par version.js. */
(function(){
var COL={fire:'#ff5a10',ice:'#5ad8ff',earth:'#d89a3a',bolt:'#fff060'};
var WP={mage:{5:[[10,3]],6:[[49,21]],7:[[49,21]]},pal:{5:[[14,7],[20,0]],6:[[45,23],[54,23]],7:[[45,23],[54,23]]}};
function hero(){try{return S.hero||'paladin'}catch(e){return 'paladin'}}
function lerp(a,b,u){return a+(b-a)*u}
function frameInfo(mage,st){var p=st.p||0,fr=5,dx=0;
if(st.pose==='attack'){if(mage){fr=p<.3?5:p<.85?6:5;dx=(p>.3&&p<.85)?2:0}else if(p<.3){fr=5;dx=-1}else if(p<.55){fr=6;dx=3}else if(p<.82){fr=7;dx=4}else{fr=5}}
return{fr:fr,dx:dx}}
function tgt(){try{var E=ENM[kind],D=kind==='dragon';return{x:(D?132:312-E.w*2)+E.w,y:134-E.h}}catch(e){return{x:250,y:90}}}
function halo(c,x,y,sc,st){
var mage=hero()==='mage',fi=frameInfo(mage,st),pts=(mage?WP.mage:WP.pal)[fi.fr]||WP.pal[5];
var tip=pts[pts.length-1],wx=x+(tip[0]+fi.dx)*sc,wy=y+tip[1]*sc,t=st.t||T,rd=Math.round,sin=Math.sin,cos=Math.cos;
var el=COL[spEl]||'#ff8a20',ch=spT>40,u,r,fade=spT<14?spT/14:1,k,i;
if(ch){u=(70-spT)/30;r=3+13*Math.pow(u,.8)}else{u=(40-spT)/40;r=16+8*sin(Math.PI*Math.min(1,u*1.4))}
r+=1.2*sin(t/2.3);
c.save();c.globalCompositeOperation='lighter';
if(!mage&&pts.length>1){for(k=0;k<=6;k++){c.globalAlpha=.5*fade*(ch?u:1);disc(c,rd(x+(lerp(pts[0][0],tip[0],k/6)+fi.dx)*sc),rd(y+lerp(pts[0][1],tip[1],k/6)*sc),rd(3+u*2),'#ffb030')}}
c.globalAlpha=.14*fade;disc(c,rd(wx),rd(wy),rd(r*2),el);
c.globalAlpha=.24*fade;disc(c,rd(wx),rd(wy),rd(r*1.35),'#ff8a20');
c.globalAlpha=.55*fade;disc(c,rd(wx),rd(wy),rd(r*.8),'#ffd860');
c.globalAlpha=.95*fade;disc(c,rd(wx),rd(wy),Math.max(1,rd(r*.4)),'#fffbe8');
c.globalAlpha=.8*fade;
for(i=0;i<8;i++){var a=t/22+i*Math.PI/4,len=r*(1.5+.5*sin(t/3+i));for(var d=r*.5;d<len;d+=3)R(c,rd(wx+cos(a)*d),rd(wy+sin(a)*d),2,2,(i%2)?'#fff0b0':'#ffb040')}
for(i=0;i<12;i++){var ph=(t*.9+i*9)%30,ang=i*2.4+t/12,rr=r*.6+ph*.9;c.globalAlpha=(1-ph/30)*fade;R(c,rd(wx+cos(ang)*rr),rd(wy+sin(ang)*rr*.8-ph*.5),2,2,(i%2)?'#ffffff':'#ffd040')}
if(!ch&&spT>34){var q=(40-spT)/6,e=q*q*(3-2*q),g=tgt(),px,py,qq,ee;
for(k=10;k>=1;k--){qq=Math.max(0,q-k*.06);ee=qq*qq*(3-2*qq);c.globalAlpha=(1-k/11)*.6*fade;disc(c,rd(lerp(wx,g.x,ee)),rd(lerp(wy,g.y,ee)-sin(Math.PI*qq)*6),Math.max(1,rd(6-k*.45)),'#ffb030')}
px=lerp(wx,g.x,e);py=lerp(wy,g.y,e)-sin(Math.PI*q)*6;
c.globalAlpha=.5;disc(c,rd(px),rd(py),9,el);c.globalAlpha=.9;disc(c,rd(px),rd(py),6,'#ffd860');c.globalAlpha=1;disc(c,rd(px),rd(py),3,'#ffffff')}
c.restore()}
function install(){
var dh=window.drawHero;if(typeof dh!=='function'||dh.__ef)return;
window.drawHero=function(c,x,y,sc,st){
var act=false;
try{act=typeof spT!=='undefined'&&spT>0&&st&&typeof st==='object'&&st.special&&typeof mode!=='undefined'&&mode==='quiz'&&hero()!=='rogue'}catch(e){}
if(act&&spT<=40)x-=Math.round(Math.sin((1-spT/40)*Math.PI)*120);
var r=dh.call(this,c,x,y,sc,st);
if(act){try{halo(c,x,y,sc,st)}catch(e){}}
return r};
window.drawHero.__ef=1;
for(var k in dh){try{window.drawHero[k]=dh[k]}catch(e){}}}
window.addEventListener('load',function(){setTimeout(function(){try{install()}catch(e){}},0)});
})();
