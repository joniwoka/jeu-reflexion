/* v1.50.38 : decor enneige avec le code NOEL (S.elf) : accueil enneige (montagnes, toits du chateau, sol et sapins couverts de neige) et neige qui tombe sur l'accueil et le soir (phase « evening » de la quete). Les decors haute definition de la quete sont enneiges par hdpatch.js ; ici : decor de l'accueil + flocons. Sans le code, rien ne change. */
(function(){
if(window.__snow)return;window.__snow=1;
function on(){try{return !!S.elf}catch(e){return false}}
var last=null,orig=window.buildHome;
function flakes(c,n){var i,x,y,s;c.save();c.fillStyle='#ffffff';
for(i=0;i<n;i++){s=rnd(i+5)<.22?2:1;x=((rnd(i)*(W+60)+Math.sin(T/38+i*1.7)*7+T*(.18+rnd(i+3)*.22))%(W+60))-30;y=(rnd(i+90)*H+T*(.55+rnd(i+11)*.8))%H;c.globalAlpha=s>1?.95:.75;c.fillRect(Math.round(x),Math.round(y),s,s)}
c.restore()}
function buildHomeSnow(){var b=mkc(W,H),c=b.getContext('2d'),x,i,y,h;
grad(c,W,126,['#1a1450','#34226c','#6a3a8c','#b8508a','#ee8a74','#ffb86c','#ffe2a2']);
c.globalAlpha=.3;disc(c,236,104,54,'#ffd890');c.globalAlpha=.5;disc(c,236,104,42,'#ffd890');c.globalAlpha=1;
disc(c,236,104,31,'#ffe6a8');disc(c,236,104,23,'#fff6d0');
c.globalAlpha=.07;c.fillStyle='#fff0c0';for(var k=0;k<7;k++){var a1=(-175+k*24)*Math.PI/180,a2=a1+.17;c.beginPath();c.moveTo(236,104);c.lineTo(236+Math.cos(a1)*320,104+Math.sin(a1)*320);c.lineTo(236+Math.cos(a2)*320,104+Math.sin(a2)*320);c.fill()}c.globalAlpha=1;
ridge(c,100,42,.02,.05,3,['#d0609a','#9a4088','#6a2a70'],84);
castle(c,176,66);
tri(c,174,52,6,4,'#fff4f8','#d0c0e0');tri(c,222,54,6,4,'#fff4f8','#d0c0e0');tri(c,198,40,7,4,'#fff4f8','#d0c0e0');R(c,176,77,44,2,'#f8eef8');
c.globalAlpha=.4;R(c,120,20,150,100,'#c8508a');c.globalAlpha=1;
ridge(c,118,32,.04,.09,6,['#7a4088','#58306a','#442458'],104);
c.globalAlpha=.3;R(c,0,112,W,22,'#f0a080');c.globalAlpha=1;
for(x=0;x<150;x++){y=134+(x>128?Math.round((x-128)*1.3):0);R(c,x,y,1,H-y,'#8e7cb8');R(c,x,y,1,3,'#f8e8f4');R(c,x,y+3,1,2,'#d6c2e6')}
for(i=0;i<16;i++)R(c,Math.floor(rnd(i+5)*140),140+Math.floor(rnd(i+40)*38),3+Math.floor(rnd(i+9)*8),1,'#aa98d0');
for(x=150;x<W;x++){y=148+((x*7)%3);R(c,x,y,1,H,'#8e7cb8');R(c,x,y,1,2,'#f8e8f4')}
for(x=152;x<W;x+=13){h=26+Math.floor(rnd(x)*14);tri(c,x+5,148-h,h,7,'#1c1034','#140a28');R(c,x+4,148,2,4,'#0c0618');
tri(c,x+5,148-h,Math.round(h*.45),4,'#f8e8f4','#d0bce0');tri(c,x+5,148-h+Math.round(h*.3),Math.round(h*.35),6,'#f8e8f4','#d0bce0')}
return b}
if(typeof orig==='function')window.buildHome=function(){return on()?buildHomeSnow():orig.apply(this,arguments)};
var osc=window.scene;
if(typeof osc==='function')window.scene=function(){var r=osc.apply(this,arguments);
try{var o=on();if(o!==last){last=o;try{BGH=null}catch(e){}}
if(o){if(mode==='home')flakes(cx,48);else if((mode==='quiz'||mode==='over')&&typeof phaseKey==='function'&&phaseKey()==='evening')flakes(cx,70)}}catch(e){}
return r};
})();
