/* v1.48.0 : chateau (contours adoucis, couleurs fondues) et montagnes plus detaillees pour le decor classique (accueil, galerie, mode classique) */
(function(){
function PL(c,x,y,w,h,col){c.globalAlpha=.28;R(c,x-1,y-1,w+2,h+2,'#4a5488');c.globalAlpha=1;R(c,x,y,w,h,col)}
castle=function(c,x,y){var wall='#7480ae',wl='#8c98c6',tw='#7c88b8',tl='#9ca8d4';
PL(c,x,y+12,44,26,wall);R(c,x+2,y+14,8,22,wl);
[[x-8,y+2,12,36],[x+40,y+4,12,34],[x+16,y-10,12,48]].forEach(function(t){PL(c,t[0],t[1],t[2],t[3],tw);R(c,t[0]+1,t[1]+1,3,t[3]-2,tl);for(var k=0;k<t[2];k+=4)R(c,t[0]+k,t[1]-3,2,3,tw);R(c,t[0]+4,t[1]+8,3,6,'#ffd860');R(c,t[0]+4,t[1]+20,3,6,'#ffd860');tri(c,t[0]+t[2]/2,t[1]-16,13,8,'#b8506a','#8a3450')});
R(c,x+19,y-28,1,10,'#c8cee4');R(c,x+20,y-28,7,4,'#f8d838');R(c,x+16,y+24,12,14,'#3a3458');R(c,x+18,y+22,8,2,'#3a3458');
c.globalAlpha=.16;disc(c,x+22,y+36,30,'#aab4e0');c.globalAlpha=1};
ridge=function(c,base,amp,f1,f2,seed,cols,snow){var hs=[],x,y,lit,v,g1,d;
for(x=0;x<W+4;x++){v=(Math.sin(x*f1+seed)+Math.sin(x*f2+seed*2.3)*.6+1.6)/3.2;v=v*.93+Math.abs(Math.sin(x*f2*2.3+seed*1.7))*.09;hs[x]=Math.round(base-amp*v)}
for(x=0;x<W;x++){y=hs[x];lit=hs[x+2]>=hs[Math.max(0,x-2)];R(c,x,y,1,H-y,cols[lit?1:2]);R(c,x,y,1,2,cols[0]);
g1=(x*37+seed*11)%23;if(g1<3)R(c,x,y+3+g1*2,1,8+((x*7)%14),lit?cols[0]:cols[2]);
if(((x+seed)%5)===0)R(c,x,y+10+((x*3)%12),1,3,lit?cols[0]:cols[2]);
if(snow&&y<snow){d=Math.min(10,snow-y+3+((x*5)%3));R(c,x,y,1,d,lit?'#f4f8ff':'#c4cce8');if(!lit)R(c,x,y+d-2,1,2,'#aab4d8')}}};
try{['night','day'].forEach(function(k){var nb=buildBG(k),cc=BG[k].getContext('2d');cc.clearRect(0,0,W,H);cc.drawImage(nb,0,0)})}catch(e){}
})();
