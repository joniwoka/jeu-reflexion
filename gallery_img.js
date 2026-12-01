/* v1.49.21 : la galerie affiche des illustrations (fichiers images a la racine du depot) a la place des dessins par code */
(function(){
var PICS=[
{id:"i1",t:"Le livre, l'épée et le sceptre",f:"Le livre, l'épée et le sceptre dans un donjon sombre",cost:60},
{id:"i2",t:"Le héros et son sort du savoir",f:"Le héros et son sort du savoir, de nuit",cost:70},
{id:"i3",t:"Paladin et mage face aux monstres",f:"Paladin et mage dos à dos face au slime, au golem et au loup spectral",cost:70},
{id:"i4",t:"La mage assise devant le château",f:"Nouvelle mage assise, regardant le château",cost:80},
{id:"i5",t:"Nouvelle coupe : blond, mi-longs",f:"Nouvelle coupe : blond, cheveux longs mais pas trop",cost:80},
{id:"i6",t:"La mage regarde à gauche",f:"Image inversée : la mage regarde à gauche",cost:90}];
if(typeof GAL==='undefined')return;
GAL.length=0;PICS.forEach(function(p){GAL.push({id:p.id,t:p.t,f:p.f,k:'sword',cost:p.cost})});
var og=window.gallery;
function note(cv,txt){var g=cv.getContext('2d');cv.width=640;cv.height=360;g.fillStyle='#0c0c24';g.fillRect(0,0,640,360);g.fillStyle='#9aa6c4';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText(txt,320,186)}
function paint(a){var cv=document.getElementById(a.id);if(!cv||!a.f)return;cv.style.imageRendering='auto';note(cv,'Chargement…');
var im=new Image();
im.onload=function(){var w=640,h=Math.round(w*im.naturalHeight/im.naturalWidth)||360,g;cv.width=w;cv.height=h;g=cv.getContext('2d');g.imageSmoothingEnabled=true;if('imageSmoothingQuality' in g)g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h)};
im.onerror=function(){note(cv,'Image introuvable')};
im.src=encodeURIComponent(a.f)+'?v='+(self.APP_VERSION||'0')}
if(typeof og==='function')window.gallery=function(){var r=og.apply(this,arguments);try{GAL.forEach(paint)}catch(err){if(window.showErr)showErr('galerie (images): '+err.message)}return r};
})();
