/* v1.49.0 : apres une reponse, les choix s'estompent puis le bouton Suivant apparait a leur place */
(function(){
var st=document.createElement('style');st.textContent='.chwrap{position:relative}.chwrap button.ans{transition:opacity .35s ease}.chwrap .nextfx{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);margin:0;width:100%;opacity:0;pointer-events:none;transition:opacity .3s ease}.chwrap .nextfx.on{opacity:1;pointer-events:auto}';document.head.appendChild(st);
function handle(b){if(b.dataset.fx)return;var a=scr.querySelectorAll('button.ans'),i,w;if(!a.length)return;b.dataset.fx='1';
w=document.createElement('div');w.className='chwrap';scr.insertBefore(w,a[0]);for(i=0;i<a.length;i++)w.appendChild(a[i]);w.appendChild(b);b.classList.add('nextfx');
setTimeout(function(){for(var j=0;j<a.length;j++){a[j].style.opacity='0';a[j].style.pointerEvents='none'}},500);
setTimeout(function(){b.classList.add('on')},880)}
try{new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.tagName==='BUTTON'&&/^\s*Suivant/.test(n.textContent)){try{handle(n)}catch(e){}}})})}).observe(scr,{childList:true})}catch(e){}
})();
