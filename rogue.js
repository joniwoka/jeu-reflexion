/* v1.50.14 : 3e heros « Brigand » (voleur) en plus du Paladin et de la Mage. La planche de sprites (8 images 56x46 : debout, marche x4, garde, estoc x2) est integree en base64 : aucun fichier PNG a part. Quand le brigand est choisi (S.hero==='rogue'), toute image « hero_paladin.png » dessinee sur un canvas est remplacee par la planche du brigand : poses, marche, attaque, genou a terre et mort sont donc celles du paladin avec l'apparence du brigand. Ce fichier est charge AVANT hdpatch.js, car le rendu fin (hd.js) memorise drawImage a son chargement. Une carte « Brigand » est ajoutee au choix du heros et a l'Arsenal. En cas d'erreur de chargement de l'image, le paladin reste affiche. */
(function(){
var SRC='data:image/png;base64,'+[
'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',
'RK5CYII='
].join(''),RG=null;
function on(){try{return typeof S!=='undefined'&&!!S&&S.hero==='rogue'}catch(e){return false}}
try{RG=new Image();RG.onerror=function(){RG=null};RG.src=SRC}catch(e){RG=null}
var CP=window.CanvasRenderingContext2D&&window.CanvasRenderingContext2D.prototype;
if(CP&&!CP.__rg&&typeof CP.drawImage==='function'){var od=CP.drawImage;
CP.drawImage=function(im){
if(RG&&RG.complete&&RG.naturalWidth&&im&&im!==RG&&im.tagName==='IMG'){var f=im.__pal;if(f===undefined){f=/hero_paladin\.png/.test(String(im.src||''));try{im.__pal=f}catch(e){}}if(f&&on())arguments[0]=RG}
return od.apply(this,arguments)};CP.__rg=1}
var DESC="Agile et rusé, maître des dagues. Même équipement que le paladin (épées et boucliers).";
function row(){try{return scr.querySelector('.hrow')}catch(e){return null}}
function addCard(again,full){var r=row();if(!r||(r.querySelector&&r.querySelector('.rgb')))return;
var b=btn(full?'<b>🗡 Brigand</b><div class="dim">'+DESC+'</div>':'<b>🗡 Brigand</b>',function(){S.hero='rogue';save();again()},'hsel rgb'+(S.hero==='rogue'?' sel':''));
b.style.gridColumn='1/-1';r.appendChild(b)}
window.addEventListener('load',function(){
try{if(typeof themePick==='function'){var otp=themePick;themePick=function(){var r=otp.apply(this,arguments);try{addCard(function(){themePick()},true)}catch(e){}return r}}}catch(e){}
try{if(typeof arsenal==='function'){var oa=arsenal;arsenal=function(){var r=oa.apply(this,arguments);try{addCard(function(){arsenal()},false)}catch(e){}return r}}}catch(e){}
});
})();
