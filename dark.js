/* v1.39.0 : Mage noir (lenteur, affaiblissement, vulnerable a la magie elementaire) */
(function(){
var DK={flash:0,cast:0};
var DR=['#8a68b8','#5a3c8c','#3a2468','#241448','#12082a'],VOID=['#2a1838','#1c1030','#12081f','#0a0412','#050209'],ORB=['#ffffff','#ffd0ff','#e060ff','#9020c0','#500a78'],HAND=['#e8e0f8','#d0c0e8','#b0a0d0','#8878a8','#605080'],EYE=['#ffe0ff','#ff70c8','#ff2090','#c01060','#c01060'];
function f5(c){return[c,c,c,c,c]}
function pxDark(v){return pxSprite('dkmage'+v,48,58,function(g){var R=PXR,a=v==='a';
pxLine(g,38,58,38,9,2,R.wood);
pxPoly(g,[[33,11],[31,3],[36,8]],R.bone,[.5,.8]);pxPoly(g,[[43,11],[45,3],[40,8]],R.bone,[.5,.8]);
pxBall(g,38,6,4.4,4.4,ORB);pxS(g,37,4,'#ffffff');
pxPoly(g,[[14,22],[31,22],[41,56],[2,56]],DR,[-.5,.7]);
for(var k=0;k<7;k++)pxTri(g,5+k*5.5,53,5,2.8,DR);
pxPoly(g,[[20,27],[26,27],[29,56],[15,56]],['#3a2468','#241448','#12082a','#0a0418','#050210'],[0,1]);
pxBox(g,13,35,20,2,['#c080ff','#9050d0','#6a38a0','#4a2478','#2a1450'],0);pxBox(g,21,34,4,4,R.gold,0);pxS(g,22,35,'#6a4808');
pxBall(g,23,45,3.4,3.6,R.bone);pxS(g,21,44,'#101030');pxS(g,24,44,'#101030');pxBox(g,22,47,3,1,R.bone.slice().reverse(),0);
pxBall(g,17,25,6.5,4.8,DR);pxBall(g,30,25,6.5,4.8,DR);
pxLine(g,30,27,37,32,4,DR);pxBall(g,37,32,2.7,2.7,HAND);
if(a){pxLine(g,15,28,41,19,4,DR);pxBall(g,43,18,2.7,2.7,HAND);pxBall(g,45,12,2.4,2.4,ORB);pxS(g,45,11,'#ffffff')}
else{pxLine(g,16,28,24,35,4,DR);pxBall(g,25,36,2.5,2.5,HAND)}
pxPoly(g,[[14,13],[3,5],[9,19]],DR,[-.5,.8]);
pxBall(g,22,14,10.5,11,DR);
pxBall(g,26,16,6.4,7.4,VOID);
pxBox(g,23,14,3,2,EYE,0);pxBox(g,28,14,3,2,EYE,0);pxS(g,24,14,'#ffffff');pxS(g,29,14,'#ffffff');
if(a){pxBox(g,24,20,5,2,f5('#c01060'),0);pxS(g,25,20,'#fff');pxS(g,27,20,'#fff')}
[[4,40],[44,44],[3,26],[46,30],[8,50]].forEach(function(p,i){pxS(g,p[0],p[1],i%2?'#c080ff':'#ff70c8')})})}
function pxAk(){return typeof eatk==='number'&&eatk>0?'a':'i'}
ENM.darkmage={name:'Un mage noir',w:48,h:58,f:function(c,x,y,s){pxShadow(c,x,y+56*s,40,s);pxBlit(c,pxDark(pxAk()),x,y,s,true)}};
function say(info,h){if(info&&info.insertAdjacentHTML)info.insertAdjacentHTML('beforeend','<hr>'+h)}
function guard(){return(typeof shTier==='function'&&shTier())||(typeof hasI==='function'&&hasI('sh3'))}
function pr(){return typeof shP3==='function'?shP3():shP()}
function after(m,o,info,hp0,w0,s0){var add=[],dead=m.hp<=0;
if(dead){run.slow=0;run.weak=0;add.push("<span style='color:#d8a0ff'>🧙 Le mage noir s'évanouit : ses sorts se dissipent.</span>")}
else{
if(!o.c&&w0>0&&run.hp<hp0){run.hp--;add.push('💔 <b>Affaibli</b> : ta vie s’use plus vite, tu perds <b>1 ♥ de plus</b> !');setTimeout(function(){hflash=24;shk=12;fl.push({t:'-1 ♥',x:50,y:84,c:'#ff6060',life:50})},700)}
if(s0>0&&run.hp>0){
if(guard()&&Math.random()<pr()){run.blocks++;add.push('🛡 <b>Ralenti</b>, le mage noir frappe entre deux questions, mais ton bouclier <b>pare</b> le coup !');setTimeout(function(){blkT=26;sfx('block');shk=4;fl.push({t:'PARÉ !',x:50,y:60,c:'#80d0ff',life:60})},700)}
else{run.hp--;add.push('🐌 <b>Ralenti</b> : le mage noir frappe entre deux questions ! <b>−1 ♥</b> (seule une parade de bouclier l’évite)');setTimeout(function(){eatk=22;hflash=24;shk=10;sfx('ko');fl.push({t:'-1 ♥',x:50,y:60,c:'#ff6060',life:50})},700)}
run.slow--}
if(w0>0)run.weak--;
if(run.hp>0&&!(run.slow>0||run.weak>0)&&Math.random()<.65){
if(Math.random()<.5){run.slow=2;add.push('🐌 <b>Lenteur !</b> Le mage noir te ralentit : pendant 2 questions, il attaque entre deux questions.')}
else{run.weak=3;add.push('💔 <b>Affaiblissement !</b> Pendant 3 questions, tes cœurs s’usent plus vite : une erreur coûte 2 ♥.')}
DK.cast=40;sfx('alert')}}
if(add.length)say(info,add.join('<br>'));hud(prog());save()}
var oans=answer;
answer=function(o,bs,info,q,fb,sp){var m=run&&!run.boss&&run.en&&run.en.kind==='darkmage'&&run.en.hp>0?run.en:null;
var hp0=run?run.hp:0,w0=run?(run.weak||0):0,s0=run?(run.slow||0):0;
var r=oans.apply(this,arguments);
if(m&&run&&run.hp>0){try{after(m,o,info,hp0,w0,s0)}catch(e){if(window.showErr)showErr('mage noir: '+e.message)}}
return r};
var ocs=castSpell;
castSpell=function(bs,info,sp,fb){var m=run&&!run.boss&&run.en&&run.en.kind==='darkmage'&&run.en.hp>0;
var r=ocs.apply(this,arguments);
try{if(m&&run.en&&run.en.hp<=0){S.gold+=25;run.earned+=25;run.slow=0;run.weak=0;save();say(info,"<span style='color:#d8a0ff'>🔮 <b>Vulnérable à la magie élémentaire</b> : le mage noir se désintègre ! <b>+25 or</b> de bonus.</span>");hud(prog())}}catch(e){if(window.showErr)showErr('mage noir (sort): '+e.message)}
return r};
var osp=spawn;
spawn=function(){osp();if(!run)return;run.slow=0;run.weak=0;var r=run.reg,mg=!run.lastDark&&r>=3&&Math.random()<(r<9?.2:.3);run.lastDark=mg;
if(mg){var hp=4;if(hasI('sw4'))hp--;run.en={kind:'darkmage',hp:hp,max:hp,seen:0}}};
var oask=ask;
ask=function(){var r=oask.apply(this,arguments);
try{if(run&&!run.boss&&run.en&&run.en.kind==='darkmage'&&run.en.hp>0&&!run.en.seen){run.en.seen=1;var info=scr.firstChild;
if(info&&info.insertAdjacentHTML)info.insertAdjacentHTML('afterbegin',"<div style='color:#d8a0ff;margin-bottom:6px'>🧙 <b>Mage noir</b> : après tes réponses, il jette des sorts (lenteur, affaiblissement). Seule une parade de bouclier évite ses attaques éclair. Il est <b>vulnérable à la magie élémentaire</b>.</div>")}}catch(e){}
return r};
var opg=prog;
prog=function(){var s=opg.apply(this,arguments);if(run&&(run.slow>0||run.weak>0))s+=(run.slow>0?' · 🐌':'')+(run.weak>0?' · 💔':'');return s};
function overlay(c){if(mode!=='quiz'||!run)return;
if(DK.cast>0){var u=1-DK.cast/40,E=ENM.darkmage,sx=312-E.w*2+E.w,sy=134-E.h,hx=76,hy=92,i;
for(i=0;i<7;i++){var uu=Math.max(0,u-i*.05),x=sx+(hx-sx)*uu,y=sy+(hy-sy)*uu+Math.sin(uu*9)*8;c.globalAlpha=1-i/8;disc(c,Math.round(x),Math.round(y),Math.max(2,6-i),i?'#a040e0':'#ffd0ff')}
c.globalAlpha=1;DK.cast--;if(DK.cast===0)DK.flash=36}
if(DK.flash>0){c.globalAlpha=Math.min(.35,DK.flash/100);c.fillStyle='#8030d0';c.fillRect(0,0,W,H);c.globalAlpha=1;DK.flash--}
if(run.en&&run.en.kind==='darkmage'&&(run.slow>0||run.weak>0)){c.font='bold 9px sans-serif';var y0=38;
if(run.slow>0){R(c,6,y0-9,70,12,'#0c0c24');c.fillStyle='#d8a0ff';c.fillText('🐌 LENT ×'+run.slow,9,y0);y0+=14}
if(run.weak>0){R(c,6,y0-9,70,12,'#0c0c24');c.fillStyle='#ff90b0';c.fillText('💔 FAIBLE ×'+run.weak,9,y0)}}}
var osc=window.scene;
if(typeof osc==='function')window.scene=function(){osc.apply(this,arguments);try{overlay(cx)}catch(e){cx.globalAlpha=1}};
})();
