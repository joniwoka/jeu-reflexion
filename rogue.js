/* v1.50.15 : 3e heros « Brigand » (voleur) en plus du Paladin et de la Mage. La planche de sprites (8 images 56x46 : debout, marche x4, garde, estoc x2) est integree en base64 : aucun fichier PNG a part. v1.50.15 : planche refaite sans trous de transparence (les parties tres sombres ou claires du dessin etaient prises pour du fond et devenaient transparentes : seuil de detection abaisse, trous internes rebouches). Quand le brigand est choisi (S.hero==='rogue'), toute image « hero_paladin.png » dessinee sur un canvas est remplacee par la planche du brigand : poses, marche, attaque, genou a terre et mort sont donc celles du paladin avec l'apparence du brigand. Ce fichier est charge AVANT hdpatch.js, car le rendu fin (hd.js) memorise drawImage a son chargement. Une carte « Brigand » est ajoutee au choix du heros et a l'Arsenal. En cas d'erreur de chargement de l'image, le paladin reste affiche. */
(function(){
var SRC='data:image/png;base64,'+[
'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'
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
