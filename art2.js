/* v1.33.0 : le paladin en pixel art, le regard vers le ciel */
(function(){
var BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],W=320,H=180,OL='#0c0c24';
function R(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function G0(){return{p:new Array(W*H).fill(null)}}
function ps(G,x,y,c){x=Math.floor(x);y=Math.floor(y);if(c&&x>=0&&y>=0&&x<W&&y<H)G.p[y*W+x]=c}
function gp(G,x,y){x=Math.floor(x);y=Math.floor(y);return x>=0&&y>=0&&x<W&&y<H?G.p[y*W+x]:null}
function hx(h){var n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]}
function mix(a,b,t){var x=hx(a),y=hx(b);return '#'+[0,1,2].map(function(i){var v=Math.round(x[i]+(y[i]-x[i])*t);return(v<16?'0':'')+v.toString(16)}).join('')}
function cl(v,a,b){return v<a?a:v>b?b:v}
function T(r,s){return r[s<.16?0:s<.38?1:s<.62?2:s<.84?3:4]}
var SIL=['#ffffff','#e8ecff','#b8c4e8','#7c88b8','#464e84'],GOLD=['#fff8b0','#ffe060','#e8b820','#a87810','#6a4808'],BLUE=['#a8c4ff','#6a8aff','#3a62e0','#2444a8','#142870'],RED=['#ffa090','#e84848','#c02828','#881818','#500c0c'],SKIN=['#fff0dc','#ffd8b0','#f0b088','#c88060','#8a5038'],BROWN=['#d09860','#a87040','#7a4a28','#583018','#382010'],HAIR=['#fff0a0','#ffd860','#e8a830','#b07818','#704808'],ROCK=['#c8b8c8','#9a8aa8','#6e5e86','#4a3c66','#2c2244'],CLR=['#fff2cc','#ffc890','#f08a8a','#a8508a','#5e3080'];
function ball(G,cx,cy,rx,ry,r,o){o=o||{};var lx=o.lx==null?.55:o.lx,ly=o.ly==null?-.5:o.ly;for(var y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++){if(o.ymax!=null&&y>o.ymax)continue;if(o.ymin!=null&&y<o.ymin)continue;for(var x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){var nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry,d=nx*nx+ny*ny;if(d>1)continue;var z=Math.sqrt(1-d),v=nx*lx+ny*ly+z*.62;ps(G,x,y,T(r,1-cl((v+.1)/1.05,0,1)))}}}
function poly(G,pts,r,dir){dir=dir||[-.5,.8];var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(function(p){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});
var cx=(x0+x1)/2,cy=(y0+y1)/2,ext=Math.abs(dir[0])*(x1-x0)/2+Math.abs(dir[1])*(y1-y0)/2||1;
for(var y=Math.floor(y0);y<=Math.ceil(y1);y++){var xs=[],i;for(i=0;i<pts.length;i++){var a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=y+.5&&b[1]>y+.5)||(b[1]<=y+.5&&a[1]>y+.5))xs.push(a[0]+(y+.5-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
xs.sort(function(p,q){return p-q});for(var k=0;k+1<xs.length;k+=2)for(var x=Math.round(xs[k]);x<Math.round(xs[k+1]);x++){var s=cl(.5+((x+.5-cx)*dir[0]+(y+.5-cy)*dir[1])/ext*.5,0,1);ps(G,x,y,typeof r==='string'?r:T(r,s*.9+.05+(BAY[y&3][x&3]-7.5)/16*.1))}}}
function box(G,x,y,w,h,r,rad){rad=rad||0;for(var j=0;j<h;j++)for(var i=0;i<w;i++){var cx=i<rad?rad-i-.5:i>=w-rad?i-(w-rad)+.5:0,cy=j<rad?rad-j-.5:j>=h-rad?j-(h-rad)+.5:0;if(rad&&cx*cx+cy*cy>rad*rad)continue;var fx=w>1?i/(w-1):0,fy=h>1?j/(h-1):0;ps(G,x+i,y+j,typeof r==='string'?r:T(r,cl(.06+.55*(1-fx)+.3*fy,0,1)))}}
function line(G,x0,y0,x1,y1,w,c){var dx=x1-x0,dy=y1-y0,n=Math.max(Math.abs(dx),Math.abs(dy),1);for(var s=0;s<=n;s++){var px=x0+dx*s/n,py=y0+dy*s/n;for(var o=0;o<w;o++)ps(G,px+(Math.abs(dy)>Math.abs(dx)?o-(w>>1):0),py+(Math.abs(dy)>Math.abs(dx)?0:o-(w>>1)),typeof c==='string'?c:T(c,w>1?.15+.7*(o/(w-1)):.4))}}
function gradG(G,y0,y1,cols){for(var y=y0;y<y1;y++){var f=(y-y0)/(y1-y0)*(cols.length-1),i=Math.floor(f),fr=f-i;for(var x=0;x<W;x++)ps(G,x,y,fr>(BAY[y&3][x&3]+.5)/16?cols[Math.min(i+1,cols.length-1)]:cols[i])}}
function discD(G,cx,cy,r,col,d){for(var y=-r;y<=r;y++){var w=Math.floor(Math.sqrt(r*r-y*y));for(var x=-w;x<=w;x++)if((BAY[(cy+y)&3][(cx+x)&3]+.5)/16<d)ps(G,cx+x,cy+y,col)}}
function cloudG(G,cx,cy,rx,ry,sd){var bl=[],i,n=5+Math.floor(R(sd)*3);for(i=0;i<n;i++)bl.push([cx+(R(sd+i)-.5)*rx*1.5,cy+(R(sd+i*3)-.5)*ry*.8,rx*(.25+R(sd+i*7)*.3),ry*(.5+R(sd+i*5)*.5)]);bl.push([cx,cy+ry*.35,rx*.9,ry*.45]);
for(var y=Math.floor(cy-ry*1.6);y<=cy+ry*1.2;y++)for(var x=Math.floor(cx-rx*1.3);x<=cx+rx*1.3;x++){var inn=false;for(i=0;i<bl.length;i++){var q=bl[i],nx=(x-q[0])/q[2],ny=(y-q[1])/q[3];if(nx*nx+ny*ny<=1){inn=true;break}}if(!inn)continue;
var f=1-cl((y-(cy-ry*1.2))/(ry*2.4),0,1);ps(G,x,y,T(CLR,cl(f*.8+((cx-x)/rx)*.12+(BAY[y&3][x&3]-7.5)/16*.5,0,1)))}}
function ridgeG(G,base,amp,f1,f2,sd,c){for(var x=0;x<W;x++){var y=Math.round(base-amp*((Math.sin(x*f1+sd)+Math.sin(x*f2+sd*2.3)*.6+1.6)/3.2)),s=Math.round(base-amp*((Math.sin((x+3)*f1+sd)+Math.sin((x+3)*f2+sd*2.3)*.6+1.6)/3.2))-y;
for(var yy=y;yy<H;yy++){var d=yy-y,col=d<3?(s>0||d<1?c[0]:c[1]):d<14?c[1]:(BAY[yy&3][x&3]+.5)/16<(d-14)/22?c[2]:c[1];ps(G,x,yy,col)}}}
function flat(G,pts,col){poly(G,pts,col)}
function spark(G,x,y,c){ps(G,x,y,'#ffffff');ps(G,x-1,y,c);ps(G,x+1,y,c);ps(G,x,y-1,c);ps(G,x,y+1,c)}
function scene(){var G=G0(),x,y,i,k;
gradG(G,0,122,['#12104a','#2a1c70','#5a2a88','#a0408a','#e0607a','#ff9a70','#ffc880','#ffe8a8']);
for(i=0;i<60;i++){var sx=Math.floor(R(i*3)*W),sy=Math.floor(Math.pow(R(i*7+1),1.6)*54);if(R(i+9)>.35)ps(G,sx,sy,R(i)>.8?'#ffffff':'#c8c8ff')}
var SX=262,SY=68;discD(G,SX,SY,74,'#ff9a70',.16);discD(G,SX,SY,58,'#ffb070',.3);discD(G,SX,SY,44,'#ffc888',.5);discD(G,SX,SY,34,'#ffe0a0',.8);discD(G,SX,SY,24,'#ffeec0',1);discD(G,SX,SY,17,'#fff8e0',1);
for(k=0;k<9;k++){var ak=-Math.PI*(.06+.88*k/8),aw=.025+R(k+4)*.035;for(y=0;y<118;y++)for(x=0;x<W;x++){var an=Math.atan2(y-SY,x-SX);if(Math.abs(an-ak)<aw&&(BAY[y&3][x&3])<5&&Math.hypot(x-SX,y-SY)>30){var c0=gp(G,x,y);if(c0)ps(G,x,y,mix(c0,'#ffe0b0',.28))}}}
[[58,30,48,8,3],[150,18,64,7,8],[262,40,54,9,13],[112,58,40,6,19],[22,64,34,7,23],[196,76,62,7,29],[298,16,30,5,31],[28,22,26,5,37]].forEach(function(c){cloudG(G,c[0],c[1],c[2],c[3],c[4])});
ridgeG(G,112,44,.026,.06,2,['#e07a96','#a05088','#6a3a78']);
flat(G,[[192,62],[224,62],[214,70],[208,80],[202,70]],'#7a4a8a');flat(G,[[198,62],[198,52],[201,52],[201,48],[204,40],[207,48],[207,52],[210,52],[210,56],[214,56],[214,52],[218,52],[218,62]],'#8a5694');ps(G,204,36,'#ffe8a8');
ridgeG(G,124,32,.04,.09,5,['#c06a8a','#7a4a82','#4a3068']);
flat(G,[[152,50],[156,46],[160,50],[162,44],[168,40],[164,48],[170,50],[162,52],[160,56],[157,52]],'#2a1450');
[[60,40],[72,34],[84,44],[100,30]].forEach(function(b){ps(G,b[0],b[1],'#2a1450');ps(G,b[0]+1,b[1]+1,'#2a1450');ps(G,b[0]+2,b[1],'#2a1450');ps(G,b[0]-1,b[1]-1,'#2a1450')});
ridgeG(G,148,20,.05,.12,9,['#8a5a8a','#4e3a6e','#2e2252']);
for(y=138;y<170;y++)for(x=176;x<W;x++){if((BAY[y&3][x&3]+.5)/16<Math.max(0,.46-Math.abs(y-152)/38)){var c1=gp(G,x,y);if(c1)ps(G,x,y,mix(c1,'#f0b0a0',.4))}}
var ground=[[0,180],[0,129],[30,127],[80,128],[130,127],[162,127],[174,131],[180,142],[172,156],[180,170],[174,180]];
poly(G,ground,ROCK,[-.5,.8]);
for(i=0;i<420;i++){var rx=Math.floor(R(i*2.3)*176),ry=132+Math.floor(R(i*5.1)*48);if(gp(G,rx,ry)&&rx<172+Math.min(8,(ry-130)))ps(G,rx,ry,R(i)>.5?ROCK[3]:ROCK[1])}
for(i=0;i<9;i++)line(G,0,136+i*5+(i%2)*2,176-(i*3),138+i*5+(i%3)*2,1,ROCK[3]);
for(x=0;x<=176;x++){var gt=Math.round(127-Math.sin(x*.07)*1+(x>160?(x-160)*.55:0));for(y=0;y<5;y++)ps(G,x,gt+y,y===0?'#b8f070':y<2?'#6cc048':y<4?'#3e9a3a':'#2a7230');if(x%3===0&&R(x)>.4)ps(G,x,gt+5,'#2a7230')}
for(i=0;i<46;i++){var tx=Math.floor(R(i*4.1+3)*170),ty=127-Math.sin(tx*.07)*1,hh=3+Math.floor(R(i+11)*5);for(k=0;k<3;k++)line(G,tx+k,ty+1,tx+k+(k-1)*1+(R(i+k)>.5?1:0),ty-hh+k%2,1,['#9ae060','#5cb040','#3a8a34'][k])}
for(i=0;i<14;i++){var fx=Math.floor(R(i*7+2)*168),fy=130+Math.floor(R(i+5)*4);ps(G,fx,fy,['#ffffff','#ffd0e8','#fff0a0'][i%3]);ps(G,fx,fy+1,'#2a7230')}
for(x=70;x<124;x++)for(y=-3;y<=3;y++){var ex=(x-97)/26,ey=y/3;if(ex*ex+ey*ey<=1&&(BAY[(129+y)&3][x&3]+.5)/16<.55){var c2=gp(G,x,129+y);if(c2)ps(G,x,129+y,mix(c2,OL,.55))}}
var Hh=G0();
poly(Hh,[[88,64],[80,62],[66,66],[50,76],[36,92],[26,110],[24,124],[34,120],[38,128],[48,121],[56,127],[64,118],[72,122],[80,110],[86,96],[90,80]],RED,[-.3,.8]);
[[84,68,60,104],[84,70,48,116],[86,74,70,112],[82,66,36,100]].forEach(function(l){line(Hh,l[0],l[1],l[2],l[3],1,RED[3])});[[78,70,52,98],[84,72,66,100]].forEach(function(l){line(Hh,l[0],l[1],l[2],l[3],1,RED[1])});
[[24,124,34,120],[34,120,38,128],[38,128,48,121],[48,121,56,127],[56,127,64,118],[64,118,72,122],[72,122,80,110]].forEach(function(l){line(Hh,l[0],l[1],l[2],l[3],1,GOLD[2])});
poly(Hh,[[93,44],[84,38],[70,40],[58,48],[46,50],[60,53],[72,51],[84,51],[93,50]],RED,[-.2,.9]);line(Hh,60,46,88,44,1,RED[3]);
box(Hh,86,118,10,10,BROWN,2);box(Hh,98,118,10,10,BROWN,2);box(Hh,86,117,10,2,GOLD,0);box(Hh,98,117,10,2,GOLD,0);
box(Hh,87,103,8,14,SIL,1);box(Hh,99,103,8,14,SIL,1);ball(Hh,91,104,4.2,3.2,GOLD);ball(Hh,103,104,4.2,3.2,GOLD);
poly(Hh,[[85,88],[109,88],[113,106],[102,111],[96,108],[90,111],[80,106]],BLUE,[-.5,.4]);
[[80,106,90,111],[90,111,96,108],[96,108,102,111],[102,111,113,106]].forEach(function(l){line(Hh,l[0],l[1],l[2],l[3],1,GOLD[2])});
box(Hh,85,86,24,4,BROWN,0);box(Hh,93,86,8,4,GOLD,0);ps(Hh,97,87,BROWN[4]);ps(Hh,97,88,BROWN[4]);
box(Hh,92,58,9,11,SKIN,0);
poly(Hh,[[82,66],[112,66],[114,76],[109,88],[85,88],[80,76]],SIL,[-.5,.6]);
box(Hh,88,66,18,2,GOLD,0);line(Hh,97,70,97,86,1,GOLD[2]);ball(Hh,97,77,3.4,3.8,GOLD);ps(Hh,97,77,RED[1]);ps(Hh,96,76,GOLD[0]);
ball(Hh,81,70,8.5,6.5,SIL);ball(Hh,81,66,2.6,2,GOLD);line(Hh,73,73,90,75,1,GOLD[2]);ball(Hh,112,71,7.5,6,SIL);ball(Hh,112,67,2.4,1.8,GOLD);line(Hh,105,74,118,74,1,GOLD[2]);
poly(Hh,[[76,72],[86,75],[95,89],[91,94],[84,87],[77,80]],SIL,[-.5,.5]);poly(Hh,[[114,72],[105,76],[100,89],[104,93],[109,85],[114,79]],SIL,[-.4,.5]);
line(Hh,80,80,87,84,2,GOLD[2]);line(Hh,110,80,104,84,2,GOLD[2]);
box(Hh,95,85,3,8,BROWN,0);ball(Hh,96.5,83,3,3,GOLD);ps(Hh,95,82,GOLD[0]);
poly(Hh,[[94,96],[99,96],[99,124],[96.5,128],[94,124]],SIL,[-.9,.2]);line(Hh,96,98,96,122,1,SIL[3]);
box(Hh,85,93,23,3,GOLD,1);ball(Hh,85,94.5,2,2,GOLD);ball(Hh,108,94.5,2,2,GOLD);
ball(Hh,96.5,91,4.6,3.6,SIL);line(Hh,92,91,101,91,1,GOLD[2]);
poly(Hh,[[90,52],[82,58],[86,66],[93,63]],HAIR,[-.5,.8]);
ball(Hh,99,53,7.6,8.6,SKIN,{lx:.6,ly:-.5});ball(Hh,101,60,5,4,SKIN,{lx:.6,ly:-.2});
ball(Hh,97,47,10.5,9,SIL,{ymax:50});line(Hh,87,52,109,48,2,GOLD[2]);ball(Hh,92,56,4,5,SIL);
poly(Hh,[[92,40],[98,36],[107,40],[104,43],[98,40],[94,43]],GOLD,[-.4,.7]);
ps(Hh,107,54,SKIN[2]);ps(Hh,108,55,SKIN[2]);ps(Hh,107,56,SKIN[3]);ps(Hh,106,57,SKIN[3]);
ps(Hh,102,51,'#ffffff');ps(Hh,103,51,'#ffffff');ps(Hh,104,51,'#ffffff');ps(Hh,105,51,'#ffffff');ps(Hh,102,52,'#e8e8f8');ps(Hh,103,52,'#e8e8f8');ps(Hh,104,52,'#e8e8f8');ps(Hh,105,52,'#e8e8f8');
ps(Hh,104,51,'#3a62e0');ps(Hh,105,51,'#6a8aff');ps(Hh,104,50,'#101030');ps(Hh,105,50,'#101030');ps(Hh,103,53,'#583018');ps(Hh,106,52,'#583018');
line(Hh,101,49,107,47,1,HAIR[4]);ps(Hh,104,61,'#a04030');ps(Hh,105,61,'#a04030');ps(Hh,106,60,'#c86858');ps(Hh,102,57,'#f08080');
var O=G0();for(y=0;y<H;y++)for(x=0;x<W;x++){var c=Hh.p[y*W+x];if(!c)continue;var e=gp(Hh,x+1,y),e2=gp(Hh,x+1,y-1);if(!e||!e2){var lum=hx(c);if(lum[0]+lum[1]+lum[2]>260)Hh.p[y*W+x]=mix(c,'#fff0c0',.5)}}
for(y=0;y<H;y++)for(x=0;x<W;x++){if(Hh.p[y*W+x])continue;if(gp(Hh,x-1,y)||gp(Hh,x+1,y)||gp(Hh,x,y-1)||gp(Hh,x,y+1))O.p[y*W+x]=OL}
for(i=0;i<W*H;i++){if(O.p[i])G.p[i]=O.p[i];if(Hh.p[i])G.p[i]=Hh.p[i]}
for(i=0;i<34;i++){var gx=70+Math.floor(R(i*3.3)*50),gy2=126+Math.floor(R(i+8)*3);line(G,gx,gy2+1,gx+(R(i)>.5?1:-1),gy2-3-Math.floor(R(i+2)*3),1,['#9ae060','#5cb040','#3a8a34'][i%3])}
for(i=0;i<26;i++){var px=Math.floor(R(i*5.7)*W),py=20+Math.floor(R(i*2.9)*100);ps(G,px,py,i%2?'#ffd890':'#ffffff');ps(G,px-1,py,i%2?'#ff9a70':'#ffe8a8')}
spark(G,112,64,'#ffe8a8');spark(G,78,66,'#ffe8a8');spark(G,96,80,'#fff8b0');spark(G,98,104,'#e8f0ff');spark(G,262,66,'#ffffff');
for(y=0;y<H;y++)for(x=0;x<W;x++){var dxv=(x-160)/190,dyv=(y-90)/130,vv=dxv*dxv+dyv*dyv;if(vv>.55&&(BAY[y&3][x&3]+.5)/16<(vv-.55)*.9){var cc=G.p[y*W+x];if(cc)G.p[y*W+x]=mix(cc,'#0c0c24',.5)}}
return G}
function toCanvas(G){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),id=c.createImageData(W,H),d=id.data,cache={};for(var i=0;i<W*H;i++){var col=G.p[i]||'#000000',v=cache[col]||(cache[col]=hx(col));d[i*4]=v[0];d[i*4+1]=v[1];d[i*4+2]=v[2];d[i*4+3]=255}c.putImageData(id,0,0);return cv}
var cacheCv=null;
function paladinPix(g){cacheCv=cacheCv||toCanvas(scene());g.imageSmoothingEnabled=false;g.drawImage(cacheCv,0,0,W,H)}
var oa=window.artHD;
window.artHD=function(g,k){if(k==='paladin'){try{g.canvas.style.imageRendering='pixelated'}catch(e){}g.save();g.scale(g.canvas.width/W,g.canvas.height/H);paladinPix(g);g.restore();return}return oa(g,k)};
if(typeof GAL!=='undefined'){GAL.forEach(function(a){if(a.id==='g7')a.t='Le paladin, le regard vers les cieux'})}
})();
