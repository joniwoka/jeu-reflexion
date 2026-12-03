/* v1.50.5 : second canvas sous la scene ; encadre heros elargi, coeurs repartis sur la meme largeur que la barre de charge, etat Paralyse, progression en bonnes reponses (15) ; en theme civique (curBank 'civic') : progression en QUESTIONS posees sur 40 (serie de 40 questions) */
(function(){
var P=Object.getPrototypeOf(cx),oF=P.fillRect,oT=P.fillText,shown=1,lastK=null,hudEl=null,lastQ=null,H2=72,cv2=null,cx2=null,bg2=null;
cx.fillRect=function(x,y,w,h){if(mode==='quiz'){
if(x>=8&&x<=80&&((y===8&&w===16&&h===8)||(y===9&&w===14&&h===6)))return;
if(x===6&&w===70&&h===12&&this.fillStyle==='#0c0c24')return;
if(kind==='dragon'){var fd=this.fillStyle;if((x===86&&w===148&&h===10)||(x===88&&y===4&&h===6&&(w===144||fd==='#601010'||fd==='#e83030')))return}
else{var fs=this.fillStyle;if(h===5&&(fs==='#601010'||fs==='#e83030'||(w===2&&fs==='#0c0c24')))return;if(h===7&&fs==='#0c0c24'&&ENM[kind]&&w===ENM[kind].w*2+2)return}}
return oF.apply(this,arguments)};
cx.fillText=function(t){if(mode==='quiz'&&typeof t==='string'&&(t==='CHARGE'||t==='✨ SORT PRÊT !'||t==='DRAGON ANCESTRAL'||t.indexOf('LENT ×')>=0||t.indexOf('FAIBLE ×')>=0))return;return oT.apply(this,arguments)};
function mk(){if(cv2)return true;try{cv2=document.createElement('canvas');cv2.id='cv2';cv2.width=320;cv2.height=H2;cv2.style.cssText='width:100%;display:none;image-rendering:pixelated;border-radius:0 0 12px 12px;box-shadow:0 2px 8px rgba(0,0,0,.5);background:#10200f';cv.insertAdjacentElement('afterend',cv2);cx2=cv2.getContext('2d');return true}catch(e){cv2=null;return false}}
function setHud(q){if(!hudEl)return;var k=hudEl.children,i,el,d;
for(i=0;i<k.length;i++){el=k[i];d=(q&&!(el.classList&&el.classList.contains('fleeb')))?'none':'';if(el.style.display!==d)el.style.display=d}
if(lastQ!==q){lastQ=q;hudEl.style.cssText=q?'justify-content:flex-end;background:transparent;border:0;box-shadow:none;padding:6px 0 0':''}}
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect){c.roundRect(x,y,w,h,r)}else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}}
function txt(c,s,x,y,fill,al,sz,maxw){var f=sz;c.font='bold '+f+'px sans-serif';if(maxw)while(f>6&&c.measureText(s).width>maxw){f--;c.font='bold '+f+'px sans-serif'}
c.textAlign=al;c.textBaseline='alphabetic';c.lineWidth=3;c.lineJoin='round';c.strokeStyle='rgba(6,8,24,.92)';c.strokeText(s,x,y);c.fillStyle=fill;oT.call(c,s,x,y)}
function panel(c,x,y,w,h,stroke){rr(c,x,y,w,h,8);c.fillStyle='rgba(8,10,32,.7)';c.fill();c.lineWidth=1;c.strokeStyle=stroke;c.stroke();
rr(c,x+1,y+1,w-2,h/2-1,7);var g=c.createLinearGradient(0,y,0,y+h/2);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fill()}
function heart(c,x,y,s,full,pulse){c.save();c.translate(x,y+s*.5);c.scale(pulse,pulse);c.translate(-x,-(y+s*.5));
c.beginPath();c.moveTo(x,y+s*.3);c.bezierCurveTo(x,y-s*.12,x-s*.58,y-s*.12,x-s*.58,y+s*.26);c.bezierCurveTo(x-s*.58,y+s*.6,x-s*.1,y+s*.78,x,y+s);c.bezierCurveTo(x+s*.1,y+s*.78,x+s*.58,y+s*.6,x+s*.58,y+s*.26);c.bezierCurveTo(x+s*.58,y-s*.12,x,y-s*.12,x,y+s*.3);c.closePath();
if(full){var g=c.createLinearGradient(0,y,0,y+s);g.addColorStop(0,'#ff9a9a');g.addColorStop(1,'#d81a2c');c.fillStyle=g;c.fill();c.lineWidth=1;c.strokeStyle='#4a0610';c.stroke();c.fillStyle='rgba(255,255,255,.55)';oF.call(c,x-s*.36,y+s*.14,2,2)}
else{c.fillStyle='rgba(50,18,40,.7)';c.fill();c.lineWidth=1;c.strokeStyle='rgba(255,120,140,.45)';c.stroke()}c.restore()}
function bar(c,bx,by,bw,bh,frac,top,bot,ticks){rr(c,bx,by,bw,bh,bh/2);c.fillStyle='rgba(30,36,70,.85)';c.fill();
var fw=Math.max(0,bw*Math.min(1,frac));if(fw>1){c.save();rr(c,bx,by,bw,bh,bh/2);c.clip();var g=c.createLinearGradient(0,by,0,by+bh);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;oF.call(c,bx,by,fw,bh);c.fillStyle='rgba(255,255,255,.35)';oF.call(c,bx,by+1,fw,1.5);c.restore()}
for(var i=1;i<ticks;i++){c.fillStyle='rgba(8,10,32,.85)';oF.call(c,bx+Math.round(bw*i/ticks)-1,by,2,bh)}
rr(c,bx,by,bw,bh,bh/2);c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1;c.stroke()}
function hs(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)}
function buildBg(){var b=document.createElement('canvas');b.width=320;b.height=H2;var c=b.getContext('2d');c.imageSmoothingEnabled=false;
try{c.save();c.translate(0,36);c.scale(1,-1);c.drawImage(BG.night,0,144,320,36,0,0,320,36);c.restore();c.drawImage(BG.night,0,144,320,36,0,36,320,36)}catch(e){c.restore();c.fillStyle='#1c3a1a';c.fillRect(0,0,320,H2)}
return b}
function bgInit(){if(bg2)return;var c,i;bg2=buildBg();c=bg2.getContext('2d');
var g=c.createLinearGradient(0,0,0,H2);g.addColorStop(0,'rgba(0,10,0,0)');g.addColorStop(1,'rgba(0,10,0,.45)');c.fillStyle=g;c.fillRect(0,0,320,H2);
for(i=0;i<70;i++){var x=Math.floor(hs(i+3)*320),y=6+Math.floor(hs(i+90)*60),h=3+Math.floor(hs(i+170)*4);c.fillStyle=i%3?'#3f7a36':'#62a84c';c.fillRect(x,y-h,1,h);c.fillRect(x+2,y-h+1,1,h-1);c.fillRect(x-2,y-h+1,1,h-1)}}
var LB='#a8c2f4';
function maxHp(){var m=Math.max(4,run.hp||0,run.maxhp||0,run.maxHp||0,run.hpMax||0,run.mhp||0,run.__mh||0);run.__mh=m;return m}
function drawHud(c){
var PY=6,PH=60,Y=[18,32,46,60],cm=typeof chMax==='function'?chMax():4,i,pulse=.5+.5*Math.sin(T/5),D=kind==='dragon',E=ENM[kind];cm=Math.max(1,Math.min(6,(cm|0)||4));
var n=Math.min(run.charge||0,cm),full=n>=cm,hp=Math.max(run.hp,0),mh=maxHp();
c.save();
var LX=4,LW=164,VX=54,VW=84,RT=162;
panel(c,LX,PY,LW,PH,run.hp===1?'rgba(255,90,90,'+(.45+.4*pulse).toFixed(2)+')':full?'rgba(255,224,96,'+(.4+.3*pulse).toFixed(2)+')':'rgba(150,185,255,.45)');
txt(c,'VIE',12,Y[0]+3,LB,'left',9);var hsz=Math.min(12,VW/mh-2),hx=VW/mh;for(i=0;i<mh;i++)heart(c,VX+(i+.5)*hx,Y[0]-hsz/2,hsz,i<hp,(run.hp===1&&i===0)?1+.14*pulse:1);
txt(c,hp+'/'+mh,RT,Y[0]+3,hp<=1?'#ff8a8a':'#ffd0d0','right',10);
txt(c,full?'PRÊT !':'CHARGE',12,Y[1]+3,full?'#ffe678':LB,'left',9);
var sw=(VW-(cm-1)*3)/cm;
for(i=0;i<cm;i++){var x=VX+i*(sw+3);rr(c,x,Y[1]-4,sw,8,3);
if(i<n){var g=c.createLinearGradient(0,Y[1]-4,0,Y[1]+4);if(full){g.addColorStop(0,pulse>.5?'#fff2a0':'#ffe060');g.addColorStop(1,'#ff9a20');c.shadowColor='rgba(255,200,60,.9)';c.shadowBlur=6+4*pulse}else{g.addColorStop(0,'#aef0ff');g.addColorStop(1,'#2a9ae0');c.shadowColor='rgba(80,200,255,.7)';c.shadowBlur=4}
c.fillStyle=g;c.fill();c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.45)';oF.call(c,x+2,Y[1]-3,sw-4,1.5)}
else{c.fillStyle='rgba(40,60,120,.55)';c.fill();c.strokeStyle='rgba(120,150,220,.35)';c.lineWidth=1;c.stroke()}}
txt(c,n+'/'+cm,RT,Y[1]+3,full?'#ffe678':'#9cc0ff','right',10);
var st=run.web>0?['Paralysé','#e8f0ff']:run.hp<=1?['Épuisé','#ff7a7a']:run.hp===2?['Fatigué','#ffd070']:['En forme','#8cff9c'];
txt(c,'ÉTAT',12,Y[2]+3,LB,'left',9);txt(c,st[0],VX,Y[2]+3,st[1],'left',10);
var ef=run.web>0?['🕸 Toile ×'+run.web,'#e8f0ff']:run.slow>0?['🐌 Lent ×'+run.slow,'#d8a0ff']:run.weak>0?['💔 Faible ×'+run.weak,'#ff90b0']:null;
if(ef)txt(c,ef[0],RT,Y[2]+3,ef[1],'right',9,56);
txt(c,'★ '+S.gold+' or',12,Y[3]+3,'#ffd24a','left',10,70);
var ic=(shTier()?'🛡'+shTier()+' ':'')+(swTier()?'⚔'+swTier()+' ':'')+(hasI('am1')?(run.fled?'📿✗ ':'📿 '):'')+(hasI('gl1')?'🧤':'');
if(ic){c.font='10px sans-serif';c.textAlign='right';c.textBaseline='alphabetic';c.fillStyle='#e4f0ff';oT.call(c,ic.trim(),RT,Y[3]+3)}
var MX=172,MW=144,ML=MX+8,MR=MX+MW-8;
panel(c,MX,PY,MW,PH,'rgba(255,150,130,.45)');
if(E&&E.name){if(lastK!==kind){lastK=kind;shown=ehp}shown+=(ehp-shown)*.18;if(Math.abs(shown-ehp)<.004)shown=ehp;
var mx=D?(run.bossNeed||5):(run.en&&run.en.max?run.en.max:1),left=D?Math.max(0,(run.bossNeed||5)-(run.bossHits||0)):Math.max(0,run.en?run.en.hp:0);
var nm=E.name.replace(/^(un|une|le|la|les)\s+/i,'').replace(/^l['’]/i,'');nm=nm.charAt(0).toUpperCase()+nm.slice(1);
txt(c,nm,ML,Y[0]+3,'#ffffff','left',11,MW-56);
txt(c,D?Math.round(ehp*100)+'%':Math.max(0,Math.ceil(ehp*mx-.001))+'/'+mx,MR,Y[0]+3,'#ffb0a0','right',10);
bar(c,ML,Y[1]-4,MW-16,8,shown,'#ff8a7a','#d02020',D?1:mx);
var SL=(typeof curBank!=='undefined'&&curBank==='civic'),pf=run.boss?(run.bossHits||0)/(run.bossNeed||5):SL?Math.min(run.asked||0,40)/40:Math.min(run.ok||0,15)/15;
txt(c,run.boss?'BOSS':SL?'QUESTIONS':'RÉPONSES',ML,Y[2]+3,run.boss?'#ff9a8a':LB,'left',9,48);
bar(c,ML+50,Y[2]-3,46,6,pf,run.boss?'#ffb090':'#9ad0ff',run.boss?'#e05030':'#4a8ae0',1);
txt(c,run.boss?(run.bossHits||0)+'/'+(run.bossNeed||5):SL?Math.min(run.asked||0,40)+'/40':Math.min(run.ok||0,15)+'/15',MR,Y[2]+3,'#e4f0ff','right',10);
var hint=E.name==='Un mage noir'||kind==='darkmage'?'Vulnérable à la magie élémentaire':D?'Le sort lui retire la moitié de sa vie':left>0?left+' réponse'+(left>1?'s':'')+' pour l’abattre':'';
if(hint)txt(c,hint,ML,Y[3]+3,'#d4def8','left',9,MW-16)}
c.restore()}
var osc=window.scene;
if(typeof osc==='function')window.scene=function(){osc.apply(this,arguments);try{var q=(mode==='quiz'&&run&&!run.over);hudEl=hudEl||document.getElementById('hud');setHud(q);
if(mk()){cv2.style.display=q?'block':'none';cv.style.borderBottomLeftRadius=cv.style.borderBottomRightRadius=q?'0':'';
if(q){bgInit();cx2.clearRect(0,0,320,H2);cx2.drawImage(bg2,0,0);drawHud(cx2)}}}catch(err){}};
})();
