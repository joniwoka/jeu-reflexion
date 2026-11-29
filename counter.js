/* v1.37.3 : Gants de valeur en cuir (1000 or) et systeme de contre */
(function(){
var GL={id:'gl1',t:'Gants de valeur',cost:1000,d:"Active le contre : quand tu te trompes, l'ennemi met 1 seconde à attaquer. Touche ton héros avant le coup pour contrer : « Contre réussi ! », aucun cœur perdu et le monstre encaisse un coup."};
if(typeof ITEMS!=='undefined'&&!ITEMS.some(function(i){return i.id===GL.id}))ITEMS.push(GL);
if(typeof ICF!=='undefined')ICF.gl1=function(s0){var ox=1,B='#b8702e',L='#e0a460',D='#7a4418',x,y,s=function(a,b,c){s0(a+ox,b,c)};
[[3,5],[6,3],[9,4],[12,6]].forEach(function(f){for(y=f[1];y<=9;y++){s(f[0],y,L);s(f[0]+1,y,B)}});
for(y=10;y<=12;y++)for(x=3;x<=13;x++)s(x,y,y===12?D:(x<5?L:B));
[[2,8],[3,8],[1,9],[2,9],[3,9],[1,10],[2,10],[3,10],[2,11],[3,11]].forEach(function(p){s(p[0],p[1],p[0]===1||p[1]===8?L:B)});
for(y=13;y<=15;y++)for(x=3;x<=13;x++)s(x,y,y===13?'#d8b070':'#8a5a2a');
s(5,14,'#f0d8a0');s(8,14,'#f0d8a0');s(11,14,'#f0d8a0');s(7,10,L);s(10,10,L)};
function ICON(sz){try{return '<img alt="" src="'+mkIc(GL.id)+'" width="'+sz+'" height="'+sz+'" style="image-rendering:pixelated;vertical-align:-4px">'}catch(e){return '🧤'}}
function owned(){return typeof ownd==='function'?ownd(GL.id):hasI(GL.id)}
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
info.innerHTML+="<hr><span style='color:#80ffd0'>"+ICON(24)+" Contre réussi ! Tu pares l'attaque et ripostes : l'ennemi encaisse un coup.</span><br>Bonne réponse : <span class='gold'>"+esc(q.a[0])+"</span>"+(lost?"<br><span class='dim'>La charge de l'épée retombe à zéro.</span>":'')+extra+"<br><span class='dim'>"+esc(q.e)+"</span>";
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
try{if(scr.textContent.indexOf(GL.t)<0){var has=owned(),el;
if(typeof itemRow==='function')el=has?itemRow(GL,'acc'):itemRow(GL,'buy',function(){buyItem(GL)});
else el=has?box('<b>'+GL.t+"</b> <span class='gold'>✔ possédé</span><div class='dim'>"+GL.d+'</div>'):btn('🔒 <b>'+GL.t+"</b> <span class='gold'>"+GL.cost+" or</span><div class='dim'>"+GL.d+'</div>',function(){buyItem(GL)},'menu');
scr.insertBefore(el,scr.lastChild)}}catch(err){}};
var ohud=window.hud,otit=window.title;
if(typeof ohud==='function')window.hud=function(){ohud.apply(this,arguments);try{if(glovesOK()){var g=document.querySelector('#hud .gold');if(g&&!g.querySelector('img'))g.insertAdjacentHTML('beforeend',' '+ICON(20))}}catch(err){}};
if(typeof otit==='function')window.title=function(){otit.apply(this,arguments);try{if(glovesOK()){var ch=scr.querySelector('.chips');if(ch&&!ch.querySelector('img')){var cs=ch.querySelectorAll('.chip'),done=false,i;for(i=0;i<cs.length;i++){if(/⚔|🛡|📿/.test(cs[i].textContent)){cs[i].insertAdjacentHTML('beforeend',' '+ICON(20));done=true;break}}if(!done){var s=document.createElement('span');s.className='chip';s.innerHTML=ICON(20);ch.appendChild(s)}}}}catch(err){}};
})();
