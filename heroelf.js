/* v1.50.33 : planche de sprites du heros « Lutin de Noel » (8 images 56x46, pixel art, lutin d'environ deux tiers de la taille du paladin, hache), integree en base64. Quand le lutin est choisi (S.hero==='elf'), toute image « hero_paladin.png » dessinee sur un canvas est remplacee par cette planche : les poses, la marche, l'attaque, le genou a terre et la mort sont celles du paladin avec l'apparence du lutin. Ce fichier est charge par version.js AVANT rogue.js et hdpatch.js, car le rendu fin (hd.js) memorise drawImage a son chargement. En cas d'erreur de chargement, le paladin reste affiche. */
(function(){
var SRC='data:image/png;base64,'+[
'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'
].join(''),EL=null;
function on(){try{return typeof S!=='undefined'&&!!S&&S.hero==='elf'}catch(e){return false}}
try{EL=new Image();EL.onerror=function(){EL=null};EL.src=SRC}catch(e){EL=null}
var CP=window.CanvasRenderingContext2D&&window.CanvasRenderingContext2D.prototype;
if(CP&&!CP.__el&&typeof CP.drawImage==='function'){var od=CP.drawImage;
CP.drawImage=function(im){
if(EL&&EL.complete&&EL.naturalWidth&&im&&im!==EL&&im.tagName==='IMG'&&im.__pal===true&&on())arguments[0]=EL;
return od.apply(this,arguments)};CP.__el=1}
})();
