/* v1.49.1 : choix selectionne surligne et conserve 1 s avant le fondu ; texte du contre : main + "CONTRE !" */
(function(){
var st=document.createElement('style');st.textContent='.chwrap{position:relative}.chwrap button.ans{transition:opacity .35s ease}.chwrap .nextfx{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);margin:0;width:100%;opacity:0;pointer-events:none;transition:opacity .3s ease}.chwrap .nextfx.on{opacity:1;pointer-events:auto}button.win.ans.picked{opacity:1!important;color:#fff7b0;font-weight:700;text-shadow:0 0 8px rgba(255,236,120,.95),0 0 2px #fff;box-shadow:0 0 0 2px #ffe678,0 0 16px rgba(255,226,100,.6);background-image:linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,.14))}';document.head.appendChild(st);
scr.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('button.ans'):null;if(b&&!b.disabled)b.classList.add('picked')},true);
function handle(b){if(b.dataset.fx)return;var a=scr.querySelectorAll('button.ans'),i,w,pk=null;if(!a.length)return;b.dataset.fx='1';
for(i=0;i<a.length;i++)if(a[i].classList.contains('picked'))pk=a[i];
w=document.createElement('div');w.className='chwrap';scr.insertBefore(w,a[0]);for(i=0;i<a.length;i++)w.appendChild(a[i]);w.appendChild(b);b.classList.add('nextfx');
function hide(list){for(var j=0;j<list.length;j++){list[j].style.opacity='0';list[j].style.pointerEvents='none'}}
if(pk){var o=[];for(i=0;i<a.length;i++)if(a[i]!==pk)o.push(a[i]);
setTimeout(function(){hide(o)},250);setTimeout(function(){hide([pk])},1250);setTimeout(function(){b.classList.add('on')},1600)}
else{setTimeout(function(){hide(a)},500);setTimeout(function(){b.classList.add('on')},880)}}
try{new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.tagName==='BUTTON'&&/^\s*Suivant/.test(n.textContent)){try{handle(n)}catch(e){}}})})}).observe(scr,{childList:true})}catch(e){}
/* texte du contre : une main et "CONTRE !" */
try{var oT=cx.fillText;cx.fillText=function(t){if(t==='CONTRE : TOUCHE LE HÉROS !'){var f=this.font;this.font='bold 10px sans-serif';var r=oT.apply(this,['👇 CONTRE !'].concat([].slice.call(arguments,1)));this.font=f;return r}return oT.apply(this,arguments)}}catch(e){}
})();
