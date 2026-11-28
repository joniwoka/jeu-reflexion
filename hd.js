/* v1.31.0 : rendu fin (lissage des sprites x2/x4) + decors haute definition */
(function(){
'use strict';
var cv=document.getElementById('cv');if(!cv||!cv.getContext)return;
var LW=320,LH=180,KEY='qsv_gfx',Q='auto';
try{Q=localStorage.getItem(KEY)||'auto'}catch(e){}
if(/[?&]gfx=classic/.test(location.search))Q='classic';
var off=document.createElement('canvas');off.width=LW;off.height=LH;
var octx=off.getContext('2d',{willReadFrequently:true});
var vctx=cv.getContext('2d');
cv.getContext=function(){return octx};
var F=1,bgList=[],bgMap=null,cache={},upc=null,upx=null,id1=null,id2=null,m32=null,o32=null,frames=0,acc=0,failed=0,note='';
function wantF(){if(Q==='classic')return 1;if(Q==='x2')return 2;if(Q==='x4')return 4;var w=(cv.clientWidth||360)*(window.devicePixelRatio||1);return w>=700?4:2}
function setF(f){F=f;cache={};frames=0;acc=0;cv.width=LW*F;cv.height=LH*F;cv.style.imageRendering=F>1?'auto':'pixelated';
if(F>1){id1=new ImageData(LW*2,LH*2);m32=new Uint32Array(id1.data.buffer);if(F===4){id2=new ImageData(LW*4,LH*4);o32=new Uint32Array(id2.data.buffer)}
upx=document.createElement('canvas');upx.width=LW*F;upx.height=LH*F;upc=upx.getContext('2d');vctx.imageSmoothingEnabled=false;prebuild()}}
function epx(s,w,h,d){var w2=w*2,x,y,xl,xr,yu,yd,P,A,B,C,D,r1,r2,r3,r4,o;
for(y=0;y<h;y++){yu=y>0?y-1:0;yd=y<h-1?y+1:h-1;for(x=0;x<w;x++){xl=x>0?x-1:0;xr=x<w-1?x+1:w-1;
P=s[y*w+x];A=s[yu*w+x];B=s[y*w+xr];C=s[y*w+xl];D=s[yd*w+x];r1=r2=r3=r4=P;
if(C===A&&C!==D&&A!==B)r1=A;if(A===B&&A!==C&&B!==D)r2=B;if(D===C&&D!==B&&C!==A)r3=C;if(B===D&&B!==A&&D!==C)r4=D;
o=y*2*w2+x*2;d[o]=r1;d[o+1]=r2;d[o+w2]=r3;d[o+w2+1]=r4}}}
function bgKey(img){if(!bgMap){bgMap=new Map();try{Object.keys(BG).forEach(function(k){bgMap.set(BG[k],k)})}catch(e){}}return bgMap.get(img)}
var odi=octx.drawImage;
octx.drawImage=function(img){var k;if(F>1&&img&&(k=bgKey(img))){var m=octx.getTransform(),a=octx.globalAlpha;octx.save();octx.setTransform(1,0,0,1,0,0);octx.globalAlpha=1;octx.clearRect(0,0,LW,LH);octx.restore();bgList.push({k:k,a:a,tx:m.e,ty:m.f});return}
return odi.apply(octx,arguments)};
function hdBG(k){var key=F+k;return cache[key]||(cache[key]=paint(k,F))}
function prebuild(){var ks=['night','morning','noon','evening','day'],i=0;(function nx(){if(i>=ks.length||F<2)return;hdBG(ks[i++]);setTimeout(nx,120)})()}
function present(){var t0=performance.now();
try{var list=bgList;bgList=[];
if(F===1){vctx.imageSmoothingEnabled=false;vctx.drawImage(off,0,0);return}
var img=octx.getImageData(0,0,LW,LH),a=new Uint32Array(img.data.buffer);
epx(a,LW,LH,m32);if(F===4){epx(m32,LW*2,LH*2,o32);upc.putImageData(id2,0,0)}else upc.putImageData(id1,0,0);
vctx.clearRect(0,0,cv.width,cv.height);
for(var i=0;i<list.length;i++){var it=list[i],bg=hdBG(it.k);if(i===0&&(it.tx||it.ty)){vctx.globalAlpha=1;vctx.drawImage(bg,0,0)}
vctx.globalAlpha=it.a;vctx.drawImage(bg,Math.round(it.tx*F),Math.round(it.ty*F))}
vctx.globalAlpha=1;vctx.drawImage(upx,0,0);failed=0}
catch(e){failed++;if(failed===3){Q='classic';note='erreur';setF(1)}}
finally{if(Q==='auto'&&F>1){acc+=performance.now()-t0;if(++frames===120){var av=acc/frames;if(av>(F===4?10:14)){note='auto';setF(F===4?2:1)}else{frames=-1e9}}}}}
function loop(){present();requestAnimationFrame(loop)}
/* ---------- decors haute definition ---------- */
function rn(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function rgba(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
function mixc(a,b,t){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),r=[16,8,0].map(function(s){var p=(x>>s)&255,q=(y>>s)&255;return Math.round(p+(q-p)*t)});return '#'+r.map(function(v){return (v<16?'0':'')+v.toString(16)}).join('')}
function vg(g,y0,y1,st){var gr=g.createLinearGradient(0,y0,0,y1);st.forEach(function(s){gr.addColorStop(s[0],s[1])});return gr}
var PAL={
morning:{sky:[[0,'#6f7fe0'],[.4,'#b79ce6'],[.72,'#ffc4b0'],[1,'#ffe8c4']],glow:'#ffb878',ga:.45,body:{t:'sun',x:64,y:86,r:12,core:'#fff4c8',edge:'#ffd890',halo:'#ffb070'},rays:1,stars:0,lx:1,
far:{a:'#a898dc',b:'#6e5ea8',sl:'#fff4f4',ss:'#c8b8e8',sy:70,haze:'#ffcfae'},mid:{a:'#5f8a78',b:'#2f5a54',lit:'#a8d0a0'},front:{a:'#3f7a4c',b:'#1f4a34'},
castle:{l:'#c8c0d8',d:'#807898',rl:'#d04050',rd:'#8a2038',win:'#fff0b0',lit:0},tree:['#4f9a58','#2f7040','#1c4a2c'],grass:[[0,'#7cc254'],[.3,'#52a040'],[1,'#235e2c']],tuft:['#9ad870','#6cb84c','#3a8a38'],path:'#c8ae7c',fl:['#ffffff','#ffd0e8','#fff0a0'],dark:.14},
noon:{sky:[[0,'#1f62d6'],[.5,'#4a98ec'],[.85,'#a4d6ff'],[1,'#e4f4ff']],glow:'#ffffff',ga:.3,body:{t:'sun',x:230,y:22,r:11,core:'#fffbe4',edge:'#fff0a0',halo:'#fff2b0'},rays:0,stars:0,lx:-1,
far:{a:'#93aae4',b:'#5470b4',sl:'#ffffff',ss:'#b8c8ee',sy:70,haze:'#dff0ff'},mid:{a:'#4f9a62',b:'#276a42',lit:'#9ae090'},front:{a:'#2f8a40',b:'#18582c'},
castle:{l:'#d0d0ea',d:'#8686aa',rl:'#d83a48',rd:'#8a1e34',win:'#c8e4ff',lit:0},tree:['#4cb050','#2a8a38','#17602a'],grass:[[0,'#68cc48'],[.3,'#3ea636'],[1,'#1c6a24']],tuft:['#a0ec78','#6cc44c','#3a9a34'],path:'#cdb784',fl:['#ffffff','#ff9ccc','#ffe65c'],dark:.1},
evening:{sky:[[0,'#2a2674'],[.38,'#74449c'],[.74,'#ff845a'],[1,'#ffc878']],glow:'#ff9a50',ga:.5,body:{t:'sun',x:248,y:90,r:13,core:'#fff0b4',edge:'#ffb860',halo:'#ff8a40'},rays:1,stars:0,lx:-1,
far:{a:'#b8689c',b:'#6a3c86',sl:'#ffc8b8',ss:'#b890c8',sy:70,haze:'#ff9a68'},mid:{a:'#72586a',b:'#3a2c4c',lit:'#c08a78'},front:{a:'#3c5a3a',b:'#1e3426'},
castle:{l:'#d8b0b8',d:'#6c5878',rl:'#c8384a',rd:'#6a1a34',win:'#ffd070',lit:1},tree:['#4a7a44','#2a5636','#18382a'],grass:[[0,'#7aa63c'],[.3,'#4a7a2c'],[1,'#20401e']],tuft:['#b0cc60','#7aa044','#44702c'],path:'#b89868',fl:['#ffe0c0','#ffa0b0','#ffd070'],dark:.2},
night:{sky:[[0,'#02041a'],[.35,'#080e3c'],[.7,'#18276e'],[1,'#3a4eaa']],glow:'#6a7cd8',ga:.3,body:{t:'moon',x:262,y:34,r:14,core:'#f2f4ff',edge:'#b8c0e8',halo:'#8a98f0'},rays:0,stars:150,lx:-1,
far:{a:'#34447e',b:'#161e4a',sl:'#b4bef0',ss:'#6672b0',sy:62,haze:'#4a5cb8'},mid:{a:'#1f3e56',b:'#0d1c30',lit:'#4a7a90'},front:{a:'#143a34',b:'#08181a'},
castle:{l:'#7a7aa6',d:'#3a3a5c',rl:'#8a3048',rd:'#42162c',win:'#ffd868',lit:1},tree:['#1e5a46','#0f3a30','#082220'],grass:[[0,'#24602c'],[.3,'#17421f'],[1,'#0a2112']],tuft:['#3a8a48','#245e32','#143a22'],path:'#5a5a64',fl:['#c8d0ff','#ffb0d8','#fff0a0'],dark:.32}};
PAL.day=Object.assign({},PAL.noon,{body:{t:'sun',x:252,y:32,r:11,core:'#fffbe4',edge:'#fff0a0',halo:'#fff2b0'}});
function hsFar(x){return 100-58*((Math.sin(x*.021+1)+Math.sin(x*.047+2.3)*.6+1.6)/3.2)}
function hsMid(x){return 116-38*((Math.sin(x*.034+4)+Math.sin(x*.081+9.2)*.6+1.6)/3.2)}
function hsFront(x){return 134-22*((Math.sin(x*.05+7)+Math.sin(x*.11+16.1)*.6+1.6)/3.2)}
function teeth(x,k,hh){var p=x/k,f=p-Math.floor(p),t=1-Math.abs(f*2-1);return t*hh*(.5+.5*rn(Math.floor(p)))}
function ridge(g,fn,top,bot,lx,o){o=o||{};var x,y,s,a,gr,yb=o.yb||150,ymin=999,st=.5;
for(x=0;x<=LW;x+=st){y=fn(x)-(o.t?teeth(x,o.t,o.th):0);if(y<ymin)ymin=y}
g.beginPath();g.moveTo(0,LH);for(x=0;x<=LW;x+=st)g.lineTo(x,fn(x)-(o.t?teeth(x,o.t,o.th):0));g.lineTo(LW,LH);g.closePath();
g.fillStyle=vg(g,ymin,yb,[[0,top],[1,bot]]);g.fill();
for(x=0;x<LW;x+=st){y=fn(x)-(o.t?teeth(x,o.t,o.th):0);s=fn(x+1.6)-fn(x-1.6);a=Math.max(-1,Math.min(1,-s*lx/6));
gr=g.createLinearGradient(0,y,0,y+(o.fade||38));if(a>0){gr.addColorStop(0,'rgba(255,255,255,'+(a*(o.hl||.2))+')');gr.addColorStop(1,'rgba(255,255,255,0)')}else{gr.addColorStop(0,'rgba(0,0,10,'+(-a*(o.sh||.3))+')');gr.addColorStop(1,'rgba(0,0,10,0)')}
g.fillStyle=gr;g.fillRect(x,y,st+.04,o.fade||38)}}
function snow(g,P,lx){var x,y,s,b,jag,c,st=.5;for(x=0;x<LW;x+=st){y=hsFar(x);if(y>=P.far.sy)continue;s=hsFar(x+1.6)-hsFar(x-1.6);b=P.far.sy+(rn(Math.floor(x*2))-.5)*5+Math.sin(x*.9)*1.2;
c=(-s*lx>0)?P.far.sl:mixc(P.far.sl,P.far.ss,.75);g.fillStyle=c;g.fillRect(x,y,st+.04,Math.max(.4,b-y));
g.fillStyle=rgba(P.far.ss,.5);g.fillRect(x,b-.8,st+.04,.8)}}
function streaks(g,P,lx){var i,x,y,n=0;for(i=0;i<170;i++){x=rn(i*3.1)*LW;y=hsFar(x)+3+rn(i*7.7)*8;g.strokeStyle=rgba(i%2?P.far.b:'#000000',.1+rn(i)*.1);g.lineWidth=.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rn(i+9)-.5)*6,y+10+rn(i+4)*20);g.stroke()}}
function haze(g,y0,y1,col,a){g.fillStyle=vg(g,y0,y1,[[0,rgba(col,0)],[1,rgba(col,a)]]);g.fillRect(0,y0,LW,y1-y0)}
function stars(g,P){var i,x,y,r,a;for(i=0;i<P.stars;i++){x=rn(i*1.7+3)*LW;y=Math.pow(rn(i*2.9+1),1.3)*98;r=.18+rn(i*5.3)*.4;a=.35+rn(i*8.1)*.65;g.fillStyle='rgba(255,255,'+(220+Math.floor(rn(i)*35))+','+a+')';g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()}
for(i=0;i<14;i++){x=rn(i*11.3+5)*LW;y=rn(i*4.7+2)*70;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=.35;g.beginPath();g.moveTo(x-2.2,y);g.lineTo(x+2.2,y);g.moveTo(x,y-2.2);g.lineTo(x,y+2.2);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x,y,.5,0,6.2832);g.fill()}
var nb=g.createLinearGradient(40,110,300,0);nb.addColorStop(0,'rgba(120,90,200,0)');nb.addColorStop(.5,'rgba(140,110,220,.1)');nb.addColorStop(1,'rgba(120,90,200,0)');g.fillStyle=nb;g.fillRect(0,0,LW,110)}
function body(g,P){var b=P.body,x=b.x,y=b.y,r=b.r,h,d,i,k;
h=g.createRadialGradient(x,y,r*.5,x,y,r*(b.t==='sun'?6:4));h.addColorStop(0,rgba(b.halo,b.t==='sun'?.6:.35));h.addColorStop(.3,rgba(b.halo,.16));h.addColorStop(1,rgba(b.halo,0));g.fillStyle=h;g.fillRect(x-r*6,y-r*6,r*12,r*12);
if(P.rays){for(k=0;k<9;k++){var a1=-Math.PI+k*.36+.1,a2=a1+.1;g.fillStyle=rgba(b.halo,.07);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a1)*320,y+Math.sin(a1)*320);g.lineTo(x+Math.cos(a2)*320,y+Math.sin(a2)*320);g.closePath();g.fill()}}
d=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);d.addColorStop(0,'#ffffff');d.addColorStop(.55,b.core);d.addColorStop(1,b.edge);g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill();
if(b.t==='moon'){[[-4,-3,3.2],[4,2,2.4],[-2,6,1.7],[5,-6,1.4]].forEach(function(c){g.fillStyle='rgba(120,130,180,.28)';g.beginPath();g.arc(x+c[0],y+c[1],c[2],0,6.2832);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(x+c[0]-.5,y+c[1]-.5,c[2]*.8,0,6.2832);g.fill()});
g.strokeStyle='rgba(30,40,100,.35)';g.lineWidth=1.2;g.beginPath();g.arc(x+r*.55,y+r*.2,r*.98,-1.2,1.5);g.stroke()}}
function tower(g,x,y,w,h,P,win){var C=P.castle,i,j,cx0=x+w/2;
g.fillStyle=g.createLinearGradient(x,0,x+w,0);var gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,C.l);gr.addColorStop(1,C.d);g.fillStyle=gr;g.fillRect(x,y,w,h);
g.strokeStyle='rgba(78,84,104,.3)';g.lineWidth=.3;for(j=2.4;j<h;j+=2.4){g.beginPath();g.moveTo(x,y+j);g.lineTo(x+w,y+j);g.stroke();for(i=(Math.floor(j/2.4)%2)*1.6;i<w;i+=3.2){g.beginPath();g.moveTo(x+i,y+j);g.lineTo(x+i,y+j+2.4);g.stroke()}}
g.fillStyle=C.d;for(i=0;i<w;i+=w/5){g.fillRect(x+i,y-2.4,w/10+.2,2.4)}g.fillStyle='rgba(70,76,96,.35)';g.fillRect(x,y,w,.8);
g.fillStyle=gr;g.fillRect(x-.8,y,w+1.6,1.6);
[8,21].forEach(function(wy){if(wy+5>h)return;g.fillStyle=win;g.beginPath();g.moveTo(cx0-1.2,y+wy+5);g.lineTo(cx0-1.2,y+wy+1.2);g.arc(cx0,y+wy+1.2,1.2,Math.PI,0);g.lineTo(cx0+1.2,y+wy+5);g.closePath();g.fill();if(C.lit){var hh=g.createRadialGradient(cx0,y+wy+3,.5,cx0,y+wy+3,6);hh.addColorStop(0,'rgba(255,210,100,.45)');hh.addColorStop(1,'rgba(255,210,100,0)');g.fillStyle=hh;g.fillRect(cx0-6,y+wy-3,12,12)}g.strokeStyle='rgba(74,80,100,.7)';g.lineWidth=.35;g.beginPath();g.moveTo(cx0,y+wy);g.lineTo(cx0,y+wy+5);g.stroke()});
var rh=Math.round(w*1.35);g.fillStyle=C.rd;g.beginPath();g.moveTo(x-1.8,y-2.4);g.lineTo(cx0,y-2.4-rh);g.lineTo(x+w+1.8,y-2.4);g.closePath();g.fill();
g.fillStyle=C.rl;g.beginPath();g.moveTo(x-1.8,y-2.4);g.lineTo(cx0,y-2.4-rh);g.lineTo(cx0+.2,y-2.4);g.closePath();g.fill();
g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=.35;g.beginPath();g.moveTo(x+.5,y-2.6);g.lineTo(cx0-.2,y-2.2-rh);g.stroke();
g.fillStyle='#f0c040';g.fillRect(cx0-.2,y-2.4-rh-3,.4,3);return y-2.4-rh}
function castle(g,P){var x=148,y=70,C=P.castle,w=C.win;
var gr=g.createLinearGradient(x,0,x+44,0);gr.addColorStop(0,C.l);gr.addColorStop(1,C.d);g.fillStyle=gr;g.fillRect(x,y+12,44,28);
g.strokeStyle='rgba(78,84,104,.28)';g.lineWidth=.3;for(var j=2.4;j<28;j+=2.4){g.beginPath();g.moveTo(x,y+12+j);g.lineTo(x+44,y+12+j);g.stroke()}
g.fillStyle=C.d;for(var i=0;i<44;i+=4){g.fillRect(x+i,y+9.6,2,2.4)}
tower(g,x-8,y+2,12,38,P,w);tower(g,x+40,y+4,12,36,P,w);var top=tower(g,x+16,y-10,12,50,P,w);
g.fillStyle='#e8c030';g.beginPath();g.moveTo(x+22.2,top-.6);g.lineTo(x+31,top+2.4);g.lineTo(x+22.2,top+5);g.closePath();g.fill();g.fillStyle='#c02838';g.beginPath();g.moveTo(x+22.2,top+.4);g.lineTo(x+28.4,top+2.4);g.lineTo(x+22.2,top+4);g.closePath();g.fill();
g.fillStyle='#464658';g.beginPath();g.moveTo(x+17,y+40);g.lineTo(x+17,y+31);g.arc(x+22,y+31,5,Math.PI,0);g.lineTo(x+27,y+40);g.closePath();g.fill();
g.strokeStyle='rgba(180,140,80,.55)';g.lineWidth=.35;for(i=0;i<5;i++){g.beginPath();g.moveTo(x+18.5+i*1.5,y+27);g.lineTo(x+18.5+i*1.5,y+40);g.stroke()}
[[x+6,y+22],[x+34,y+22]].forEach(function(p){g.fillStyle=w;g.fillRect(p[0],p[1],1.6,3.2);g.beginPath();g.arc(p[0]+.8,p[1],.8,Math.PI,0);g.fill();if(C.lit){var hh=g.createRadialGradient(p[0]+.8,p[1]+1.6,.3,p[0]+.8,p[1]+1.6,5);hh.addColorStop(0,'rgba(255,210,100,.4)');hh.addColorStop(1,'rgba(255,210,100,0)');g.fillStyle=hh;g.fillRect(p[0]-5,p[1]-4,11,11)}})}
function conifer(g,x,yb,h,hw,T){var k,ty,w,top=yb-h;g.fillStyle='#2a1a10';g.fillRect(x-.7,yb-2.4,1.4,3);
for(k=0;k<4;k++){ty=top+k*h*.2;w=hw*(.35+.22*k);var by=ty+h*.34;g.fillStyle=T[1];g.beginPath();g.moveTo(x,ty);g.lineTo(x-w,by);g.lineTo(x,by-.6);g.closePath();g.fill();g.fillStyle=T[2];g.beginPath();g.moveTo(x,ty);g.lineTo(x+w,by);g.lineTo(x,by-.6);g.closePath();g.fill();
g.fillStyle=rgba(T[0],.55);g.beginPath();g.moveTo(x,ty);g.lineTo(x-w*.55,ty+(by-ty)*.55);g.lineTo(x-.2,ty+(by-ty)*.4);g.closePath();g.fill()}}
function round(g,x,yb,r,T){g.fillStyle='#2a1a10';g.fillRect(x-.8,yb-6,1.6,7);[[0,-r*1.1,r],[-r*.7,-r*.6,r*.8],[r*.7,-r*.6,r*.8]].forEach(function(c,i){g.fillStyle=i?T[2]:T[1];g.beginPath();g.arc(x+c[0],yb-6+c[1],c[2],0,6.2832);g.fill()});
g.fillStyle=rgba(T[0],.7);g.beginPath();g.arc(x-r*.35,yb-6-r*1.4,r*.55,0,6.2832);g.fill()}
function forest(g,P){var x,i=0,h,hw;for(x=-4;x<LW+6;x+=4.6+rn(i)*2.4){i++;h=18+rn(i*3.3)*15;hw=4.4+rn(i*1.9)*2.4;if(i%6===0)round(g,x,128+rn(i)*2,4+rn(i+2)*2,P.tree);else conifer(g,x,128+rn(i*7)*2.4,h,hw,P.tree)}}
function bandPath(g,P){var x,fy=function(x){return 133.4+1.8*Math.sin(x/37)},by=function(x){return 146+2.4*Math.sin(x/29+1)},k;
[[3,.22],[1.6,.4],[0,.7]].forEach(function(p){g.beginPath();g.moveTo(-2,fy(-2)-p[0]);for(x=-2;x<=LW+2;x+=2)g.lineTo(x,fy(x)-p[0]*.6);for(x=LW+2;x>=-2;x-=2)g.lineTo(x,by(x)+p[0]);g.closePath();g.fillStyle=rgba(P.path,p[1]);g.fill()});
for(k=0;k<190;k++){x=rn(k*2.3)*LW;var y=fy(x)+1+rn(k*5.1)*(by(x)-fy(x)-2);g.fillStyle=rgba(k%3?'#ffffff':'#000000',.12+rn(k)*.14);g.fillRect(x,y,.5+rn(k+4)*.9,.4+rn(k+6)*.4)}
for(k=0;k<26;k++){x=rn(k*9.9+1)*LW;var y2=by(x)+1.5+rn(k*3.7)*2;g.fillStyle=rgba('#8a8a94',.7);g.beginPath();g.ellipse(x,y2,1+rn(k)*1.2,.6+rn(k+3)*.4,0,0,6.2832);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x-.6,y2-.5,.9,.3)}}
function meadow(g,P){g.fillStyle=vg(g,126,LH,P.grass);g.fillRect(0,126,LW,LH-126);
var k,x,y,j,n,hh,fy=function(x){return 133.4+1.8*Math.sin(x/37)},by=function(x){return 146+2.4*Math.sin(x/29+1)};
for(k=0;k<14;k++){g.fillStyle='rgba(255,255,255,'+(k%2?.028:.0)+')';g.fillRect(0,128+k*3.8,LW,2)}
bandPath(g,P);
for(k=0;k<420;k++){x=rn(k*1.37+5)*LW;y=129+rn(k*2.11+9)*50;if(y>fy(x)+.5&&y<by(x)+1.5&&rn(k+77)<.9)continue;
hh=(1.3+(y-128)/22)*(.6+rn(k*3.3));n=3+Math.floor(rn(k*4.1)*3);
for(j=0;j<n;j++){var lean=(rn(k*7+j)-.5)*1.6;g.strokeStyle=P.tuft[(k+j)%3];g.lineWidth=.45+(y-128)/150;g.beginPath();g.moveTo(x+(j-n/2)*.55,y);g.quadraticCurveTo(x+(j-n/2)*.55+lean*.4,y-hh*.6,x+(j-n/2)*.55+lean,y-hh);g.stroke()}}
for(k=0;k<46;k++){x=rn(k*5.9+2)*LW;y=131+rn(k*8.3+4)*47;if(y>fy(x)&&y<by(x))continue;var fr=1.1*(.7+(y-128)/60);g.fillStyle=P.fl[k%3];g.beginPath();g.arc(x,y,fr*.7,0,6.2832);g.fill();g.fillStyle=k%3?'#ffd84a':'#e8a020';g.beginPath();g.arc(x,y,fr*.28,0,6.2832);g.fill()}}
function paint(key,F){var c=document.createElement('canvas');c.width=LW*F;c.height=LH*F;var g=c.getContext('2d');g.scale(F,F);var P=PAL[key]||PAL.noon,lx=P.lx;
g.fillStyle=vg(g,0,132,P.sky);g.fillRect(0,0,LW,140);
g.fillStyle=vg(g,62,136,[[0,rgba(P.glow,0)],[.75,rgba(P.glow,P.ga)],[1,rgba(P.glow,0)]]);g.fillRect(0,62,LW,74);
if(P.stars)stars(g,P);body(g,P);
ridge(g,hsFar,P.far.a,P.far.b,lx,{yb:132,fade:46,hl:.22,sh:.34});snow(g,P,lx);streaks(g,P,lx);haze(g,70,134,P.far.haze,.34);
ridge(g,hsMid,mixc(P.mid.a,P.mid.lit,.0),P.mid.b,lx,{yb:140,t:2.6,th:2.4,fade:30,hl:.2,sh:.3});haze(g,86,128,P.far.haze,.16);
castle(g,P);
ridge(g,hsFront,P.front.a,P.front.b,lx,{yb:148,t:3.4,th:3.6,fade:24,hl:.16,sh:.3});
forest(g,P);meadow(g,P);
var v=g.createRadialGradient(LW/2,LH*.55,LH*.4,LW/2,LH*.55,LW*.62);v.addColorStop(0,'rgba(0,0,10,0)');v.addColorStop(1,'rgba(0,0,12,'+P.dark+')');g.fillStyle=v;g.fillRect(0,0,LW,LH);
return c}
window.HDG={paint:paint,setF:setF,present:present,get F(){return F},get Q(){return Q}};
/* ---------- option dans le menu Options ---------- */
var QL={auto:'Auto',x4:'Très fin (×4)',x2:'Fin (×2)',classic:'Classique'},QO=['auto','x4','x2','classic'];
window.addEventListener('load',function(){if(typeof options!=='function'||typeof btn!=='function')return;var oo=options;
options=function(){oo();try{var bs=scr.querySelectorAll('button'),ref=null,i;for(i=0;i<bs.length;i++){if(/Vérifier/.test(bs[i].textContent)){ref=bs[i];break}}
var lab='🖥 Graphismes : '+QL[Q]+(Q==='auto'?(F===1?' → classique':F===4?' → ×4':' → ×2'):'');if(note==='auto'&&Q==='auto')lab+=' (réduit pour la fluidité)';
var b=btn(lab,function(){Q=QO[(QO.indexOf(Q)+1)%QO.length];try{localStorage.setItem(KEY,Q)}catch(e){}note='';setF(wantF());options()},'menu');if(ref)ref.parentNode.insertBefore(b,ref);else scr.appendChild(b)}catch(e){}}});
setF(wantF());requestAnimationFrame(loop);
})();
