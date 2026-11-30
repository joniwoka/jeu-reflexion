/* v1.43.0 : barre de charge elegante en bas a gauche, nom de l'ennemi a cote de sa barre de vie */
(function(){
var P=Object.getPrototypeOf(cx),oF=P.fillRect,oT=P.fillText;
cx.fillRect=function(x,y,w,h){if(mode==='quiz'&&x>=8&&x<=80&&((y===8&&w===16&&h===8)||(y===9&&w===14&&h===6)))return;return oF.apply(this,arguments)};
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
function drawName(c){if(edead||kind==='dragon')return;var E=ENM[kind];if(!E||!E.name)return;
var ex=312-E.w*2+walk*2+(eatk>0?-lunge(eatk):0),ey=134-E.h*2,cy=ey-12+2.5,w;
c.save();c.font='bold 9px sans-serif';w=Math.ceil(c.measureText(E.name).width)+12;var x=Math.max(2,ex-5-w);
rr(c,x,cy-7,w,14,5);c.fillStyle='rgba(8,10,32,.55)';c.fill();c.lineWidth=1;c.strokeStyle='rgba(255,150,130,.45)';c.stroke();
txt(c,E.name,x+w/2,cy+3.2,'#ffffff','center',9);c.restore()}
var osc=window.scene;
if(typeof osc==='function')window.scene=function(){osc.apply(this,arguments);try{if(mode==='quiz'&&run){drawCharge(cx);drawName(cx)}}catch(err){}};
})();
