/* v1.37.2 : Gants de valeur en cuir (1000 or) et systeme de contre */
(function(){
var GL={id:'gl1',t:'Gants de valeur',cost:1000,d:"Active le contre : quand tu te trompes, l'ennemi met 1 seconde à attaquer. Touche ton héros avant le coup pour contrer : « Contre réussi ! », aucun cœur perdu et le monstre encaisse un coup."};
if(typeof ITEMS!=='undefined'&&!ITEMS.some(function(i){return i.id===GL.id}))ITEMS.push(GL);
var ICON=(function(){try{var c=document.createElement('canvas');c.width=c.height=20;var g=c.getContext('2d');
function r(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
var O='#2b1608',B='#a8622a',L='#d99a52',D='#6a3a16',C='#d8b070',tops=[6,3,4,7],i,xo;
r(1,10,5,5,O);r(4,10,13,7,O);r(4,16,13,4,O);
for(i=0;i<4;i++){xo=4+3*i;r(xo,tops[i],4,11-tops[i],O)}
r(2,11,3,3,B);r(5,11,11,5,B);
for(i=0;i<4;i++){xo=4+3*i;r(xo+1,tops[i]+1,2,10-tops[i],B);r(xo+1,tops[i]+1,1,3,L)}
r(6,12,2,3,L);r(10,14,4,1,D);r(5,17,11,2,C);r(5,17,11,1,D);
return '<img alt="gants" src="'+c.toDataURL()+'" width="18" height="18" style="image-rendering:pixelated;vertical-align:-3px">'}catch(e){return '🧤'}})();
var CT=null,CTMS=1000,rd=Math.round;
function glovesOK(){return typeof hasI==='function'&&hasI(GL.id)}
function target(){var E=ENM[kind],D=kind==='dragon',ex=D?132:312-E.w*2;return{tx:ex+E.w,ty:134-E.h,tw:E.w,th:E.h}}
function alive(){return run&&!run.over&&mode==='quiz'}
var origAnswer=window.answer;
function counterStart(args){
args[1].forEach(function(b){b.disabled=true});
if(args[4])args[4].disabled=true;if(args[5])args[5].disabled=true;
CT={t0:performance.now(),args:args};
CT.timer=setTimeout(function(){var a=CT&&CT.args;CT=null;if(a&&alive())origAnswer.apply(null,a)},CTMS)}
function counterHit(){
var a=CT.args;clearTimeout(CT.timer);CT=null;
var o=a[0],bs=a[1],info=a[2],q=a[3],fb=a[4],sp=a[5],wasBoss=run.boss,extra='';
bs.forEach(function(b){b.disabled=true;if(b.dataset.c)b.classList.add('ok');if(b.dataset.t===o.t)b.classList.add('ko')});
if(fb)fb.remove();if(sp)sp.remove();
var lost=run.charge>0;run.streak=0;run.charge=0;atk=22;sfx('ok');
if(wasBoss){run.bossHP-=run.bossDmg;run.bossHits++;ehp=Math.max(0,run.bossHP)/10;
if(run.bossHP<=0){extra=bossKill();setTimeout(function(){killFx(true)},300)}else setTimeout(function(){eflash=16;shk=10},300)}
else{run.en.hp--;ehp=Math.max(0,run.en.hp)/run.en.max;
if(run.en.hp<=0)setTimeout(function(){killFx(false)},300);
else{extra="<br><span class='dim'>Encore "+run.en.hp+" réponse"+(run.en.hp>1?'s':'')+" pour l'abattre.</span>";setTimeout(function(){eflash=12;shk=6},300)}}
fl.push({t:'CONTRE RÉUSSI !',x:40,y:56,c:'#80ffd0',life:50});
info.innerHTML+="<hr><span style='color:#80ffd0'>"+ICON+" Contre réussi ! Tu pares l'attaque et ripostes : l'ennemi encaisse un coup.</span><br>Bonne réponse : <span class='gold'>"+esc(q.a[0])+"</span>"+(lost?"<br><span class='dim'>La charge de l'épée retombe à zéro.</span>":'')+extra+"<br><span class='dim'>"+esc(q.e)+"</span>";
save();hud(wasBoss&&!run.boss?hearts()+' · BOSS vaincu':prog());
scr.appendChild(btn('Suivant ▶',function(){run.i++;if(!wasBoss)run.reg++;next()},'menu'))}
if(typeof origAnswer==='function')window.answer=function(o,bs,info,q,fb,sp){
if(o&&!o.c&&!CT&&glovesOK()&&typeof run!=='undefined'&&alive()&&Array.isArray(bs)&&info&&(run.boss||run.en)&&typeof ENM!=='undefined'&&ENM[kind]){counterStart([o,bs,info,q,fb,sp]);return}
return origAnswer.apply(this,arguments)};
cv.addEventListener('pointerdown',function(ev){
if(!CT)return;
var r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*W,y=(ev.clientY-r.top)/r.height*H;
if(x<150&&y>12&&alive()){try{counterHit()}catch(err){CT=null;if(window.showErr)showErr('contre: '+err.message)}}});
function drawCounter(c){
var e=(performance.now()-CT.t0)/CTMS;if(e>1)return;
var o=target(),pulse=.5+.5*Math.sin(e*32);
c.save();
c.globalAlpha=.16+.16*pulse;disc(c,o.tx,o.ty,rd(o.tw*1.1),'#ff2010');c.globalAlpha=1;
c.font='bold 26px sans-serif';c.fillStyle='#000';c.fillText('!',o.tx-5,o.ty-o.th-4);c.fillStyle='#ff4040';c.fillText('!',o.tx-6,o.ty-o.th-5);
c.strokeStyle='#ffe060';c.lineWidth=2;c.globalAlpha=.45+.5*pulse;c.beginPath();c.ellipse(82,88,38+pulse*5,52,0,0,6.283);c.stroke();c.globalAlpha=1;
c.font='bold 12px sans-serif';c.textAlign='center';c.fillStyle='#000';c.fillText('CONTRE ! Touche ton héros',161,161);c.fillStyle='#ffe060';c.fillText('CONTRE ! Touche ton héros',160,160);
R(c,86,166,148,7,'#0c0c24');R(c,88,168,rd(144*(1-e)),3,e>.7?'#ff4040':'#ffe060');
c.restore()}
function safeCounter(c){c.save();try{drawCounter(c)}catch(err){CT=null;c.globalAlpha=1;if(window.showErr)showErr('contre (dessin): '+err.message)}c.restore()}
var oh=window.heroState0,osc=window.scene,oar=window.arsenal;
if(typeof oh==='function')window.heroState0=function(){if(CT)return{pose:'ready',t:T,special:1};return oh.apply(this,arguments)};
if(typeof osc==='function')window.scene=function(){osc.apply(this,arguments);if(CT)safeCounter(cx)};
if(typeof oar==='function')window.arsenal=function(){oar.apply(this,arguments);
try{if(scr.textContent.indexOf(GL.t)<0){var el=hasI(GL.id)?box('<b>'+GL.t+"</b> <span class='gold'>✔ équipé</span><div class='dim'>"+GL.d+'</div>'):btn('🔒 <b>'+GL.t+"</b> <span class='gold'>"+GL.cost+" or</span><div class='dim'>"+GL.d+'</div>',function(){buyItem(GL)},'menu');scr.insertBefore(el,scr.lastChild)}
var bb=scr.querySelectorAll('b'),k;for(k=0;k<bb.length;k++){if(bb[k].textContent.indexOf(GL.t)===0&&!bb[k].querySelector('img'))bb[k].insertAdjacentHTML('afterbegin',ICON+' ')}}catch(err){}};
var ohud=window.hud,otit=window.title;
if(typeof ohud==='function')window.hud=function(){ohud.apply(this,arguments);try{if(glovesOK()){var g=document.querySelector('#hud .gold');if(g&&!g.querySelector('img'))g.insertAdjacentHTML('beforeend',' '+ICON)}}catch(err){}};
if(typeof otit==='function')window.title=function(){otit.apply(this,arguments);try{if(glovesOK()){var ch=scr.querySelector('.chips');if(ch&&!ch.querySelector('img')){var cs=ch.querySelectorAll('.chip'),done=false,i;for(i=0;i<cs.length;i++){if(/⚔|🛡|📿/.test(cs[i].textContent)){cs[i].insertAdjacentHTML('beforeend',' '+ICON);done=true;break}}if(!done){var s=document.createElement('span');s.className='chip';s.innerHTML=ICON;ch.appendChild(s)}}}}catch(err){}};
})();
