/* v1.32.0 : galerie haute definition (9 illustrations) */
(function(){
function R_(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function rgba(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
function LG(g,x0,y0,x1,y1,st){var q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(function(s){q.addColorStop(s[0],s[1])});return q}
function RG(g,x,y,r0,r1,st){var q=g.createRadialGradient(x,y,r0,x,y,r1);st.forEach(function(s){q.addColorStop(s[0],s[1])});return q}
function glow(g,x,y,r,c,a){g.fillStyle=RG(g,x,y,0,r,[[0,rgba(c,a)],[.4,rgba(c,a*.35)],[1,rgba(c,0)]]);g.fillRect(x-r,y-r,2*r,2*r)}
function poly(g,p,f,s,lw){g.beginPath();g.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||.6;g.lineJoin='round';g.stroke()}}
function ell(g,x,y,rx,ry,f,rot){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,6.2832);g.fillStyle=f;g.fill()}
function stars(g,n,sd,y1,a){for(var i=0;i<n;i++){g.fillStyle='rgba(255,255,'+(225+Math.floor(R_(sd+i)*30))+','+((.3+R_(sd+i*3)*.7)*(a||1))+')';g.beginPath();g.arc(R_(sd+i*2.1)*320,Math.pow(R_(sd+i*5.3),1.2)*y1,.25+R_(sd+i*7)*.55,0,6.2832);g.fill()}}
function cloud(g,x,y,w,h,c,a,sd){for(var i=0;i<10;i++){var cx=x+(R_(sd+i)-.5)*w,cy=y+(R_(sd+i*3)-.5)*h*.7,r=h*(.35+R_(sd+i*7)*.5);g.fillStyle=RG(g,cx,cy,0,r,[[0,rgba(c,a)],[1,rgba(c,0)]]);g.fillRect(cx-r,cy-r,2*r,2*r)}}
function ridge(g,base,amp,f1,f2,sd,top,bot,y1){var x;y1=y1||180;g.beginPath();g.moveTo(0,y1);for(x=0;x<=320;x+=2)g.lineTo(x,base-amp*((Math.sin(x*f1+sd)+Math.sin(x*f2+sd*2.3)*.6+1.6)/3.2));g.lineTo(320,y1);g.closePath();g.fillStyle=LG(g,0,base-amp,0,y1,[[0,top],[1,bot]]);g.fill()}
function beams(g,x,y,n,a0,a1,c,a){for(var i=0;i<n;i++){var t=a0+(a1-a0)*(i+R_(i*5)*.6)/n,w=.01+R_(i*3)*.03;g.fillStyle=RG(g,x,y,0,360,[[0,rgba(c,a*(.5+R_(i)*.5))],[1,rgba(c,0)]]);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(t)*400,y+Math.sin(t)*400);g.lineTo(x+Math.cos(t+w)*400,y+Math.sin(t+w)*400);g.closePath();g.fill()}}
function spark(g,x,y,r,c){glow(g,x,y,r*2.4,c,.55);g.strokeStyle=rgba('#ffffff',.9);g.lineWidth=.35;g.beginPath();g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x,y,r*.22,0,6.2832);g.fill()}
function motes(g,n,sd,c,x0,y0,x1,y1){for(var i=0;i<n;i++){var x=x0+R_(sd+i)*(x1-x0),y=y0+R_(sd+i*3.7)*(y1-y0),r=.3+R_(sd+i*9)*.7;g.fillStyle=rgba(c,.35+R_(sd+i*5)*.6);g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()}}
function vig(g,a){g.fillStyle=RG(g,160,90,60,235,[[0,'rgba(0,0,8,0)'],[1,'rgba(0,0,10,'+a+')']]);g.fillRect(0,0,320,180)}
function grain(g,a){for(var i=0;i<900;i++){g.fillStyle=i%2?'rgba(255,255,255,'+a+')':'rgba(0,0,0,'+a+')';g.fillRect(R_(i*1.3)*320,R_(i*2.7+4)*180,.5,.5)}}
function fir(g,x,yb,h,c1,c2){for(var k=0;k<4;k++){var ty=yb-h+k*h*.2,w=h*.14*(1+k*.55),by=ty+h*.34;poly(g,[[x,ty],[x-w,by],[x,by-.5]],c1);poly(g,[[x,ty],[x+w,by],[x,by-.5]],c2)}}
/* --- scenes --- */
function sword(g){g.fillStyle=LG(g,0,0,0,130,[[0,'#150c3a'],[.4,'#5a2a7c'],[.72,'#e2605a'],[1,'#ffc778']]);g.fillRect(0,0,320,180);
stars(g,60,3,50,.7);glow(g,160,96,150,'#ffb060',.7);beams(g,160,96,16,-Math.PI,0,'#ffe0a0',.2);
g.fillStyle=RG(g,160,96,4,26,[[0,'#ffffff'],[.6,'#fff0b8'],[1,'#ffc060']]);g.beginPath();g.arc(160,96,26,0,6.2832);g.fill();
cloud(g,70,52,120,16,'#ff9a80',.5,5);cloud(g,250,40,110,14,'#ffb090',.45,9);cloud(g,150,66,150,12,'#ffd0a0',.4,13);
ridge(g,112,44,.025,.06,2,'#5a3a88','#2a1a50',160);ridge(g,126,32,.04,.09,5,'#3a2468','#1a1038',170);
for(var i=0;i<26;i++)fir(g,i*13+R_(i)*8,132+R_(i+9)*6,16+R_(i+3)*14,'#1a1030','#10081f');
poly(g,[[0,180],[0,150],[60,138],[110,128],[140,112],[160,104],[180,112],[210,128],[260,138],[320,150],[320,180]],LG(g,0,104,0,180,[[0,'#2a2848'],[1,'#0c0a1c']]));
poly(g,[[118,134],[130,112],[146,102],[160,98],[176,102],[190,112],[204,134]],LG(g,118,98,204,134,[[0,'#8a88a8'],[.5,'#54527a'],[1,'#2c2a48']]),'#1a1830',.7);
poly(g,[[130,112],[146,102],[160,98],[152,112],[140,124]],'rgba(255,255,255,.14)');
glow(g,160,70,60,'#9ae8ff',.5);
g.fillStyle=LG(g,154,0,166,0,[[0,'#8a9cc0'],[.45,'#ffffff'],[1,'#a8b8d8']]);poly(g,[[158,98],[156,30],[160,18],[164,30],[162,98]],g.fillStyle,'#3a4468',.5);
g.fillStyle='rgba(120,150,200,.8)';g.fillRect(159.6,34,.8,60);
poly(g,[[148,98],[172,98],[174,101],[146,101]],'#e8b838','#6a4a10',.5);ell(g,160,100,2.4,1.6,'#d84040');
for(i=0;i<7;i++){var rx=132+i*9.5,ry=124+((i*7)%5);g.fillStyle=rgba('#7af0ff',.9);g.fillRect(rx,ry,1.4,3);glow(g,rx+.7,ry+1.5,5,'#7af0ff',.5)}
motes(g,70,11,'#ffe8a0',100,10,230,110);for(i=0;i<5;i++)spark(g,120+R_(i)*80,30+R_(i+7)*60,1.8+R_(i+3),'#fff0b0');
for(i=0;i<80;i++){var gx=R_(i*1.9)*320,gh=6+R_(i*4)*14;g.strokeStyle='#0a0814';g.lineWidth=.5+R_(i)*.5;g.beginPath();g.moveTo(gx,180);g.quadraticCurveTo(gx+(R_(i+2)-.5)*5,180-gh*.6,gx+(R_(i+5)-.5)*8,180-gh);g.stroke()}}
function tower(g,x,y,w,h,rc1,rc2){g.fillStyle=LG(g,x,0,x+w,0,[[0,'#f4efe8'],[1,'#b8aec8']]);g.fillRect(x,y,w,h);g.strokeStyle='rgba(90,80,110,.3)';g.lineWidth=.3;for(var j=3;j<h;j+=3){g.beginPath();g.moveTo(x,y+j);g.lineTo(x+w,y+j);g.stroke()}
poly(g,[[x-1.5,y],[x+w/2,y-w*1.5],[x+w+1.5,y]],rc2);poly(g,[[x-1.5,y],[x+w/2,y-w*1.5],[x+w/2+.2,y]],rc1);g.fillStyle='#ffd24a';g.fillRect(x+w/2-.2,y-w*1.5-3.5,.4,3.5);poly(g,[[x+w/2+.2,y-w*1.5-3.5],[x+w/2+4.5,y-w*1.5-2.4],[x+w/2+.2,y-w*1.5-1.2]],'#e84860');
for(j=0;j<2;j++){g.fillStyle='#4a6ab8';g.beginPath();g.moveTo(x+w/2-1,y+6+j*10+4);g.lineTo(x+w/2-1,y+6+j*10+1);g.arc(x+w/2,y+6+j*10+1,1,Math.PI,0);g.lineTo(x+w/2+1,y+6+j*10+4);g.fill()}}
function castle(g){g.fillStyle=LG(g,0,0,0,150,[[0,'#2c68de'],[.5,'#78bcff'],[1,'#fff1d6']]);g.fillRect(0,0,320,180);
glow(g,56,34,120,'#fff2c0',.8);beams(g,56,34,18,.1,1.5,'#fff6d0',.18);g.fillStyle=RG(g,56,34,2,15,[[0,'#fff'],[1,'#ffe890']]);g.beginPath();g.arc(56,34,14,0,6.2832);g.fill();
cloud(g,230,30,120,18,'#ffffff',.8,3);cloud(g,100,60,100,14,'#ffffff',.7,8);
for(var i=0;i<3;i++){var ix=[40,270,250][i],iy=[96,70,118][i];poly(g,[[ix-14,iy],[ix+14,iy],[ix+4,iy+12],[ix-3,iy+18]],'#7a8aa8');poly(g,[[ix-14,iy],[ix+14,iy],[ix+10,iy-3],[ix-10,iy-4]],'#6ac060')}
cloud(g,160,150,380,34,'#ffffff',.95,21);cloud(g,60,164,260,24,'#dff0ff',.9,27);cloud(g,270,166,240,22,'#ffe8d0',.9,31);
g.fillStyle='#fff';
poly(g,[[88,104],[232,104],[216,126],[196,150],[176,168],[160,176],[146,166],[126,148],[108,124]],LG(g,0,104,0,176,[[0,'#8a7a6a'],[.5,'#5a4a42'],[1,'#3a2c2c']]),'#2a1e1e',.5);
for(i=0;i<14;i++){g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=.5;g.beginPath();g.moveTo(96+i*9,106);g.lineTo(120+i*5,140+R_(i)*20);g.stroke()}
poly(g,[[84,104],[236,104],[230,98],[160,92],[90,98]],LG(g,0,92,0,106,[[0,'#7ad060'],[1,'#3e9a40']]));
for(i=0;i<2;i++){var wx=[104,216][i];g.fillStyle=LG(g,0,104,0,170,[[0,'rgba(255,255,255,.9)'],[1,'rgba(220,240,255,0)']]);g.fillRect(wx-2,104,4,66);glow(g,wx,160,16,'#ffffff',.5)}
tower(g,102,70,12,34,'#4a74d8','#2a4a9c');tower(g,206,70,12,34,'#4a74d8','#2a4a9c');tower(g,124,60,10,44,'#3a60c0','#243e88');tower(g,186,60,10,44,'#3a60c0','#243e88');
g.fillStyle=LG(g,134,0,186,0,[[0,'#f4efe8'],[1,'#b8aec8']]);g.fillRect(134,76,52,28);for(i=0;i<9;i++)g.fillRect(134+i*6,73,3.4,3);
tower(g,148,34,24,70,'#e8b838','#a8781a');
g.fillStyle='#3a2a50';g.beginPath();g.moveTo(154,104);g.lineTo(154,92);g.arc(160,92,6,Math.PI,0);g.lineTo(166,104);g.fill();
for(i=0;i<4;i++){g.fillStyle='#ffe590';g.fillRect(138+i*12,84,2.4,5)}
for(i=0;i<5;i++){var bx=240+i*9,by=44+Math.sin(i)*8+i*4;g.strokeStyle='#243050';g.lineWidth=.5;g.beginPath();g.moveTo(bx-2,by);g.quadraticCurveTo(bx,by-2,bx+2,by);g.stroke()}
motes(g,30,4,'#ffffff',60,20,260,150);vig(g,.38)}
function dragon(g){g.fillStyle=LG(g,0,0,0,180,[[0,'#04021a'],[.5,'#1a1050'],[1,'#52308a']]);g.fillRect(0,0,320,180);stars(g,50,7,70,.6);
glow(g,210,56,130,'#8a7cff',.55);g.fillStyle=RG(g,210,56,4,30,[[0,'#ffffff'],[.7,'#e8ecff'],[1,'#a8b0e8']]);g.beginPath();g.arc(210,56,30,0,6.2832);g.fill();ell(g,200,48,6,5,'rgba(120,130,190,.35)');ell(g,220,66,4,3.5,'rgba(120,130,190,.3)');
cloud(g,90,120,260,30,'#1a1040',.9,2);cloud(g,240,140,260,28,'#2a1a5a',.9,6);cloud(g,60,40,160,16,'#2a2070',.6,12);
g.strokeStyle='#d8e4ff';g.lineWidth=.9;g.shadowColor='#9ab0ff';g.shadowBlur=8;g.beginPath();g.moveTo(40,0);g.lineTo(52,22);g.lineTo(44,26);g.lineTo(60,58);g.lineTo(50,62);g.lineTo(66,96);g.stroke();g.shadowBlur=0;
var P=['#3a1a68','#6a30a8','#a468e0'];
poly(g,[[150,76],[120,10],[100,20],[104,40],[80,36],[88,56],[66,56],[84,72],[100,76]],LG(g,66,10,150,76,[[0,'#8a3ac0'],[1,'#3a1060']]),'#12062a',.7);
for(var k=0;k<5;k++){g.strokeStyle='#d8b8ff';g.lineWidth=.5;g.beginPath();g.moveTo(150,76);g.lineTo([120,100,80,66,88][k],[10,20,36,56,56][k]+((k>2)?14:0));g.stroke()}
poly(g,[[184,70],[222,14],[240,24],[236,44],[256,40],[246,60],[268,62],[250,76],[226,80]],LG(g,184,14,268,80,[[0,'#8a3ac0'],[1,'#3a1060']]),'#12062a',.7);
for(k=0;k<5;k++){g.strokeStyle='#d8b8ff';g.lineWidth=.5;g.beginPath();g.moveTo(184,72);g.lineTo([222,240,256,268,250][k],[14,24,40,62,76][k]);g.stroke()}
g.beginPath();g.moveTo(262,102);g.bezierCurveTo(240,120,220,96,200,100);g.bezierCurveTo(176,104,160,112,142,100);g.bezierCurveTo(128,92,114,96,104,88);g.lineTo(104,100);g.bezierCurveTo(116,112,134,112,150,118);g.bezierCurveTo(176,126,200,114,222,116);g.bezierCurveTo(244,118,258,110,276,96);g.closePath();g.fillStyle=LG(g,0,86,0,126,[[0,'#7a3ab8'],[1,'#2a1050']]);g.fill();g.strokeStyle='#12062a';g.lineWidth=.8;g.stroke();
poly(g,[[270,92],[290,80],[286,98],[276,104]],'#6a30a8','#12062a',.6);
ell(g,160,98,34,13,LG(g,0,84,0,112,[[0,'#8a44c8'],[1,'#3a1668']]),-.05);ell(g,160,104,30,7,'#d8b8e8');for(k=0;k<7;k++){g.strokeStyle='rgba(120,70,150,.5)';g.lineWidth=.4;g.beginPath();g.moveTo(134+k*8,98);g.lineTo(134+k*8,110);g.stroke()}
for(k=0;k<9;k++)poly(g,[[124+k*9,86-Math.sin(k/2)*3],[127+k*9,78-Math.sin(k/2)*3],[130+k*9,86-Math.sin(k/2)*3]],'#ffd84a');
poly(g,[[84,92],[96,82],[112,84],[130,92],[130,108],[112,112],[98,106]],LG(g,84,82,130,112,[[0,'#9a4cd0'],[1,'#3a1668']]),'#12062a',.7);
poly(g,[[96,86],[82,84],[56,92],[58,98],[80,100],[100,104]],LG(g,56,84,100,104,[[0,'#a456d4'],[1,'#481c80']]),'#12062a',.7);
poly(g,[[60,100],[82,102],[100,106],[92,112],[70,106]],'#2a0c40','#12062a',.5);
for(k=0;k<5;k++)poly(g,[[64+k*5,99],[66+k*5,104],[68+k*5,99]],'#fff4d0');
poly(g,[[112,84],[120,66],[126,86]],'#f6ecc0','#12062a',.5);poly(g,[[100,82],[102,66],[110,84]],'#f6ecc0','#12062a',.5);
glow(g,92,90,12,'#ffd030',.9);poly(g,[[88,89],[97,87],[96,92],[88,92]],'#ffe040');g.fillStyle='#200000';g.fillRect(93,88,1.2,3.4);
g.shadowColor='#ff7020';g.shadowBlur=10;g.fillStyle=LG(g,56,0,0,0,[[0,'#ffe880'],[.5,'#ff8a20'],[1,'rgba(255,60,0,0)']]);poly(g,[[58,100],[30,92],[8,100],[26,106],[4,116],[34,112],[58,104]],g.fillStyle);g.shadowBlur=0;
for(k=0;k<14;k++)spark(g,6+R_(k)*50,86+R_(k+4)*32,.8+R_(k+2),'#ffb040');
poly(g,[[0,180],[0,150],[40,140],[90,146],[140,138],[200,146],[260,138],[320,148],[320,180]],'#0a0618');vig(g,.5);grain(g,.04)}
function airship(g){g.fillStyle=LG(g,0,0,0,150,[[0,'#2a58c8'],[.35,'#6aa8f0'],[.7,'#ffc88a'],[1,'#ffe8b8']]);g.fillRect(0,0,320,180);
glow(g,240,112,160,'#ffd890',.9);beams(g,240,112,14,-Math.PI,-.1,'#fff0c0',.2);g.fillStyle=RG(g,240,112,3,20,[[0,'#fff'],[1,'#ffe090']]);g.beginPath();g.arc(240,112,20,0,6.2832);g.fill();
cloud(g,60,40,160,16,'#ffffff',.8,2);cloud(g,270,60,120,14,'#fff0e0',.7,5);
for(var i=0;i<3;i++){var sx=[40,270,200][i],sy=[70,50,86][i],sc=[.28,.22,.2][i];g.save();g.translate(sx,sy);g.scale(sc,sc);ell(g,0,0,26,16,'#c8b8a8');g.fillStyle='#8a5a30';g.fillRect(-12,18,24,6);g.restore()}
cloud(g,160,150,380,34,'#fff3e0',.95,11);cloud(g,40,160,240,26,'#ffd8b0',.9,17);cloud(g,290,164,220,24,'#ffe0c0',.9,23);
var cx=160,cy=70;g.strokeStyle='#4a3020';g.lineWidth=.5;for(i=-4;i<=4;i++){g.beginPath();g.moveTo(cx+i*8,cy+26);g.lineTo(cx+i*5,cy+52);g.stroke()}
g.save();g.beginPath();g.ellipse(cx,cy,64,34,0,0,6.2832);g.clip();for(i=0;i<12;i++){g.fillStyle=i%2?'#f6efdc':'#d83030';g.fillRect(cx-64+i*10.7,cy-36,10.7,72)}g.fillStyle=RG(g,cx-20,cy-16,4,70,[[0,'rgba(255,255,255,.55)'],[.5,'rgba(255,255,255,0)'],[1,'rgba(20,10,40,.55)']]);g.fillRect(cx-70,cy-40,140,80);g.restore();
g.strokeStyle='#5a2a18';g.lineWidth=1;g.beginPath();g.ellipse(cx,cy,64,34,0,0,6.2832);g.stroke();
g.strokeStyle='#d8a838';g.lineWidth=1.4;g.beginPath();g.ellipse(cx,cy,64,34,0,.1,Math.PI-.1);g.stroke();
poly(g,[[cx-34,cy+52],[cx+34,cy+52],[cx+40,cy+60],[cx+26,cy+70],[cx-28,cy+70],[cx-42,cy+60]],LG(g,0,cy+52,0,cy+70,[[0,'#a06a38'],[1,'#4a2c18']]),'#241408',.6);
g.fillStyle='#3a2410';g.fillRect(cx-36,cy+56,72,1.4);for(i=0;i<7;i++){g.fillStyle='#ffe590';g.fillRect(cx-28+i*9,cy+60,3,3);glow(g,cx-26.5+i*9,cy+61.5,5,'#ffd070',.5)}
poly(g,[[cx+40,cy+54],[cx+54,cy+50],[cx+54,cy+68],[cx+40,cy+62]],'#7a4a24','#241408',.5);poly(g,[[cx-42,cy+54],[cx-56,cy+48],[cx-54,cy+60],[cx-42,cy+62]],'#b03030','#241408',.5);
g.strokeStyle='#c8c8d8';g.lineWidth=1;g.beginPath();g.moveTo(cx+54,cy+59);g.lineTo(cx+62,cy+59);g.stroke();for(i=0;i<3;i++){g.save();g.translate(cx+62,cy+59);g.rotate(i*2.09+.4);g.fillStyle='rgba(230,230,240,.8)';g.fillRect(-.5,-9,1,9);g.restore()}
g.strokeStyle='#3a2410';g.lineWidth=.8;g.beginPath();g.moveTo(cx,cy-34);g.lineTo(cx,cy-52);g.stroke();poly(g,[[cx,cy-52],[cx+16,cy-47],[cx,cy-42]],'#e84860','#6a1020',.4);
motes(g,40,6,'#ffffff',20,20,300,150);vig(g,.35)}
function crystal(g,x,yb,h,w,c1,c2,c3){var t=yb-h;poly(g,[[x-w,yb],[x-w,t+w*.8],[x,t],[x,yb]],c1);poly(g,[[x,yb],[x,t],[x+w,t+w*.8],[x+w,yb]],c2);poly(g,[[x-w,t+w*.8],[x,t],[x+w,t+w*.8],[x,t+w*1.3]],c3,'rgba(255,255,255,.7)',.4);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-w*.55,t+w*1.4,.9,h*.5);glow(g,x,yb-h*.45,h*.9,c3,.35)}
function cave(g){g.fillStyle=LG(g,0,0,0,180,[[0,'#04040e'],[.5,'#0c0c2a'],[1,'#141438']]);g.fillRect(0,0,320,180);
glow(g,160,10,150,'#7aa8ff',.5);beams(g,160,-10,6,.9,2.2,'#a8c8ff',.18);
for(var i=0;i<18;i++){var sx=i*19+R_(i)*8,sh=10+R_(i+3)*28;poly(g,[[sx-6,0],[sx+6,0],[sx+R_(i+5)*3,sh]],LG(g,sx-6,0,sx+6,0,[[0,'#2a2a52'],[1,'#12122a']]))}
poly(g,[[0,180],[0,120],[30,110],[60,118],[100,104],[140,112],[200,106],[250,116],[290,108],[320,118],[320,180]],'#10102a');
var cs=[[50,138,48,12,'#2a9ac8','#1a6a98','#60e8ff'],[96,132,70,15,'#b0308a','#70185a','#ff68d8'],[160,138,92,20,'#20a860','#127040','#68ffa8'],[222,134,64,14,'#c89a20','#8a6410','#ffe068'],[268,138,44,11,'#6a50c8','#40308a','#b098ff']];
cs.forEach(function(c){crystal(g,c[0],c[1],c[2],c[3],c[4],c[5],c[6])});
[[24,140,24,7,'#2a9ac8','#1a6a98','#60e8ff'],[296,142,28,8,'#b0308a','#70185a','#ff68d8'],[130,142,26,7,'#6a50c8','#40308a','#b098ff'],[192,142,22,6,'#2a9ac8','#1a6a98','#60e8ff']].forEach(function(c){crystal(g,c[0],c[1],c[2],c[3],c[4],c[5],c[6])});
g.fillStyle=LG(g,0,142,0,180,[[0,'#0a1a3a'],[1,'#04060f']]);g.fillRect(0,142,320,38);
g.save();g.globalAlpha=.35;g.translate(0,284);g.scale(1,-1);cs.forEach(function(c){crystal(g,c[0],c[1]+0,c[2]*.8,c[3],c[4],c[5],c[6])});g.restore();
g.fillStyle=LG(g,0,140,0,180,[[0,'rgba(10,20,50,0)'],[1,'rgba(4,6,15,.85)']]);g.fillRect(0,140,320,40);
for(i=0;i<16;i++){g.strokeStyle='rgba(200,230,255,'+(.08+R_(i)*.1)+')';g.lineWidth=.4;g.beginPath();g.ellipse(30+R_(i)*260,150+R_(i+4)*26,8+R_(i+2)*12,1.2+R_(i+6)*1.2,0,0,6.2832);g.stroke()}
for(i=0;i<16;i++)spark(g,10+R_(i)*300,30+R_(i+9)*110,1+R_(i+2)*1.6,['#60e8ff','#ff68d8','#68ffa8','#ffe068'][i%4]);
cloud(g,160,150,320,20,'#7a9ae0',.25,4);vig(g,.55)}
function village(g){g.fillStyle=LG(g,0,0,0,150,[[0,'#04061c'],[.5,'#12206a'],[1,'#3a4eaa']]);g.fillRect(0,0,320,180);stars(g,110,5,90,.9);
glow(g,230,46,120,'#9ab0ff',.6);g.fillStyle=RG(g,230,46,3,24,[[0,'#ffffff'],[.6,'#eef0ff'],[1,'#b8c0ec']]);g.beginPath();g.arc(230,46,22,0,6.2832);g.fill();ell(g,224,40,5,4,'rgba(120,130,190,.3)');ell(g,238,52,3.5,3,'rgba(120,130,190,.3)');
cloud(g,100,40,150,12,'#6a7ac8',.35,2);ridge(g,100,40,.03,.07,3,'#243272','#10183e',160);ridge(g,116,26,.05,.1,6,'#1a2658','#0c1230',170);
for(var i=0;i<22;i++)fir(g,i*15+R_(i)*6,124+R_(i+5)*4,14+R_(i)*14,'#0e1a3a','#081028');
g.fillStyle=LG(g,0,126,0,180,[[0,'#1a2a44'],[1,'#080e1c']]);g.fillRect(0,126,320,54);
g.fillStyle=LG(g,0,140,0,180,[[0,'#2a3c88'],[1,'#10183a']]);poly(g,[[0,180],[0,150],[120,142],[200,142],[320,152],[320,180]],g.fillStyle);
g.fillStyle=rgba('#e8ecff',.35);g.fillRect(222,146,16,1);g.fillRect(226,150,10,1);g.fillRect(224,156,12,1);
var hs=[[20,110,30,24],[58,104,26,30],[94,112,34,22],[136,98,28,34],[176,108,32,26],[258,106,34,28],[296,112,24,22]];
hs.forEach(function(h,j){var x=h[0],y=h[1]+14,w=h[2],hh=h[3];g.fillStyle=LG(g,x,0,x+w,0,[[0,'#3a2c48'],[1,'#1c1428']]);g.fillRect(x,y,w,hh);poly(g,[[x-3,y],[x+w/2,y-w*.5],[x+w+3,y]],'#2a1420','#0a0610',.4);
for(var q=0;q<2;q++){var wx=x+4+q*(w-12);g.fillStyle='#ffd070';g.fillRect(wx,y+6,4.4,5.4);glow(g,wx+2.2,y+8.7,9,'#ffb840',.55);g.strokeStyle='#4a2c10';g.lineWidth=.4;g.beginPath();g.moveTo(wx+2.2,y+6);g.lineTo(wx+2.2,y+11.4);g.stroke()}
if(j%2===0){g.fillStyle='#1c1420';g.fillRect(x+w-7,y-w*.4,3,w*.3);for(q=0;q<4;q++){g.fillStyle='rgba(200,200,230,'+(.25-q*.05)+')';g.beginPath();g.arc(x+w-5.5+q*2,y-w*.4-q*5,2+q,0,6.2832);g.fill()}}});
poly(g,[[198,76],[206,76],[206,60],[202,50],[198,60]],'#2a2038','#0a0610',.4);poly(g,[[196,76],[208,76],[208,100],[196,100]],'#2a2038');g.fillStyle='#ffd070';g.fillRect(200,84,4,7);glow(g,202,87,12,'#ffb840',.6);
g.strokeStyle='#2a2038';g.lineWidth=2;g.beginPath();g.moveTo(206,152);g.quadraticCurveTo(218,142,232,152);g.stroke();
for(i=0;i<26;i++){var fx=R_(i*3)*320,fy=130+R_(i+8)*44,fa=.3+.7*Math.abs(Math.sin(i*1.7));g.fillStyle='rgba(220,255,140,'+fa+')';g.beginPath();g.arc(fx,fy,.8,0,6.2832);g.fill();glow(g,fx,fy,5,'#d8ff80',fa*.5)}
poly(g,[[0,180],[0,156],[30,166],[60,176],[60,180]],'#04060e');for(i=0;i<5;i++)fir(g,12+i*8,180-i*2,60-i*6,'#04060e','#02040a');
poly(g,[[320,180],[320,150],[290,162],[256,176],[256,180]],'#04060e');for(i=0;i<4;i++)fir(g,312-i*9,180-i*2,52-i*5,'#04060e','#02040a');vig(g,.5)}
function eye(g,x,y,s,iris,flip){g.save();g.translate(x,y);g.scale(flip?-s:s,s);g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,4.6,5.4,0,0,6.2832);g.fill();g.fillStyle=LG(g,0,-5,0,5,[[0,iris[0]],[1,iris[1]]]);g.beginPath();g.ellipse(.4,.4,3.5,4.9,0,0,6.2832);g.fill();g.fillStyle='#141030';g.beginPath();g.ellipse(.5,.7,1.8,2.7,0,0,6.2832);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-1.2,-1.8,1.2,0,6.2832);g.fill();g.beginPath();g.arc(1.6,2.2,.6,0,6.2832);g.fill();
g.strokeStyle='#1a1230';g.lineWidth=1.1;g.beginPath();g.moveTo(-5.2,-1);g.quadraticCurveTo(-1,-6.6,5.2,-2.4);g.stroke();g.restore()}
function paladin(g){g.fillStyle=RG(g,160,90,0,230,[[0,'#ffffff'],[.25,'#bfe6ff'],[.6,'#4a86e8'],[1,'#10205a']]);g.fillRect(0,0,320,180);
for(var i=0;i<46;i++){var a=i/46*6.2832+R_(i)*.1;g.strokeStyle='rgba(255,255,255,'+(.15+R_(i+3)*.35)+')';g.lineWidth=.4+R_(i+7)*1.4;g.beginPath();g.moveTo(160+Math.cos(a)*(40+R_(i+9)*30),90+Math.sin(a)*(40+R_(i+9)*30));g.lineTo(160+Math.cos(a)*300,90+Math.sin(a)*300);g.stroke()}
glow(g,176,70,110,'#fff2b0',.55);for(i=0;i<34;i++){var px=R_(i*2)*320,py=R_(i*5+3)*180;poly(g,[[px,py],[px+2.4,py+1],[px+1,py+3]],'rgba(255,230,160,'+(.4+R_(i)*.5)+')')}
poly(g,[[130,70],[96,74],[56,104],[30,150],[18,180],[120,180],[150,150]],LG(g,30,70,150,180,[[0,'#e84a5a'],[.6,'#a81c34'],[1,'#5a0e22']]),'#2a0610',.8);
poly(g,[[96,74],[70,110],[54,150],[70,180],[84,150],[100,110]],'rgba(60,0,16,.35)');poly(g,[[130,70],[120,110],[110,150],[120,180],[130,150]],'rgba(255,170,170,.25)');
poly(g,[[22,172],[48,176],[70,180],[18,180]],'#f8d848');
poly(g,[[196,76],[212,62],[218,24],[240,2],[246,4],[226,30],[222,66],[210,84]],LG(g,196,60,246,0,[[0,'#cfd8f0'],[1,'#ffffff']]),'#3a4468',.6);
poly(g,[[214,70],[236,6],[238,8],[218,72]],'#ffffff');glow(g,232,18,50,'#bfe8ff',.7);spark(g,244,4,5,'#ffffff');
poly(g,[[200,78],[222,70],[226,76],[204,86]],'#f0c040','#6a4a10',.6);
poly(g,[[118,96],[196,96],[204,170],[160,180],[112,170]],LG(g,118,96,204,170,[[0,'#e8f0ff'],[.5,'#9ab4e8'],[1,'#4a62b0']]),'#1a2a60',.8);
poly(g,[[140,100],[176,100],[170,150],[146,150]],'#2a4ab8','#fff',.0);poly(g,[[152,104],[164,104],[166,128],[158,140],[150,128]],'#f0c040','#8a6a14',.6);g.fillStyle='#d83848';g.beginPath();g.arc(158,118,4,0,6.2832);g.fill();g.fillStyle='#ffd0d0';g.beginPath();g.arc(157,117,1.4,0,6.2832);g.fill();
poly(g,[[116,146],[204,146],[204,156],[116,156]],'#7a4a22','#2a1608',.5);poly(g,[[152,144],[166,144],[166,158],[152,158]],'#f0c040','#6a4a10',.5);
g.fillStyle=LG(g,98,0,138,0,[[0,'#f6fbff'],[1,'#8aa2d8']]);g.beginPath();g.ellipse(112,94,24,16,-.3,0,6.2832);g.fill();g.strokeStyle='#f0c040';g.lineWidth=1.4;g.stroke();
g.fillStyle=LG(g,190,0,236,0,[[0,'#8aa2d8'],[1,'#f6fbff']]);g.beginPath();g.ellipse(204,92,24,16,.3,0,6.2832);g.fill();g.strokeStyle='#f0c040';g.lineWidth=1.4;g.stroke();
poly(g,[[190,88],[212,84],[216,100],[196,106]],LG(g,190,84,216,106,[[0,'#dfe8ff'],[1,'#8aa2d8']]),'#1a2a60',.7);ell(g,208,92,5,6,'#f1c9a0');
poly(g,[[96,98],[118,94],[128,118],[112,134],[100,124]],LG(g,96,94,128,134,[[0,'#dfe8ff'],[1,'#7a92c8']]),'#1a2a60',.7);ell(g,122,126,8,7,'#f1c9a0','#1a2a60');
poly(g,[[148,86],[172,86],[170,98],[150,98]],'#e8b890');
ell(g,160,62,22,26,'#ffe1c4');g.strokeStyle='#8a5a40';g.lineWidth=.4;g.stroke();
poly(g,[[138,60],[142,34],[160,26],[178,34],[182,60],[176,48],[160,42],[144,48]],LG(g,138,26,182,60,[[0,'#ffe888'],[1,'#e8a830']]),'#6a4a10',.6);
poly(g,[[140,50],[134,64],[138,76],[144,62]],'#f0c040');poly(g,[[180,50],[186,64],[182,76],[176,62]],'#f0c040');
poly(g,[[138,50],[160,38],[182,50],[182,54],[160,44],[138,54]],LG(g,138,38,182,54,[[0,'#ffffff'],[1,'#8aa2d8']]),'#1a2a60',.7);poly(g,[[152,36],[160,28],[168,36],[160,42]],'#f0c040','#6a4a10',.5);
poly(g,[[166,30],[178,10],[200,4],[182,16],[190,24],[172,28]],LG(g,166,4,200,30,[[0,'#ff7a7a'],[1,'#b81c34']]),'#2a0610',.6);
eye(g,150,64,1,['#7ad0ff','#1a5ac8'],false);eye(g,170,64,1,['#7ad0ff','#1a5ac8'],true);
g.strokeStyle='#8a5a1a';g.lineWidth=1.3;g.beginPath();g.moveTo(143,55);g.quadraticCurveTo(150,52,156,56);g.moveTo(177,55);g.quadraticCurveTo(170,52,164,56);g.stroke();
g.strokeStyle='#b0643c';g.lineWidth=.6;g.beginPath();g.moveTo(160,68);g.lineTo(159,73);g.lineTo(161,73);g.stroke();g.strokeStyle='#a03a3a';g.lineWidth=.8;g.beginPath();g.moveTo(153,78);g.quadraticCurveTo(160,83,167,78);g.stroke();
g.fillStyle='rgba(255,120,120,.28)';g.beginPath();g.ellipse(145,73,4,2,0,0,6.2832);g.ellipse(175,73,4,2,0,0,6.2832);g.fill();
for(i=0;i<5;i++)spark(g,60+R_(i)*200,20+R_(i+5)*120,1.4+R_(i+3)*2,'#ffffff');vig(g,.4)}
function mage(g){g.fillStyle=RG(g,160,92,0,240,[[0,'#6a3aa8'],[.45,'#2a1468'],[1,'#07041a']]);g.fillRect(0,0,320,180);stars(g,70,9,180,.8);
glow(g,160,96,110,'#a070ff',.45);g.save();g.translate(160,96);
for(var r=0;r<3;r++){g.strokeStyle='rgba('+[ '150,230,255','200,160,255','150,230,255'][r]+','+(.8-r*.15)+')';g.lineWidth=1.1-r*.2;g.beginPath();g.arc(0,0,[84,70,52][r],0,6.2832);g.stroke()}
for(r=0;r<24;r++){var a=r/24*6.2832;g.strokeStyle='rgba(180,240,255,.8)';g.lineWidth=.6;g.beginPath();g.moveTo(Math.cos(a)*72,Math.sin(a)*72);g.lineTo(Math.cos(a+.1)*80,Math.sin(a+.1)*80);g.lineTo(Math.cos(a-.08)*84,Math.sin(a-.08)*84);g.stroke()}
g.strokeStyle='rgba(200,170,255,.8)';g.lineWidth=.8;for(var h=0;h<2;h++){g.beginPath();for(r=0;r<3;r++){var aa=h*Math.PI/3+r*2.0944;g.lineTo(Math.cos(aa-1.5708)*70,Math.sin(aa-1.5708)*70)}g.closePath();g.stroke()}g.restore();
poly(g,[[130,62],[100,70],[78,110],[70,150],[84,180],[120,180],[130,130]],LG(g,70,60,130,180,[[0,'#e8f4ff'],[1,'#8ab0e0']]),'#3a4a80',.5);
poly(g,[[190,62],[220,74],[244,112],[250,150],[236,180],[196,180],[188,130]],LG(g,250,60,190,180,[[0,'#e8f4ff'],[1,'#8ab0e0']]),'#3a4a80',.5);
poly(g,[[124,96],[196,96],[208,180],[112,180]],LG(g,112,96,208,180,[[0,'#6a4ac8'],[.6,'#3a2a98'],[1,'#1a1060']]),'#10083a',.8);
poly(g,[[150,100],[170,100],[176,180],[144,180]],LG(g,0,100,0,180,[[0,'#f0c040'],[1,'#a87a1a']]),'#4a3408',.5);poly(g,[[156,106],[164,106],[166,150],[154,150]],'#38c8d8','#10506a',.4);
poly(g,[[116,84],[204,84],[210,104],[110,104]],LG(g,0,84,0,104,[[0,'#7a5ae0'],[1,'#3a2a98']]),'#10083a',.7);
poly(g,[[190,96],[222,90],[246,66],[238,60],[218,80],[190,84]],LG(g,190,60,246,96,[[0,'#7a5ae0'],[1,'#3a2a98']]),'#10083a',.7);ell(g,244,62,6,6,'#f1c9a0');
glow(g,246,58,50,'#a0f0ff',.7);spark(g,246,58,6,'#ffffff');
poly(g,[[118,100],[104,126],[110,132],[124,106]],LG(g,104,100,124,132,[[0,'#7a5ae0'],[1,'#3a2a98']]),'#10083a',.7);ell(g,108,130,6,6,'#f1c9a0');
g.strokeStyle='#8a5a2a';g.lineWidth=2.4;g.beginPath();g.moveTo(106,176);g.lineTo(106,40);g.stroke();g.strokeStyle='#d8a85a';g.lineWidth=.7;g.beginPath();g.moveTo(105.4,176);g.lineTo(105.4,40);g.stroke();
g.strokeStyle='#e8c050';g.lineWidth=1.6;g.beginPath();g.arc(106,32,8,.6,5.7);g.stroke();glow(g,106,30,36,'#8affff',.8);g.fillStyle=RG(g,105,29,0,6.4,[[0,'#ffffff'],[.5,'#9affff'],[1,'#20a8d8']]);g.beginPath();g.arc(106,30,6,0,6.2832);g.fill();
poly(g,[[148,88],[172,88],[170,98],[150,98]],'#e8b890');
poly(g,[[128,58],[134,24],[160,12],[186,24],[192,58],[190,84],[170,92],[150,92],[130,84]],LG(g,128,12,192,92,[[0,'#6a4ac8'],[1,'#241468']]),'#10083a',.8);
ell(g,160,60,22,26,'#ffe9d6');g.strokeStyle='#8a5a60';g.lineWidth=.4;g.stroke();
poly(g,[[136,54],[142,34],[160,28],[178,34],[184,54],[176,46],[160,40],[144,46]],'#e8f2ff','#7a8ac0',.5);poly(g,[[138,52],[132,84],[138,112],[144,86],[146,58]],'#e8f2ff','#7a8ac0',.5);poly(g,[[182,52],[188,84],[182,112],[176,86],[174,58]],'#e8f2ff','#7a8ac0',.5);
poly(g,[[146,40],[150,52],[160,44],[170,52],[174,40],[160,36]],'#f6fbff');
eye(g,150,62,1,['#e0a0ff','#7a28c8'],false);eye(g,170,62,1,['#e0a0ff','#7a28c8'],true);
g.strokeStyle='#9aa8d8';g.lineWidth=1.2;g.beginPath();g.moveTo(143,53);g.quadraticCurveTo(150,50,156,54);g.moveTo(177,53);g.quadraticCurveTo(170,50,164,54);g.stroke();
g.strokeStyle='#b0643c';g.lineWidth=.6;g.beginPath();g.moveTo(160,66);g.lineTo(159,71);g.lineTo(161,71);g.stroke();g.strokeStyle='#b04a5a';g.lineWidth=.8;g.beginPath();g.moveTo(154,76);g.quadraticCurveTo(160,80,166,76);g.stroke();
g.fillStyle='rgba(255,130,150,.28)';g.beginPath();g.ellipse(145,71,4,2,0,0,6.2832);g.ellipse(175,71,4,2,0,0,6.2832);g.fill();
for(var i=0;i<30;i++){var t=i/30*12.5,rr=10+i*2.2;g.fillStyle=rgba(i%2?'#8affff':'#d8a8ff',.8);g.beginPath();g.arc(246+Math.cos(t)*rr*.5,58-i*3+Math.sin(t)*rr*.2,.5+R_(i)*.8,0,6.2832);g.fill()}
for(i=0;i<8;i++){var rx=40+R_(i)*240,ry=20+R_(i+3)*140;g.strokeStyle=rgba('#a8f0ff',.7);g.lineWidth=.7;g.beginPath();g.moveTo(rx,ry);g.lineTo(rx,ry+7);g.moveTo(rx,ry+1);g.lineTo(rx+3.4,ry+3.6);g.lineTo(rx,ry+5);if(i%2){g.moveTo(rx-3,ry+2);g.lineTo(rx+3,ry+2)}g.stroke()}
for(i=0;i<6;i++)spark(g,40+R_(i+8)*240,20+R_(i+2)*140,1.2+R_(i)*1.8,'#ffffff');vig(g,.45)}
function boss(g){g.fillStyle=LG(g,0,0,0,180,[[0,'#1a0408'],[.5,'#5a1010'],[.85,'#d8501a'],[1,'#ffb040']]);g.fillRect(0,0,320,180);glow(g,70,140,170,'#ff7020',.8);
cloud(g,160,26,340,26,'#2a0a0a',.8,3);cloud(g,60,60,200,18,'#4a1210',.6,8);
poly(g,[[0,180],[0,120],[30,100],[60,88],[84,64],[100,60],[118,86],[150,104],[200,120],[250,126],[320,138],[320,180]],LG(g,0,60,0,180,[[0,'#2a1414'],[1,'#0a0404']]),'#000',.5);
g.fillStyle=LG(g,92,60,100,100,[[0,'#ffe080'],[1,'rgba(255,80,0,0)']]);g.fillRect(96,60,6,40);glow(g,98,62,34,'#ff9030',.8);
poly(g,[[0,180],[0,160],[60,152],[120,160],[200,152],[320,160],[320,180]],LG(g,0,150,0,180,[[0,'#ff9a30'],[1,'#a01808']]));
for(var i=0;i<26;i++){g.fillStyle='rgba(255,'+(140+Math.floor(R_(i)*100))+',40,.85)';g.beginPath();g.arc(R_(i*3)*320,40+R_(i+6)*130,.5+R_(i+2)*.9,0,6.2832);g.fill()}
poly(g,[[196,100],[232,16],[262,28],[250,50],[286,40],[272,70],[318,74],[286,98],[250,120]],LG(g,196,16,318,120,[[0,'#7a2ab0'],[1,'#2a0850']]),'#12041e',.8);
for(var k=0;k<5;k++){g.strokeStyle='#d8a0f0';g.lineWidth=.6;g.beginPath();g.moveTo(206,104);g.lineTo([232,262,286,318,286][k],[16,28,40,74,98][k]);g.stroke()}
poly(g,[[236,150],[320,120],[320,180],[250,180]],LG(g,236,120,320,180,[[0,'#8a3aaa'],[1,'#2a0a50']]),'#12041e',.8);
g.beginPath();g.moveTo(160,132);g.bezierCurveTo(176,116,200,112,224,118);g.bezierCurveTo(250,124,276,150,260,180);g.lineTo(140,180);g.closePath();g.fillStyle=LG(g,150,112,260,180,[[0,'#9a46c4'],[1,'#3a1068']]);g.fill();g.strokeStyle='#12041e';g.lineWidth=.8;g.stroke();
ell(g,214,152,26,24,'#e8c8f4');for(k=0;k<6;k++){g.strokeStyle='rgba(140,90,170,.55)';g.lineWidth=.5;g.beginPath();g.moveTo(194,134+k*7);g.lineTo(236,134+k*7);g.stroke()}
for(k=0;k<8;k++)poly(g,[[176+k*10,124-Math.sin(k/2.4)*8],[180+k*10,112-Math.sin(k/2.4)*8],[184+k*10,124-Math.sin(k/2.4)*8]],'#f8d838','#8a6a10',.4);
poly(g,[[140,120],[176,104],[202,130],[190,160],[160,160],[144,148]],LG(g,140,104,202,160,[[0,'#a050d0'],[1,'#3a1068']]),'#12041e',.8);
poly(g,[[152,128],[100,132],[84,120],[88,140],[100,150],[150,152]],LG(g,84,120,152,152,[[0,'#a456d4'],[1,'#481c80']]),'#12041e',.8);
poly(g,[[88,140],[100,150],[150,152],[148,144],[110,142]],'#2a0c40');for(k=0;k<6;k++)poly(g,[[96+k*8,141+k*.3],[99+k*8,148],[102+k*8,142]],'#fff4d0');for(k=0;k<5;k++)poly(g,[[104+k*9,150],[107+k*9,143],[110+k*9,150]],'#fff4d0');
poly(g,[[160,114],[168,92],[176,118]],'#f6ecc0','#12041e',.5);poly(g,[[142,118],[138,96],[152,116]],'#f6ecc0','#12041e',.5);
poly(g,[[124,112],[142,118],[144,126],[126,122]],'#ffe040','#6a3a00',.4);glow(g,132,118,14,'#ffd030',.9);g.fillStyle='#300000';g.fillRect(131,115,1.6,5);
g.shadowColor='#ff6010';g.shadowBlur=12;g.fillStyle=LG(g,92,0,0,0,[[0,'#ffffff'],[.2,'#ffe880'],[.55,'#ff8a20'],[1,'rgba(255,50,0,0)']]);poly(g,[[96,138],[60,124],[30,134],[0,128],[0,166],[34,156],[64,160],[96,148]],g.fillStyle);g.shadowBlur=0;
for(k=0;k<22;k++)spark(g,R_(k)*90,118+R_(k+3)*50,.7+R_(k+5)*1.2,'#ffc050');
g.save();g.translate(30,160);g.scale(.8,.8);poly(g,[[-3,0],[3,0],[4,-18],[-4,-18]],'#0a0408');ell(g,0,-22,4,4.4,'#0a0408');poly(g,[[3,-14],[12,-30],[14,-28],[6,-12]],'#0a0408');poly(g,[[11,-31],[13,-44],[15,-31]],'#f6f0ff');poly(g,[[-6,-16],[-16,-4],[-14,0],[-4,-10]],'#a81c34');g.restore();
vig(g,.5);grain(g,.04)}
var SC={sword:sword,castle:castle,dragon:dragon,airship:airship,crystal:cave,village:village,paladin:paladin,mage:mage,boss:boss};
window.artHD=function(g,k){g.save();g.scale(g.canvas.width/320,g.canvas.height/180);g.lineJoin='round';(SC[k]||sword)(g);g.restore()};
if(typeof GAL!=='undefined'){GAL.push({id:'g7',t:'Le paladin, version animé',k:'paladin',cost:100},{id:'g8',t:'La mage, version animée',k:'mage',cost:100},{id:'g9',t:'Dragon ancestral',k:'boss',cost:120})}
if(typeof gallery==='function'){var og12=gallery;gallery=function(){og12();GAL.forEach(function(a){var c=document.getElementById(a.id);if(c){c.width=640;c.height=360;c.style.imageRendering='auto';try{artHD(c.getContext('2d'),a.k)}catch(e){}}})}}
})();
