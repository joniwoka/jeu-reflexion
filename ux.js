/* v1.49.3 : Suivant a droite, pris en charge sans delai (plus d'apparition parasite) ; bonne et mauvaise reponses affichees ensemble puis estompees ensemble ; texte du contre : main + "CONTRE !" */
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
scr.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('button.ans'):null;if(b&&!b.disabled)b.classList.add('picked')},true);
function isNext(n){return !!(n&&n.tagName==='BUTTON'&&/^\s*Suivant/.test(n.textContent))}
function handle(b){if(b.dataset.fx)return;var a=scr.querySelectorAll('button.ans'),i,w,pk=null,keep=[],oth=[],good;if(!a.length)return;b.dataset.fx='1';
for(i=0;i<a.length;i++)if(a[i].classList.contains('picked'))pk=a[i];
for(i=0;i<a.length;i++){good=!!a[i].dataset.c||a[i].classList.contains('ok');if(good){a[i].classList.add('ok','shine')}else if(a[i]===pk){a[i].classList.add('ko')}
if(good||a[i]===pk)keep.push(a[i]);else oth.push(a[i])}
w=document.createElement('div');w.className='chwrap';scr.insertBefore(w,a[0]);for(i=0;i<a.length;i++)w.appendChild(a[i]);w.appendChild(b);b.classList.add('nextfx');
function hide(list){for(var j=0;j<list.length;j++){list[j].style.opacity='0';list[j].style.pointerEvents='none'}}
if(pk){setTimeout(function(){hide(oth)},150);setTimeout(function(){hide(keep)},700);setTimeout(function(){b.classList.add('on')},1000)}
else{setTimeout(function(){hide(a)},400);setTimeout(function(){b.classList.add('on')},750)}}
var oa=scr.appendChild;scr.appendChild=function(n){var r=oa.call(this,n);try{if(isNext(n))handle(n)}catch(e){}return r};
try{new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(isNext(n)){try{handle(n)}catch(e){}}})})}).observe(scr,{childList:true})}catch(e){}
/* texte du contre : une main et "CONTRE !" */
try{var oT=cx.fillText;cx.fillText=function(t){if(t==='CONTRE : TOUCHE LE HÉROS !'){var f=this.font;this.font='bold 10px sans-serif';var r=oT.apply(this,['👇 CONTRE !'].concat([].slice.call(arguments,1)));this.font=f;return r}return oT.apply(this,arguments)}}catch(e){}
})();
