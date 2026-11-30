/* v1.46.0 : scene de combat plus haute (plus d'herbe), panneaux heros (gauche) et monstre (droite) plus bas */
(function(){
var P=Object.getPrototypeOf(cx),oF=P.fillRect,oT=P.fillText,shown=1,lastK=null,hudEl=null,EXT=36,BIGH=180+EXT;
cx.fillRect=function(x,y,w,h){if(mode==='quiz'){
if(x===0&&y===0&&w===320&&h===180&&cv.height===BIGH)h=BIGH;
if(x>=8&&x<=80&&((y===8&&w===16&&h===8)||(y===9&&w===14&&h===6)))return;
if(x===6&&w===70&&h===12&&this.fillStyle==='#0c0c24')return;
if(kind==='dragon'){var fd=this.fillStyle;if((x===86&&w===148&&h===10)||(x===88&&y===4&&h===6&&(w===144||fd==='#601010'||fd==='#e83030')))return}
else{var fs=this.fillStyle;if(h===5&&(fs==='#601010'||fs==='#e83030'||(w===2&&fs==='#0c0c24')))return;if(h===7&&fs==='#0c0c24'&&ENM[kind]&&w===ENM[kind].w*2+2)return}}
return oF.call(this,x,y,w,h)};
cx.fillText=function(t){if(mode==='quiz'&&typeof t==='string'&&(t==='CHARGE'||t==='✨ SORT PRÊT !'||t==='DRAGON ANCESTRAL'||t.indexOf('LENT ×')>=0||t.indexOf('FAIBLE ×')>=0))return;return oT.apply(this,arguments)};
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect){c.roundRect(x,y,w,h,r)}else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}}
function txt(c,s,x,y,fill,al,sz,maxw){var f=sz;c.font='bold '+f+'px sans-serif';if(maxw)while(f>6&&c.measureText(s).width>maxw){f--;c.font='bold '+f+'px sans-serif'}
c.textAlign=al;c.textBaseline='alphabetic';c.lineWidth=3;c.lineJoin='round';c.strokeStyle='rgba(6,8,24,.92)';c.strokeText(s,x,y);c.fillStyle=fill;oT.call(c,s,x,y)}
function panel(c,x,y,w,h,stroke){rr(c,x,y,w,h,7);c.fillStyle='rgba(8,10,32,.64)';c.fill();c.lineWidth=1;c.strokeStyle=stroke;c.stroke();
rr(c,x+1,y+1,w-2,h/2-1,6);var g=c.createLinearGradient(0,y,0,y+h/2);g.addColorStop(0,'rgba(255,255,255,.11)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fill()}
function heart(c,x,y,s,full,pulse){c.save();c.translate(x,y+s*.5);c.scale(pulse,pulse);c.translate(-x,-(y+s*.5));
c.beginPath();c.moveTo(x,y+s*.3);c.bezierCurveTo(x,y-s*.12,x-s*.58,y-s*.12,x-s*.58,y+s*.26);c.bezierCurveTo(x-s*.58,y+s*.6,x-s*.1,y+s*.78,x,y+s);c.bezierCurveTo(x+s*.1,y+s*.78,x+s*.58,y+s*.6,x+s*.58,y+s*.26);c.bezierCurveTo(x+s*.58,y-s*.12,x,y-s*.12,x,y+s*.3);c.closePath();
if(full){var g=c.createLinearGradient(0,y,0,y+s);g.addColorStop(0,'#ff9a9a');g.addColorStop(1,'#d81a2c');c.fillStyle=g;c.fill();c.lineWidth=1;c.strokeStyle='#4a0610';c.stroke();c.fillStyle='rgba(255,255,255,.55)';oF.call(c,x-s*.36,y+s*.14,1.5,1.5)}
else{c.fillStyle='rgba(50,18,40,.7)';c.fill();c.lineWidth=1;c.strokeStyle='rgba(255,120,140,.45)';c.stroke()}c.restore()}
function bar(c,bx,by,bw,bh,frac,top,bot,ticks){rr(c,bx,by,bw,bh,bh/2);c.fillStyle='rgba(30,36,70,.85)';c.fill();
var fw=Math.max(0,bw*Math.min(1,frac));if(fw>1){c.save();rr(c,bx,by,bw,bh,bh/2);c.clip();var g=c.createLinearGradient(0,by,0,by+bh);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;oF.call(c,bx,by,fw,bh);c.fillStyle='rgba(255,255,255,.35)';oF.call(c,bx,by+1,fw,1.5);c.restore()}
for(var i=1;i<ticks;i++){c.fillStyle='rgba(8,10,32,.85)';oF.call(c,bx+Math.round(bw*i/ticks)-1,by,2,bh)}
rr(c,bx,by,bw,bh,bh/2);c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1;c.stroke()}
function hs(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)}
function drawExt(c){if(cv.height!==BIGH)return;var i;c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;
try{c.translate(0,BIGH);c.scale(1,-1);c.drawImage(BG.night,0,144,320,EXT,0,0,320,EXT)}catch(e){}
c.restore();c.save();
var g=c.createLinearGradient(0,180,0,BIGH);g.addColorStop(0,'rgba(0,10,0,0)');g.addColorStop(1,'rgba(0,10,0,.38)');c.fillStyle=g;oF.call(c,0,180,320,EXT);
for(i=0;i<60;i++){var x=Math.floor(hs(i+3)*320),y=183+Math.floor(hs(i+90)*31),h=3+Math.floor(hs(i+170)*4);c.fillStyle=i%3?'#3f7a36':'#62a84c';oF.call(c,x,y-h,1,h);oF.call(c,x+2,y-h+1,1,h-1);oF.call(c,x-2,y-h+1,1,h-1)}
c.restore()}
var LB='#9db8ee';
function drawHud(c){
var PY=169,PH=45,Y=[178,188,198,208],cm=typeof chMax==='function'?chMax():4,i,pulse=.5+.5*Math.sin(T/5),D=kind==='dragon',E=ENM[kind];cm=Math.max(1,Math.min(6,(cm|0)||4));
var n=Math.min(run.charge||0,cm),full=n>=cm,hp=Math.max(run.hp,0);
c.save();
var LX=4,LW=152,VX=58,VW=84,RT=150;
panel(c,LX,PY,LW,PH,run.hp===1?'rgba(255,90,90,'+(.45+.4*pulse).toFixed(2)+')':full?'rgba(255,224,96,'+(.4+.3*pulse).toFixed(2)+')':'rgba(150,185,255,.4)');
txt(c,'VIE',12,Y[0]+3,LB,'left',8);for(i=0;i<4;i++)heart(c,VX+6+i*14,Y[0]-4.5,9,i<hp,(run.hp===1&&i===0)?1+.14*pulse:1);
txt(c,hp+'/4',RT,Y[0]+3,hp<=1?'#ff8a8a':'#ffd0d0','right',9);
txt(c,full?'PRÊT !':'CHARGE',12,Y[1]+3,full?'#ffe678':LB,'left',8);
var sw=(VW-(cm-1)*3)/cm;
for(i=0;i<cm;i++){var x=VX+i*(sw+3);rr(c,x,Y[1]-3.5,sw,7,3);
if(i<n){var g=c.createLinearGradient(0,Y[1]-3.5,0,Y[1]+3.5);if(full){g.addColorStop(0,pulse>.5?'#fff2a0':'#ffe060');g.addColorStop(1,'#ff9a20');c.shadowColor='rgba(255,200,60,.9)';c.shadowBlur=6+4*pulse}else{g.addColorStop(0,'#aef0ff');g.addColorStop(1,'#2a9ae0');c.shadowColor='rgba(80,200,255,.7)';c.shadowBlur=4}
c.fillStyle=g;c.fill();c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.45)';oF.call(c,x+2,Y[1]-2.5,sw-4,1.5)}
else{c.fillStyle='rgba(40,60,120,.55)';c.fill();c.strokeStyle='rgba(120,150,220,.35)';c.lineWidth=1;c.stroke()}}
txt(c,n+'/'+cm,RT,Y[1]+3,full?'#ffe678':'#9cc0ff','right',9);
var st=run.hp<=1?['Épuisé','#ff7a7a']:run.hp===2?['Fatigué','#ffd070']:['En forme','#8cff9c'];
txt(c,'ÉTAT',12,Y[2]+3,LB,'left',8);txt(c,st[0],VX,Y[2]+3,st[1],'left',9);
var ef=run.slow>0?['🐌 Lent ×'+run.slow,'#d8a0ff']:run.weak>0?['💔 Faible ×'+run.weak,'#ff90b0']:null;
if(ef)txt(c,ef[0],RT,Y[2]+3,ef[1],'right',8,66);
txt(c,'★ '+S.gold+' or',12,Y[3]+3,'#ffd24a','left',9,60);
var ic=(shTier()?'🛡'+shTier()+' ':'')+(swTier()?'⚔'+swTier()+' ':'')+(hasI('am1')?(run.fled?'📿✗ ':'📿 '):'')+(hasI('gl1')?'🧤':'');
if(ic){c.font='9px sans-serif';c.textAlign='right';c.textBaseline='alphabetic';c.fillStyle='#e4f0ff';oT.call(c,ic.trim(),RT,Y[3]+3)}
var MX=160,MW=156,ML=MX+8,MR=MX+MW-8;
panel(c,MX,PY,MW,PH,'rgba(255,150,130,.42)');
if(E&&E.name){if(lastK!==kind){lastK=kind;shown=ehp}shown+=(ehp-shown)*.18;if(Math.abs(shown-ehp)<.004)shown=ehp;
var mx=D?(run.bossNeed||5):(run.en&&run.en.max?run.en.max:1),left=D?Math.max(0,(run.bossNeed||5)-(run.bossHits||0)):Math.max(0,run.en?run.en.hp:0);
var nm=E.name.replace(/^(un|une|le|la|les|l['’])\s*/i,'');nm=nm.charAt(0).toUpperCase()+nm.slice(1);
txt(c,nm,ML,Y[0]+3,'#ffffff','left',10,MW-60);
txt(c,D?Math.round(ehp*100)+'%':Math.max(0,Math.ceil(ehp*mx-.001))+'/'+mx,MR,Y[0]+3,'#ffb0a0','right',9);
bar(c,ML,Y[1]-3.5,MW-16,7,shown,'#ff8a7a','#d02020',D?1:mx);
var pf=run.boss?(run.bossHits||0)/(run.bossNeed||5):Math.min(run.reg+1,15)/15;
txt(c,run.boss?'BOSS':'COMBATS',ML,Y[2]+3,run.boss?'#ff9a8a':LB,'left',8);
bar(c,ML+46,Y[2]-2.5,60,5,pf,run.boss?'#ffb090':'#9ad0ff',run.boss?'#e05030':'#4a8ae0',1);
txt(c,run.boss?(run.bossHits||0)+'/'+(run.bossNeed||5):Math.min(run.reg+1,15)+'/15',MR,Y[2]+3,'#e4f0ff','right',9);
var hint=E.name==='Un mage noir'||kind==='darkmage'?'Vulnérable à la magie élémentaire':D?'Le sort lui retire la moitié de sa vie':left>0?left+' réponse'+(left>1?'s':'')+' pour l’abattre':'';
if(hint)txt(c,hint,ML,Y[3]+3,'#c8d4f4','left',8,MW-16)}
c.restore()}
var osc=window.scene;
if(typeof osc==='function')window.scene=function(){var q=(mode==='quiz'&&run),want=q?BIGH:180;try{if(cv.height!==want)cv.height=want}catch(e){}
osc.apply(this,arguments);try{hudEl=hudEl||document.getElementById('hud');if(hudEl)hudEl.style.display=q?'none':'';if(q){drawExt(cx);drawHud(cx)}}catch(err){}};
})();
