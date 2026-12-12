/* v1.48.0 : charge hd.js en l'ameliorant (chateau fondu dans le paysage, montagnes plus detaillees) ; en cas de probleme, hd.js d'origine est utilise tel quel. v1.50.38 : avec le code NOEL (S.elf), les decors haute definition sont enneiges (montagnes, toits du chateau, sapins, prairie, chemin) ; si une des modifications ne s'applique pas, le decor d'origine est conserve. */
(function(){
/* ---- nouvelles fonctions (executees dans la portee de hd.js) ---- */
function p_hsFar(x){var v=(Math.sin(x*.021+1)+Math.sin(x*.047+2.3)*.6+1.6)/3.2;return 100-58*v-3.4*Math.abs(Math.sin(x*.13+.8))-1.6*Math.sin(x*.29+2.1)-1.1*Math.sin(x*.57+.4)*v}
function p_tower(g,x,y,w,h,P,win){var C=P.castle,i,j,cx0=x+w/2,gr=g.createLinearGradient(x,0,x+w,0);
gr.addColorStop(0,C.l);gr.addColorStop(.55,mixc(C.l,C.d,.55));gr.addColorStop(1,C.d);g.fillStyle=gr;g.fillRect(x,y,w,h);
g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=.3;for(j=2.4;j<h;j+=2.4){g.beginPath();g.moveTo(x,y+j);g.lineTo(x+w,y+j);g.stroke()}
g.fillStyle=gr;for(i=0;i<w;i+=w/5)g.fillRect(x+i,y-2.4,w/10+.2,2.4);
g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x,y,w,.7);
[8,21].forEach(function(wy){if(wy+5>h)return;g.fillStyle=win;g.beginPath();g.moveTo(cx0-1.2,y+wy+5);g.lineTo(cx0-1.2,y+wy+1.2);g.arc(cx0,y+wy+1.2,1.2,Math.PI,0);g.lineTo(cx0+1.2,y+wy+5);g.closePath();g.fill();
if(C.lit){var hh=g.createRadialGradient(cx0,y+wy+3,.5,cx0,y+wy+3,6);hh.addColorStop(0,'rgba(255,210,100,.4)');hh.addColorStop(1,'rgba(255,210,100,0)');g.fillStyle=hh;g.fillRect(cx0-6,y+wy-3,12,12)}});
var rh=Math.round(w*1.35),rg=g.createLinearGradient(x,0,x+w,0);rg.addColorStop(0,C.rl);rg.addColorStop(1,C.rd);
g.fillStyle=rg;g.beginPath();g.moveTo(x-1.8,y-2.4);g.lineTo(cx0,y-2.4-rh);g.lineTo(x+w+1.8,y-2.4);g.closePath();g.fill();
g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.moveTo(x-1.8,y-2.4);g.lineTo(cx0,y-2.4-rh);g.lineTo(cx0+.2,y-2.4);g.closePath();g.fill();
g.fillStyle='#e8c860';g.fillRect(cx0-.2,y-2.4-rh-3,.4,3);return y-2.4-rh}
function p_castle(g,P){var x=148,y=70,C0=P.castle,hz=P.far.haze,
C={l:mixc(C0.l,hz,.36),d:mixc(C0.d,hz,.32),rl:mixc(C0.rl,hz,.3),rd:mixc(C0.rd,hz,.28),win:C0.win,lit:C0.lit},P2=Object.assign({},P,{castle:C}),w=C0.win,i,top;
var gr=g.createLinearGradient(x,0,x+44,0);gr.addColorStop(0,C.l);gr.addColorStop(1,C.d);g.fillStyle=gr;g.fillRect(x,y+12,44,28);
g.fillStyle=gr;for(i=0;i<44;i+=4)g.fillRect(x+i,y+9.6,2,2.4);
g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=.3;for(var j=2.4;j<28;j+=2.4){g.beginPath();g.moveTo(x,y+12+j);g.lineTo(x+44,y+12+j);g.stroke()}
tower(g,x-8,y+2,12,38,P2,w);tower(g,x+40,y+4,12,36,P2,w);top=tower(g,x+16,y-10,12,50,P2,w);
g.fillStyle=mixc('#e8c030',hz,.25);g.beginPath();g.moveTo(x+22.2,top-.6);g.lineTo(x+31,top+2.4);g.lineTo(x+22.2,top+5);g.closePath();g.fill();
g.fillStyle=mixc('#c02838',hz,.25);g.beginPath();g.moveTo(x+22.2,top+.4);g.lineTo(x+28.4,top+2.4);g.lineTo(x+22.2,top+4);g.closePath();g.fill();
g.fillStyle=mixc('#464658',hz,.35);g.beginPath();g.moveTo(x+17,y+40);g.lineTo(x+17,y+31);g.arc(x+22,y+31,5,Math.PI,0);g.lineTo(x+27,y+40);g.closePath();g.fill();
[[x+6,y+22],[x+34,y+22]].forEach(function(p){g.fillStyle=w;g.fillRect(p[0],p[1],1.6,3.2);g.beginPath();g.arc(p[0]+.8,p[1],.8,Math.PI,0);g.fill();
if(C0.lit){var hh=g.createRadialGradient(p[0]+.8,p[1]+1.6,.3,p[0]+.8,p[1]+1.6,5);hh.addColorStop(0,'rgba(255,210,100,.4)');hh.addColorStop(1,'rgba(255,210,100,0)');g.fillStyle=hh;g.fillRect(p[0]-5,p[1]-4,11,11)}});
var m=g.createRadialGradient(x+22,y+34,4,x+22,y+34,52);m.addColorStop(0,rgba(hz,.36));m.addColorStop(.6,rgba(hz,.14));m.addColorStop(1,rgba(hz,0));g.fillStyle=m;g.fillRect(x-34,y-40,112,100)}
function p_farRange(g,P,lx){var x,y,i,hz=P.far.haze,top=mixc(P.far.a,hz,.55),bot=mixc(P.far.b,hz,.62),
f=function(x){return 90-40*((Math.sin(x*.017+4.1)+Math.sin(x*.052+.4)*.55+Math.sin(x*.13+1.2)*.22+1.8)/3.6)-2.2*Math.abs(Math.sin(x*.21+.3))};
g.beginPath();g.moveTo(0,LH);for(x=0;x<=LW;x+=.5)g.lineTo(x,f(x));g.lineTo(LW,LH);g.closePath();g.fillStyle=vg(g,40,118,[[0,top],[1,bot]]);g.fill();
for(x=0;x<LW;x+=.5){y=f(x);if(y<66){var s=f(x+1.5)-f(x-1.5);g.fillStyle=rgba(P.far.sl,(-s*lx>0)?.55:.28);g.fillRect(x,y,.54,Math.max(.4,(66-y)*.55+rn(Math.floor(x*2))*2))}}
for(i=0;i<60;i++){x=rn(i*2.7+11)*LW;y=f(x)+2;g.strokeStyle=rgba(i%2?P.far.b:'#ffffff',.08+rn(i)*.07);g.lineWidth=.45;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rn(i+3)-.5)*5,y+8+rn(i+8)*16);g.stroke()}}
function p_detail(g,P,lx){var i,x,y,s,len,dx,lit,k;
for(k=0;k<4;k++){g.fillStyle=rgba(k%2?P.far.b:'#ffffff',.045);g.beginPath();g.moveTo(0,LH);for(x=0;x<=LW;x+=2)g.lineTo(x,hsFar(x)+16+k*13+Math.sin(x*.19+k)*2);g.lineTo(LW,LH);g.closePath();g.fill()}
for(i=0;i<230;i++){x=3+rn(i*1.9+7)*(LW-6);y=hsFar(x);s=hsFar(x+2)-hsFar(x-2);lit=(-s*lx>0);len=10+rn(i*3.1)*34;dx=(rn(i*4.3)-.5)*8+(lit?-1:1)*2.5;
g.strokeStyle=lit?'rgba(255,255,255,'+(.1+rn(i)*.12).toFixed(3)+')':rgba(P.far.b,.28+rn(i+2)*.2);g.lineWidth=.45+rn(i*9.1)*.7;g.beginPath();g.moveTo(x,y+1.5);g.quadraticCurveTo(x+dx*.4,y+len*.5,x+dx,y+len);g.stroke()}
for(x=0;x<LW;x+=.5){y=hsFar(x);s=hsFar(x+1.6)-hsFar(x-1.6);if(-s*lx>0){g.fillStyle=rgba(P.far.sl,.35);g.fillRect(x,y,.54,.7)}}}
/* ---- neige (code NOEL) : fonctions injectees dans hd.js ---- */
function p_snowOn(){try{return !!S.elf}catch(e){return false}}
function p_snowP(P){if(!snowOn())return P;var Q=JSON.parse(JSON.stringify(P)),k=P.dark||.15,tone=function(c,a){return mixc(mixc(c,'#0c1440',Math.min(.6,k*a*.6)),P.glow,.12)},s0=tone('#ffffff',1.2),s1=tone('#dfe8fa',1.5),s2=tone('#a9b9de',1.8);
SNW={l:tone('#ffffff',.9),d:tone('#b8c6e6',1.4)};
Q.far.sy=106;Q.far.a=mixc(P.far.a,'#ffffff',.3);Q.mid.a=mixc(P.mid.a,s0,.62);Q.mid.b=mixc(P.mid.b,s2,.5);Q.mid.lit=mixc(P.mid.lit,s0,.7);Q.front.a=mixc(P.front.a,s0,.82);Q.front.b=mixc(P.front.b,s2,.7);
Q.castle.rl=mixc(P.castle.rl,s0,.88);Q.castle.rd=mixc(P.castle.rd,s2,.82);
Q.grass=[[0,s0],[.3,s1],[1,s2]];Q.tuft=[mixc(s0,'#ffffff',.6),s1,s2];Q.path=mixc(P.path,s1,.55);Q.fl=['#ffffff','#e8f4ff','#ffffff'];return Q}
function p_coniferSnow(g,x,yb,h,hw){var top=yb-h,k,ty,w,by,d;for(k=0;k<4;k++){ty=top+k*h*.2;w=hw*(.35+.22*k);by=ty+h*.34;d=(by-ty)*.62;
g.fillStyle=SNW.l;g.beginPath();g.moveTo(x,ty);g.lineTo(x-w*.62,ty+d);g.lineTo(x,ty+d*.8);g.closePath();g.fill();
g.fillStyle=SNW.d;g.beginPath();g.moveTo(x,ty);g.lineTo(x+w*.62,ty+d);g.lineTo(x,ty+d*.8);g.closePath();g.fill()}}
function p_roundSnow(g,x,yb,r){g.fillStyle=SNW.l;g.beginPath();g.ellipse(x,yb-6-r*1.55,r*.95,r*.55,0,Math.PI,6.2832);g.closePath();g.fill()}
function p_snowPass(g,P){if(!snowOn())return;var k,x,y,w;
for(k=0;k<16;k++){x=rn(k*6.3+2)*LW;y=138+rn(k*3.9+5)*38;w=10+rn(k*2.2)*24;g.fillStyle=rgba(SNW.d,.28);g.beginPath();g.ellipse(x,y+1.2,w,2.6,0,0,6.2832);g.fill();g.fillStyle=rgba(SNW.l,.55);g.beginPath();g.ellipse(x-1,y-.2,w*.9,2,0,0,6.2832);g.fill()}
for(k=0;k<90;k++){x=rn(k*1.9+8)*LW;y=129+rn(k*4.4+3)*50;g.fillStyle='rgba(255,255,255,'+(.4+rn(k)*.5).toFixed(2)+')';g.fillRect(x,y,.7,.7)}}
/* ---- chargement et application du correctif ---- */
function nm(f,n){return f.toString().replace('p_'+n,n)}
function cut(s,a,b,rep){var i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<i)return null;return s.slice(0,i)+rep+s.slice(j)}
function snowPatch(s){function rep(s,a,b){var i=s.indexOf(a);if(i<0)throw new Error('absent');return s.slice(0,i)+b+s.slice(i+a.length)}
var add='var SNW={l:"#f4f8ff",d:"#c8d2ee"};\n'+nm(p_snowOn,'snowOn')+'\n'+nm(p_snowP,'snowP')+'\n'+nm(p_coniferSnow,'coniferSnow')+'\n'+nm(p_roundSnow,'roundSnow')+'\n'+nm(p_snowPass,'snowPass')+'\n';
s=rep(s,'function paint(key,F){',add+'function paint(key,F){');
s=rep(s,'var P=PAL[key]||PAL.noon,lx=P.lx;','var P=snowP(PAL[key]||PAL.noon),lx=P.lx;');
s=rep(s,'forest(g,P);meadow(g,P);','forest(g,P);meadow(g,P);snowPass(g,P);');
s=rep(s,'function hdBG(k){var key=F+k;','function hdBG(k){var key=F+k+(snowOn()?"s":"");');
s=rep(s,'function conifer(g,x,yb,h,hw,T){','function conifer(g,x,yb,h,hw,T){conifer0(g,x,yb,h,hw,T);if(snowOn())coniferSnow(g,x,yb,h,hw)}function conifer0(g,x,yb,h,hw,T){');
s=rep(s,'function round(g,x,yb,r,T){','function round(g,x,yb,r,T){round0(g,x,yb,r,T);if(snowOn())roundSnow(g,x,yb,r)}function round0(g,x,yb,r,T){');
s=rep(s,'for(k=0;k<46;k++){x=rn(k*5.9+2)*LW;','for(k=0;k<(snowOn()?0:46);k++){x=rn(k*5.9+2)*LW;');
return s}
var code='',out=null,t;
try{var x=new XMLHttpRequest();x.open('GET','hd.js?v='+(self.APP_VERSION||'0'),false);x.send(null);if(x.status===200||x.status===0)code=x.responseText}catch(e){}
if(!code){document.write('<script src="hd.js"><\/script>');return}
try{
t=cut(code,'function hsFar(x){','function hsMid(x){',nm(p_hsFar,'hsFar')+'\n');
if(t)t=cut(t,'function tower(','function conifer(',nm(p_tower,'tower')+'\n'+nm(p_castle,'castle')+'\n'+nm(p_farRange,'farRange')+'\n'+nm(p_detail,'detail')+'\n');
if(t&&t.indexOf('snow(g,P,lx);streaks(g,P,lx);')>0&&t.indexOf('ridge(g,hsFar,P.far.a')>0){out=t.replace('snow(g,P,lx);streaks(g,P,lx);','snow(g,P,lx);streaks(g,P,lx);detail(g,P,lx);').replace('ridge(g,hsFar,P.far.a','farRange(g,P,lx);ridge(g,hsFar,P.far.a')}
}catch(e){out=null}
var fin=out||code;
try{fin=snowPatch(fin)}catch(e){}
(0,eval)(fin);
})();
