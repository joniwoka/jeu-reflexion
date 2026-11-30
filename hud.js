/* v1.43.1 : barre de charge en bas a gauche ; nom et barre de vie de l'ennemi fixes en haut a droite (ne suivent plus l'ennemi) */
(function(){
var P=Object.getPrototypeOf(cx),oF=P.fillRect,oT=P.fillText,shown=1,lastK=null;
cx.fillRect=function(x,y,w,h){if(mode==='quiz'){
if(x>=8&&x<=80&&((y===8&&w===16&&h===8)||(y===9&&w===14&&h===6)))return;
if(kind!=='dragon'){var fs=this.fillStyle;if(h===5&&(fs==='#601010'||fs==='#e83030'||(w===2&&fs==='#0c0c24')))return;if(h===7&&fs==='#0c0c24'&&ENM[kind]&&w===ENM[kind].w*2+2)return}}
return oF.apply(this,arguments)};
cx.fillText=function(t){if(mode==='quiz'&&(t==='CHARGE'||t==='✨ SORT PRÊT !'))return;return oT.apply(this,arguments)};
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect){c.roundRect(x,y,w,h,r)}else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}}
function txt(c,s,x,y,fill,al,sz){c.font='bold '+sz+'px sans-serif';c.textAlign=al;c.textBaseline='alphabetic';c.lineWidth=3;c.lineJoin='round';c.strokeStyle='rgba(6,8,24,.92)';c.strokeText(s,x,y);c.fillStyle=fill;oT.call(c,s,x,y)}
function drawCharge(c){var cm=typeof chMax==='function'?chMax():4,i;cm=Math.max(1,Math.min(6,(cm|0)||4));
var n=Math.min(run.charge||0,cm),full=n>=cm,pulse=.5+.5*Math.sin(T/5),px=6,py=144,pw=122,ph=30;
c.save();
rr(c,px,py,pw,ph,6);c.fillStyle='rgba(8,10,32,.58)';c.fill();
c.lineWidth=1;c.strokeStyle=full?'rgba(255,224,96,'+(.5+.3*pulse).toFixed(2)+')':'rgba(150,185,255,.38)';c.stroke();
rr(c,px+1,py+1,pw-2,ph/2-1,5);var gl=c.createLinearGradient(0,py,0,py+ph/2);gl.addColorStop(0,'rgba(255,255,255,.14)');gl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gl;c.fill();
txt(c,full?'✨ SORT PRÊT !':'CHARGE',px+8,py+12,full?'#ffe678':'#e4f0ff','left',10);
txt(c,n+'/'+cm,px+pw-8,py+12,full?'#ffe678':'#9cc0ff','right',9);
var sx=px+8,sy=py+17,sw=(pw-16-(cm-1)*3)/cm,sh=8;
for(i=0;i<cm;i++){var x=sx+i*(sw+3);rr(c,x,sy,sw,sh,3);
if(i<n){var g=c.createLinearGradient(0,sy,0,sy+sh);if(full){g.addColorStop(0,pulse>.5?'#fff2a0':'#ffe060');g.addColorStop(1,'#ff9a20');c.shadowColor='rgba(255,200,60,.9)';c.shadowBlur=6+4*pulse}else{g.addColorStop(0,'#aef0ff');g.addColorStop(1,'#2a9ae0');c.shadowColor='rgba(80,200,255,.7)';c.shadowBlur=4}
c.fillStyle=g;c.fill();c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.45)';oF.call(c,x+2,sy+1,sw-4,2)}
else{c.fillStyle='rgba(40,60,120,.55)';c.fill();c.strokeStyle='rgba(120,150,220,.35)';c.lineWidth=1;c.stroke()}}
c.restore()}
function drawEnemy(c){if(edead||kind==='dragon')return;var E=ENM[kind];if(!E||!E.name)return;
if(lastK!==kind){lastK=kind;shown=ehp}shown+=(ehp-shown)*.18;if(Math.abs(shown-ehp)<.004)shown=ehp;
var mx=run.en&&run.en.max?run.en.max:1,px=186,py=4,pw=126,ph=30,bx=px+8,by=py+17,bw=pw-16,bh=8,i;
c.save();
rr(c,px,py,pw,ph,6);c.fillStyle='rgba(8,10,32,.58)';c.fill();c.lineWidth=1;c.strokeStyle='rgba(255,150,130,.42)';c.stroke();
rr(c,px+1,py+1,pw-2,ph/2-1,5);var gl=c.createLinearGradient(0,py,0,py+ph/2);gl.addColorStop(0,'rgba(255,255,255,.14)');gl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gl;c.fill();
txt(c,E.name,px+8,py+12,'#ffffff','left',10);
txt(c,Math.max(0,Math.ceil(ehp*mx-.001))+'/'+mx,px+pw-8,py+12,'#ffb0a0','right',9);
rr(c,bx,by,bw,bh,3);c.fillStyle='rgba(60,12,20,.75)';c.fill();
var fw=Math.max(0,bw*shown);if(fw>1){c.save();rr(c,bx,by,bw,bh,3);c.clip();var g=c.createLinearGradient(0,by,0,by+bh);g.addColorStop(0,'#ff8a7a');g.addColorStop(1,'#d02020');c.fillStyle=g;oF.call(c,bx,by,fw,bh);c.fillStyle='rgba(255,255,255,.35)';oF.call(c,bx,by+1,fw,2);c.restore()}
for(i=1;i<mx;i++){c.fillStyle='rgba(8,10,32,.85)';oF.call(c,bx+Math.round(bw*i/mx)-1,by,2,bh)}
rr(c,bx,by,bw,bh,3);c.strokeStyle='rgba(255,190,180,.4)';c.lineWidth=1;c.stroke();
c.restore()}
var osc=window.scene;
if(typeof osc==='function')window.scene=function(){osc.apply(this,arguments);try{if(mode==='quiz'&&run){drawCharge(cx);drawEnemy(cx)}}catch(err){}};
})();
