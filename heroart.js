/* v1.50.26 : paladin : (1) epee plus longue : la lame de la pose de garde (epee levee) passe de 5 a 9 pixels et celle de l'estoc de 10 a 18 pixels ; pour lui laisser la place, le paladin est dessine environ 5 % plus petit et, pendant l'estoc, recule de 7 pixels dans son image ; (2) marche plus fluide : le cycle des 4 images de marche est ralenti (une image toutes les 7 unites de temps au lieu de 5, soit environ 9 images par seconde au lieu de 12) pour tous les heros. v1.50.25 : planche de sprites du paladin (8 images 56x46, pixel art, palette reduite), une seule epee visible sur toutes les images. La planche est integree en base64 ; elle remplace hero_paladin.png au moment ou le jeu charge cette image (le brigand, qui reutilise la planche du paladin, continue de fonctionner). Si la nouvelle image ne se charge pas, l'ancienne hero_paladin.png est rechargee. Ce fichier est charge par version.js, avant tous les autres scripts. */
(function(){
var SRC='data:image/png;base64,'+[
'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',
'SUVORK5CYII='
].join('');
try{
var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
if(d&&d.set&&d.get){
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:d.enumerable,get:d.get,set:function(v){
var self=this,orig=v;
try{if(/hero_paladin\.png/.test(String(v))){
this.__pal=true;
this.addEventListener('error',function h(){self.removeEventListener('error',h);try{d.set.call(self,orig)}catch(e){}});
v=SRC}}catch(e){}
d.set.call(this,v)}});
}
}catch(e){}
/* marche plus fluide : le temps de la pose « walk » est ralenti (5/7) avant le dessin du heros */
window.addEventListener('load',function(){setTimeout(function(){
try{var dh=window.drawHero;if(typeof dh!=='function'||dh.__wk)return;
window.drawHero=function(c,x,y,sc,st){
if(st&&typeof st==='object'&&st.pose==='walk'&&typeof st.t==='number'){st=Object.assign({},st,{t:st.t*5/7})}
return dh.call(this,c,x,y,sc,st)};
window.drawHero.__wk=1;
for(var k in dh){try{window.drawHero[k]=dh[k]}catch(e){}}
}catch(e){}},0)});
})();
