/* v1.41.0 : Gants de valeur en cuir (1000 or), contre (0,6 s) : barre de contre bien visible, l'ennemi attaque, le heros pare, riposte sur place avec un impact puissant, distorsion de l'ennemi ; v1.49.24 : le heros reste vraiment sur place pendant la riposte (la mage ne recule plus) et l'ennemi ne se deforme qu'a l'impact du coup */
(function(){
var GL={id:'gl1',t:'Gants de valeur',cost:1000,d:"Active le contre : quand tu te trompes, l'ennemi met 0,6 seconde à attaquer. Touche ton héros avant le coup pour contrer : aucun cœur perdu, le monstre encaisse un coup et ton épée se charge d'un cran."};
if(typeof ITEMS!=='undefined'&&!ITEMS.some(function(i){return i.id===GL.id}))ITEMS.push(GL);
if(typeof ICF!=='undefined')ICF.gl1=function(s0){var ox=2,B='#b8702e',L='#e0a460',D='#7a4418',
G={1:[6,7],2:[6,9],3:[4,9],4:[4,11],5:[4,11],6:[4,11],7:[3,11],8:[2,11],9:[1,12],10:[1,12],11:[2,12]},y,x,r,c;
for(y=1;y<=11;y++){r=G[y];for(x=r[0];x<=r[1];x++){c=y<=6?((x-4)%2===0?L:B):(x<=3?L:B);if(y===11)c=D;s0(x+ox,y,c)}}
for(y=12;y<=14;y++)for(x=3;x<=12;x++)s0(x+ox,y,y===12?'#d8b070':'#8a5a2a');
[[5,13],[8,13],[11,13]].forEach(function(p){s0(p[0]+ox,p[1],'#f0d8a0')});s0(4+ox,8,L);s0(5+ox,8,L)};
function ICON(sz){try{return '<img alt="" src="'+mkIc(GL.id)+'" width="'+sz+'" height="'+sz+'" style="image-rendering:pixelated;vertical-align:-4px">'}catch(e){return '🧤'}}
function owned(){return typeof ownd==='function'?ownd(GL.id):hasI(GL.id)}
var CT=null,POP=null,SPK=null,DIST=null,CS=false,TMP=document.createElement('canvas'),CTMS=600,rd=Math.round;
function glovesOK(){return typeof hasI==='function'&&hasI(GL.id)}
function target(){var E=ENM[kind],D=kind==='dragon',ex=D?132:312-E.w*2;return{tx:ex+E.w,ty:134-E.h,tw:E.w,th:E.h}}
function alive(){return run&&!run.over&&mode==='quiz'}
/* impact de secours si sounds.js est absent */
function thud(){if(typeof S==='undefined'||!S.music)return;try{ensure();var t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),n=AC.createBufferSource(),b=AC.createBuffer(1,Math.floor(AC.sampleRate*.14),AC.sampleRate),d=b.getChannelData(0),f=AC.createBiquadFilter(),g2=AC.createGain(),i;
o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(38,t+.22);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.95,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.32);
for(i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);
n.buffer=b;f.type='lowpass';f.frequency.value=420;g2.gain.setValueAtTime(.55,t);g2.gain.exponentialRampToValueAtTime(.0001,t+.14);n.connect(f);f.connect(g2);g2.connect(AC.destination);n.start(t)}catch(e){}}
var origAnswer=window.answer;
function counterStart(args){
args[1].forEach(function(b){b.disabled=true});
if(args[4])args[4].disabled=true;if(args[5])args[5].disabled=true;
CT={t0:performance.now(),args:args};
CT.timer=setTimeout(function(){var a=CT&&CT.args;CT=null;if(a&&alive())origAnswer.apply(null,a)},CTMS)}
function counterHit(){
var a=CT.args;clearTimeout(CT.timer);CT=null;
var o=a[0],bs=a[1],info=a[2],q=a[3],fb=a[4],sp=a[5],wasBoss=run.boss,extra='',killed=false,R0=run,D=kind==='dragon';
function same(){return run===R0&&mode==='quiz'}
bs.forEach(function(b){b.disabled=true;if(b.dataset.c)b.classList.add('ok');if(b.dataset.t===o.t)b.classList.add('ko')});
if(fb)fb.remove();if(sp)sp.remove();
var cmax=typeof chMax==='function'?chMax():4,prev=run.charge||0;
run.charge=Math.min(cmax,prev+1);
if(run.charge===cmax&&prev<cmax){extra+="<br><b style='color:#ffe060'>✨ Charge maximale ! Sort élémentaire prêt.</b>";setTimeout(function(){sfxx('charge')},1100)}
if(wasBoss){run.bossHP-=run.bossDmg;run.bossHits++;killed=run.bossHP<=0;if(killed)extra+=bossKill()}
else{run.en.hp--;killed=run.en.hp<=0;if(!killed)extra+="<br><span class='dim'>Encore "+run.en.hp+" réponse"+(run.en.hp>1?'s':'')+" pour l'abattre.</span>"}
function setE(){ehp=wasBoss?Math.max(0,run.bossHP)/(run.bossMax||10):Math.max(0,run.en.hp)/run.en.max}
/* 1) l'ennemi se jette sur le heros */
eatk=22;if(D){shk=8;eflash=6}
/* 2) le heros pare le coup au moment du contact (etincelles) : l'ennemi ne se deforme pas encore */
setTimeout(function(){if(!same())return;blkT=26;SPK={t0:performance.now()};POP={t0:performance.now()};sfx('block');shk=8},200);
/* 3) il riposte SUR PLACE */
setTimeout(function(){if(!same())return;CS=true;atk=22;setTimeout(function(){CS=false},900)},440);
/* 4) impact puissant : l'ennemi encaisse et se deforme (distorsion) seulement maintenant */
setTimeout(function(){if(!same())return;if(window.sfxImpact)window.sfxImpact();else thud();setE();DIST={t0:performance.now(),dur:760};if(killed)killFx(wasBoss);else{eflash=wasBoss?16:12;shk=wasBoss?14:10}},760);
info.innerHTML+="<hr><span style='color:#80ffd0'>"+ICON(20)+" Contre réussi : tu pares le coup et ripostes !</span><br>Bonne réponse : <span class='gold'>"+esc(q.a[0])+"</span>"+extra+"<br><span class='dim'>"+esc(q.e)+"</span>";
save();hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog());
setTimeout(function(){if(run!==R0||!info.isConnected)return;scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))},1050)}
if(typeof origAnswer==='function')window.answer=function(o,bs,info,q,fb,sp){
if(o&&!o.c&&!CT&&glovesOK()&&typeof run!=='undefined'&&alive()&&Array.isArray(bs)&&info&&(run.boss||run.en)&&typeof ENM!=='undefined'&&ENM[kind]){counterStart([o,bs,info,q,fb,sp]);return}
return origAnswer.apply(this,arguments)};
cv.addEventListener('pointerdown',function(ev){
if(!CT)return;
var r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*W,y=(ev.clientY-r.top)/r.height*H;
if(x<150&&y>12&&alive()){try{counterHit()}catch(err){CT=null;if(window.showErr)showErr('contre: '+err.message)}}});
/* ---------- distorsion de l'ennemi (onde de choc) ---------- */
function drawDist(of,E,c,x,y,s){
var e=(performance.now()-DIST.t0)/DIST.dur;
if(e<0)return of(c,x,y,s);
if(e>=1){DIST=null;return of(c,x,y,s)}
var ow=22,oh=22,w=Math.ceil(E.w*s)+ow*2,h=Math.ceil(E.h*s)+oh*2,r,t,bx=rd(x),by=rd(y);
if(TMP.width<w||TMP.height<h){TMP.width=Math.max(TMP.width,w);TMP.height=Math.max(TMP.height,h)}
t=TMP.getContext('2d');t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,TMP.width,TMP.height);t.imageSmoothingEnabled=false;
t.save();t.translate(ow-bx,oh-by);of(t,x,y,s);t.restore();
var amp=9*Math.pow(1-e,1.3),ph=e*34,ga=c.globalAlpha;
c.save();c.imageSmoothingEnabled=false;
c.globalAlpha=ga*.3*(1-e);c.drawImage(TMP,0,0,w,h,rd(bx-ow-amp),by-oh,w,h);c.drawImage(TMP,0,0,w,h,rd(bx-ow+amp),by-oh,w,h);
c.globalAlpha=ga;
for(r=0;r<h;r++){var dx=rd(Math.sin(r*.5-ph)*amp*(.65+.35*Math.sin(r*.17+ph*.5)));c.drawImage(TMP,0,r,w,1,bx-ow+dx,by-oh+r,w,1)}
c.restore()}
function wrapEnm(){try{Object.keys(ENM).forEach(function(k){var E=ENM[k];if(E.__dz||typeof E.f!=='function')return;var of=E.f;
E.f=function(c,x,y,s){if(!DIST||c!==cx)return of.apply(this,arguments);try{return drawDist(of,E,c,x,y,s)}catch(err){DIST=null;return of.apply(this,arguments)}};E.__dz=1})}catch(err){}}
wrapEnm();window.addEventListener('load',wrapEnm);
/* ---------- barre de contre bien visible, au-dessus du heros ---------- */
function drawCounter(c){
var e=(performance.now()-CT.t0)/CTMS;if(e>1)return;
var o=target(),pulse=.5+.5*Math.sin(e*28),left=1-e,bx=38,by=36,bw=86,bh=7,col=e<.5?'#7fe8ff':e<.75?'#ffe060':'#ff6a5a',i;
c.save();
c.globalAlpha=.08+.1*pulse;disc(c,o.tx,o.ty,rd(o.tw*1.05),'#ff2010');c.globalAlpha=1;
c.font='bold 15px sans-serif';c.textAlign='center';c.fillStyle='#000';c.fillText('!',o.tx+1,o.ty-o.th-3);c.fillStyle='#ff5a4a';c.fillText('!',o.tx,o.ty-o.th-4);
c.strokeStyle=col;c.lineWidth=1.5;c.globalAlpha=.3+.35*pulse;c.beginPath();c.ellipse(82,90,38,52,0,0,6.283);c.stroke();
c.globalAlpha=.95;R(c,bx-2,by-2,bw+4,bh+4,'#0c0c24');R(c,bx-1,by-1,bw+2,bh+2,'#e8ecff');R(c,bx,by,bw,bh,'#252c4c');
R(c,bx,by,rd(bw*left),bh,col);R(c,bx,by,rd(bw*left),2,'rgba(255,255,255,.6)');
for(i=1;i<4;i++)R(c,bx+rd(bw*i/4),by,1,bh,'rgba(12,12,36,.55)');
if(e>.7){c.globalAlpha=.25+.3*pulse;R(c,bx-2,by-2,bw+4,bh+4,'#ff3a2a')}
c.globalAlpha=1;c.font='bold 8px sans-serif';c.textAlign='center';c.fillStyle='#000';c.fillText('CONTRE : TOUCHE LE HÉROS !',bx+bw/2+1,by-4);c.fillStyle=col;c.fillText('CONTRE : TOUCHE LE HÉROS !',bx+bw/2,by-5);
c.restore()}
function drawPop(c){
var e=(performance.now()-POP.t0)/700;if(e>=1){POP=null;return}
c.save();c.globalAlpha=1-e;c.font='bold 11px sans-serif';c.textAlign='center';c.fillStyle='#000';c.fillText('Contre réussi !',81,53-e*10);c.fillStyle='#80ffd0';c.fillText('Contre réussi !',80,52-e*10);c.restore()}
function drawSpark(c){
var e=(performance.now()-SPK.t0)/320;if(e>=1){SPK=null;return}
c.save();var cx0=112,cy0=84,k,a,L=6+e*22;
c.globalAlpha=1-e;disc(c,cx0,cy0,rd(9*(1-e))+2,'#ffffff');
for(k=0;k<8;k++){a=k*.7854+.3;var l1=L*(k%2?.6:1);for(var s=3;s<l1;s+=2)R(c,rd(cx0+Math.cos(a)*s),rd(cy0+Math.sin(a)*s*.8),2,2,k%2?'#80ffd0':'#ffe060')}
c.globalAlpha=(1-e)*.5;c.strokeStyle='#ffffff';c.lineWidth=2;c.beginPath();c.ellipse(cx0,cy0,6+e*26,3+e*14,0,0,6.283);c.stroke();
c.restore()}
function safeOverlay(c){c.save();try{if(CT)drawCounter(c);if(SPK)drawSpark(c);if(POP)drawPop(c)}catch(err){CT=null;POP=null;SPK=null;c.globalAlpha=1;if(window.showErr)showErr('contre (dessin): '+err.message)}c.restore()}
var oh=window.heroState0,osc=window.scene,oar=window.arsenal;
if(typeof oh==='function')window.heroState0=function(){if(CT)return{pose:'ready',t:T,special:1};return oh.apply(this,arguments)};
if(typeof osc==='function')window.scene=function(){osc.apply(this,arguments);if(CT||POP||SPK)safeOverlay(cx)};
if(typeof oar==='function')window.arsenal=function(){oar.apply(this,arguments);
try{if(scr.textContent.indexOf(GL.t)<0){var has=owned(),el;
if(typeof itemRow==='function')el=has?itemRow(GL,'acc'):itemRow(GL,'buy',function(){buyItem(GL)});
else el=has?box('<b>'+GL.t+"</b> <span class='gold'>✔ possédé</span><div class='dim'>"+GL.d+'</div>'):btn('🔒 <b>'+GL.t+"</b> <span class='gold'>"+GL.cost+" or</span><div class='dim'>"+GL.d+'</div>',function(){buyItem(GL)},'menu');
scr.insertBefore(el,scr.lastChild)}}catch(err){}};
var ohud=window.hud,otit=window.title;
if(typeof ohud==='function')window.hud=function(){ohud.apply(this,arguments);try{if(glovesOK()){var g=document.querySelector('#hud .gold');if(g&&!g.querySelector('img'))g.insertAdjacentHTML('beforeend',' '+ICON(20))}}catch(err){}};
if(typeof otit==='function')window.title=function(){otit.apply(this,arguments);try{if(glovesOK()){var ch=scr.querySelector('.chips');if(ch&&!ch.querySelector('img')){var cs=ch.querySelectorAll('.chip'),done=false,i;for(i=0;i<cs.length;i++){if(/⚔|🛡|📿/.test(cs[i].textContent)){cs[i].insertAdjacentHTML('beforeend',' '+ICON(20));done=true;break}}if(!done){var s=document.createElement('span');s.className='chip';s.innerHTML=ICON(20);ch.appendChild(s)}}}}catch(err){}};
/* ---------- sort special et fuite : ne comptent pas dans la progression ---------- */
var ocs2=window.castSpell,ofl=window.flee,onx=window.next;
function noCount(f){return function(){var wb=!!(typeof run!=='undefined'&&run&&run.boss);var r=f.apply(this,arguments);if(run&&!wb)run.skipReg=true;return r}}
if(typeof ocs2==='function')window.castSpell=noCount(ocs2);
if(typeof ofl==='function')window.flee=noCount(ofl);
if(typeof onx==='function')window.next=function(){if(run&&run.skipReg){run.skipReg=false;if(run.reg>0)run.reg--}return onx.apply(this,arguments)};
/* ---------- heros a genoux en mauvais etat ---------- */
var KI={};
['paladin','mage'].forEach(function(k){var im=new Image();im.onload=function(){KI[k]=im};im.src='hero_'+k+'.png?v='+(self.APP_VERSION||'0')});
function kneelHero(c,x,y,sc,st){
var key=(typeof S!=='undefined'&&S&&S.hero==='mage')?'mage':'paladin',im=KI[key];if(!im)return false;
var weak=st.pose==='weak',kn=weak?8:4,rot=weak?8:4,t=st.t||0,br=Math.sin(t/(weak?24:16))>0?0:1,CW=56,CH=46,fr=5;
c.save();c.translate(st.flip?x+40*sc:x,y);c.scale(st.flip?-sc:sc,sc);
R(c,9,CH-1,26,2,'rgba(0,0,0,.35)');
c.save();c.beginPath();c.rect(-60,-120,220,120+CH);c.clip();
c.imageSmoothingEnabled=false;c.translate(23,CH+kn+br);c.rotate(rot*Math.PI/180);
c.drawImage(im,fr*CW,0,CW,CH,-22,-CH,CW,CH);c.restore();
if(weak){c.save();c.imageSmoothingEnabled=false;c.drawImage(im,fr*CW+12,40,22,6,21,40,22,6);c.restore()}
if(st.amu){R(c,25,20+kn+br,1,2,'#f8d838');R(c,24,22+kn+br,3,3,st.amu===2?'#707890':'#40e0ff')}
R(c,31+(weak?3:1),9+kn+br+((t>>1)%10),1,2,'#9ad8ff');
c.restore();return true}
function wrapHero(){var cur=window.drawHero;if(typeof cur!=='function'||cur.__kn)return;
var f=function(c,x,y,sc,st){
if(CS&&typeof atk==='number'&&atk>0&&typeof lunge==='function'&&y===42&&typeof x==='number'&&!(st&&typeof st==='object'&&st.pose==='attack'&&!st.special&&typeof S!=='undefined'&&S&&S.hero==='mage'))x-=lunge(atk);
if(st&&typeof st==='object'&&(st.pose==='weak'||st.pose==='tired')){try{if(kneelHero(c,x,y,sc,st))return}catch(err){}}return cur.call(this,c,x,y,sc,st)};
f.__kn=1;window.drawHero=f}
wrapHero();window.addEventListener('load',wrapHero);
})();
