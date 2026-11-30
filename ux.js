/* v1.49.12 : fin de partie impossible avant 15 bonnes reponses ; musique (coupure nette de l'ancienne piste a chaque changement, theme doux dans tous les menus, silence en galerie et salle de musique, silence apres le jingle) ; dernier monstre battu a la 15e bonne reponse ; toile d'araignee sur le heros paralyse ; reponses surlignees qui s'estompent, Suivant a droite, explication masquee puis affichee apres le fondu ; texte du contre : main + "CONTRE !" */
(function(){
var st=document.createElement('style');st.textContent=
'.chwrap{position:relative}'+
'.chwrap button.ans{transition:opacity .3s ease}'+
'.chwrap .nextfx{position:absolute;right:0;left:auto;top:50%;transform:translateY(-50%);margin:0;width:auto;min-width:170px;text-align:center;padding:12px 24px;font-weight:700;letter-spacing:.3px;background:linear-gradient(180deg,#3d5fd0,#27408f);border:1px solid #8fb2ff;color:#fff;box-shadow:0 2px 10px rgba(63,100,220,.55),inset 0 1px 0 rgba(255,255,255,.28);opacity:0;pointer-events:none;transition:opacity .3s ease}'+
'.chwrap .nextfx::before{content:none!important}'+
'.chwrap .nextfx.on{opacity:1;pointer-events:auto}'+
'.chwrap .nextfx:active{background:linear-gradient(180deg,#2f4cab,#1f3478)}'+
'button.win.ans.picked{opacity:1!important;color:#fff7b0;font-weight:700;text-shadow:0 0 8px rgba(255,236,120,.95),0 0 2px #fff;box-shadow:0 0 0 2px #ffe678,0 0 16px rgba(255,226,100,.6)}'+
'button.win.ans.picked.ok,button.win.ans.ok.shine{opacity:1!important;color:#e2ffe9;font-weight:700;text-shadow:0 0 8px rgba(120,255,160,.95),0 0 2px #fff;box-shadow:0 0 0 2px #5dff8f,0 0 18px rgba(93,255,143,.65)}'+
'button.win.ans.picked.ko{color:#ffe4e4;font-weight:700;text-shadow:0 0 8px rgba(255,130,130,.95),0 0 2px #fff;box-shadow:0 0 0 2px #ff6a6a,0 0 18px rgba(255,90,90,.65)}';
document.head.appendChild(st);
var curInfo=null;
function splitExpl(info){if(info.querySelector(':scope > .expl'))return;var hr=null,k=info.children,i,d,n,nx;for(i=0;i<k.length;i++)if(k[i].tagName==='HR'){hr=k[i];break}if(!hr)return;
d=document.createElement('div');d.className='expl';d.style.display='none';info.insertBefore(d,hr);n=hr;while(n){nx=n.nextSibling;d.appendChild(n);n=nx}}
function arm(){var inf=scr.firstElementChild;if(!inf||inf===curInfo)return;curInfo=inf;try{new MutationObserver(function(){splitExpl(inf)}).observe(inf,{childList:true})}catch(e){}}
function reveal(){var inf=curInfo,e=inf&&inf.querySelector(':scope > .expl');if(!e)return;e.style.opacity='0';e.style.transition='opacity .35s ease';e.style.display='';void e.offsetWidth;e.style.opacity='1'}
scr.addEventListener('click',function(e){var t=e.target,b=t&&t.closest?t.closest('button'):null;if(!b)return;if(b.classList.contains('nextfx')){b.style.setProperty('visibility','hidden','important');var wr=b.parentNode;if(wr&&wr.classList.contains('chwrap'))wr.style.visibility='hidden'}if(scr.querySelector('button.ans'))arm();var a=t.closest('button.ans');if(a&&!a.disabled){a.classList.add('picked');try{if(typeof run!=='undefined'&&run)run.asked=(run.asked||0)+1}catch(er){}}},true);
function isNext(n){return !!(n&&n.tagName==='BUTTON'&&/^\s*Suivant/.test(n.textContent))}
function handle(b){if(b.dataset.fx)return;var a=scr.querySelectorAll('button.ans'),i,w,pk=null,keep=[],oth=[],good,ex=scr.querySelector('.chwrap');if(!a.length)return;b.dataset.fx='1';
if(ex){b.classList.add('nextfx');ex.appendChild(b);var tm=setInterval(function(){if(ex.querySelector('.nextfx.on')||!b.isConnected){b.classList.add('on');clearInterval(tm)}},100);return}
if(curInfo&&curInfo.parentNode===scr)splitExpl(curInfo);
for(i=0;i<a.length;i++)if(a[i].classList.contains('picked'))pk=a[i];
for(i=0;i<a.length;i++){good=!!a[i].dataset.c||a[i].classList.contains('ok');if(good){a[i].classList.add('ok','shine')}else if(a[i]===pk){a[i].classList.add('ko')}
if(good||a[i]===pk)keep.push(a[i]);else oth.push(a[i])}
w=document.createElement('div');w.className='chwrap';scr.insertBefore(w,a[0]);for(i=0;i<a.length;i++)w.appendChild(a[i]);w.appendChild(b);b.classList.add('nextfx');
function hide(list){for(var j=0;j<list.length;j++){list[j].style.setProperty('opacity','0','important');list[j].style.pointerEvents='none'}}
if(pk){setTimeout(function(){hide(oth)},150);setTimeout(function(){hide(keep)},700);setTimeout(reveal,1000);setTimeout(function(){b.classList.add('on')},1400)}
else{setTimeout(function(){hide(a)},300);setTimeout(reveal,600);setTimeout(function(){b.classList.add('on')},900)}}
var oa=scr.appendChild;scr.appendChild=function(n){var r=oa.call(this,n);try{if(isNext(n))handle(n)}catch(e){}return r};
try{new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(isNext(n)){try{handle(n)}catch(e){}}})})}).observe(scr,{childList:true})}catch(e){}
/* texte du contre : une main et "CONTRE !" */
try{var oT=cx.fillText;cx.fillText=function(t){if(t==='CONTRE : TOUCHE LE HÉROS !'){var f=this.font;this.font='bold 10px sans-serif';var r=oT.apply(this,['👇 CONTRE !'].concat([].slice.call(arguments,1)));this.font=f;return r}return oT.apply(this,arguments)}}catch(e){}
/* toile d'araignee sur le heros paralyse : le chargeur de sprites remplacait l'ancien dessin, on le remet en dernier */
function webHeroWrap(){try{var cur=window.drawHero;if(typeof cur!=='function'||cur.__web)return;
var f=function(c,x,y,sc,st){var r=cur.apply(this,arguments);
try{if(typeof run!=='undefined'&&run&&run.web>0&&mode==='quiz'&&sc===2&&typeof webShape==='function'){var p=1+Math.sin(T/9)*.03;c.save();c.strokeStyle='#f2f6ff';c.globalAlpha=.85;c.lineWidth=1.4;
webShape(c,x+44,y+58,34*p);c.lineWidth=1;c.globalAlpha=.75;c.beginPath();[[14,36,74,48],[12,60,76,70],[18,82,70,86],[22,24,66,92]].forEach(function(l){c.moveTo(x+l[0],y+l[1]);c.lineTo(x+l[2],y+l[3])});c.stroke();c.restore()}}catch(e){}
return r};f.__web=1;window.drawHero=f}catch(e){}}
window.addEventListener('load',function(){setTimeout(webHeroWrap,0)});
/* fin de partie : 15 bonnes reponses ET dernier monstre battu (l'ancienne regle des 15 monstres vaincus est neutralisee) ; message "N bonnes reponses sur T questions" */
try{var onx=next;next=function(){try{if(run&&!run.over){if(run.order&&run.i>=run.order.length-2)run.order=run.order.concat(cycOrder(QUESTIONS.length,45));if(!run.boss&&run.hp>0){if((run.ok||0)>=15&&(!run.en||run.en.hp<=0))return end();if(run.reg>=15)run.reg=14}}}catch(e){}return onx.apply(this,arguments)}}catch(e){}
try{var oen=end;end=function(){var r=oen.apply(this,arguments);try{var b=scr.firstElementChild;if(b&&run&&b.innerHTML.indexOf('Score')>=0){b.innerHTML=b.innerHTML.replace(/Score : (\d+) bonnes? réponses?/,function(m,n){var k=+n,t=Math.max(run.asked||0,k);return 'Score : '+k+' bonne'+(k>1?'s':'')+' réponse'+(k>1?'s':'')+' sur '+t+' question'+(t>1?'s':'')})}}catch(e){}return r}}catch(e){}
/* le dernier monstre a juste ce qu'il faut de vie pour tomber a la 15e bonne reponse (installe en dernier pour passer apres les autres monstres) */
window.addEventListener('load',function(){setTimeout(function(){try{var os=spawn;spawn=function(){var r=os.apply(this,arguments);try{if(run&&run.en&&!run.boss){var need=Math.max(1,15-(run.ok||0));if(run.en.hp>need){run.en.hp=need;run.en.max=need}}}catch(e){}return r}}catch(e){}},0)});
/* musique : theme doux (sol majeur, lent, sans percussions) dans tous les menus (accueil, titre, arsenal) ; silence dans la galerie et la salle de musique pour pouvoir ecouter les morceaux debloques ; silence apres le jingle de victoire ; a chaque changement de piste, les notes deja programmees de l'ancienne piste sont coupees net (le theme de l'accueil, lance au chargement avant le premier clic, repartait sinon en meme temps que le nouveau) */
var QUIET=false;
function cutOld(){try{if(!AC||!dry||!rev||!master)return;var od=dry,orv=rev,nd=AC.createGain(),nr=AC.createConvolver(),wg=AC.createGain();nd.connect(master);nr.buffer=orv.buffer;wg.gain.value=.4;nr.connect(wg);wg.connect(master);dry=nd;rev=nr;try{od.disconnect()}catch(e){}try{orv.disconnect()}catch(e){}}catch(e){}}
try{TRK.victory.next='__end';TRK.defeat.next='__end';
TRK.title={bpm:72,loop:1,sp:{tonic:7,minor:false,seed:104,sec:[{id:'I',bars:4,int:.15,mel:false},{id:'A',bars:8,int:.22,inst:['flute'],lo:67,hi:86},{ref:'A',bars:8,int:.3,inst:['flute','horn'],lo:67,hi:86},{id:'B',bars:8,int:.3,inst:['flute'],lo:64,hi:84},{id:'C',bars:8,int:.18,inst:['flute'],lo:60,hi:79},{ref:'A',bars:8,int:.26,inst:['flute','horn'],lo:67,hi:86},{ref:'A',bars:4,int:.15,inst:['flute'],lo:67,hi:86}]}};
var opl=play;play=function(n){if(n==='__end'||(QUIET&&n==='shop')){cutOld();stop();cur='__end';return}if(n==='home'||n==='shop')n='title';if(cur!==n)cutOld();return opl.call(this,n)}}catch(e){}
window.addEventListener('load',function(){setTimeout(function(){try{var omu=music,oga=gallery,oar=arsenal;music=function(){QUIET=true;return omu.apply(this,arguments)};gallery=function(){QUIET=true;return oga.apply(this,arguments)};arsenal=function(){QUIET=false;return oar.apply(this,arguments)}}catch(e){}},0)});
})();
