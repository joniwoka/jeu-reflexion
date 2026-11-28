(function(){
/* 1.29.0 : menu unique, Galerie & musique, sous-titre net en bas a droite, icone heros retiree, message de version a cote du bouton */
// Un seul menu principal : l'accueil appelait l'ancienne version de title()
home=function(){mode='home';hud();play('home');
set(box("<h2>Bienvenue, "+(S.hero==='mage'?'mage':'paladin')+"</h2>Le Béhémoth rôde sur la route du savoir, et un dragon ancestral dort quelque part. Réponds juste pour les vaincre et gagner de l'or.<div class='dim'>Meilleur score : "+S.best+"</div>"),
btn("⚔ Commencer l'aventure",function(){title()},'menu'))};
// Section Galerie & musique
function media(){mode='title';hud();
set(box("<h2>🎨 Galerie & musique</h2><div class='dim'>Les illustrations et les morceaux du jeu.</div>"),
btn('♪ Salle de musique',function(){music()},'menu'),btn('🖼 Galerie',function(){gallery()},'menu'),btn('◀ Menu principal',function(){title()},'menu'))}
window.media=media;
var ot=title;
title=function(){ot();var t=scr.querySelector('.tiles');if(!t)return;t.innerHTML='';t.style.gridTemplateColumns='repeat(4,1fr)';
[['🛡','Arsenal',function(){arsenal()}],['🎨','Galerie & musique',media],['⚙','Options',function(){options()}],['🏠','Accueil',function(){home()}]].forEach(function(a){t.appendChild(btn('<b>'+a[0]+'</b>'+a[1],a[2],'tile'))})};
// Retour depuis musique/galerie vers la section dediee
['music','gallery'].forEach(function(n){var o=window[n];window[n]=function(){o.apply(this,arguments);scr.querySelectorAll('button').forEach(function(b){if(/Menu principal/.test(b.textContent)){var nb=btn('◀ Galerie & musique',media,'menu');b.replaceWith(nb)}})}});
// Retirer l'icone a cote de "Ton heros"
var otp=themePick;themePick=function(){otp();scr.querySelectorAll('b').forEach(function(b){if(/Ton héros/.test(b.textContent))b.textContent='Ton héros'})};
// Message de version a cote du bouton, puis disparition
checkUpdate=async function(){var b=[].find.call(scr.querySelectorAll('button'),function(x){return /mises à jour/.test(x.textContent)});
var s=document.getElementById('updmsg');if(s)s.remove();s=document.createElement('span');s.id='updmsg';s.style.cssText='margin-left:10px;font-size:13px;color:#9fe0a8;transition:opacity .8s';s.textContent='Recherche…';if(b)b.appendChild(s);
var msg;try{var t=await (await fetch('version.js?'+Date.now(),{cache:'no-store'})).text();var v=(t.match(/'([^']+)'/)||[])[1];if(typeof REG!=='undefined'&&REG)await REG.update();
msg=v&&v!==self.APP_VERSION?'Nouvelle version '+v+' trouvée, installation…':'✔ Tu as la dernière version'}catch(e){msg='Hors ligne ou erreur réseau'}
s.textContent=msg;setTimeout(function(){s.style.opacity='0'},2500);setTimeout(function(){s.remove()},3400)};
// Sous-titre net, en bas a droite de l'accueil
function crisp(txt,px,fill,line){var m=mkc(4,4).getContext('2d');m.font='bold '+px+'px sans-serif';var w=Math.ceil(m.measureText(txt).width)+4,h=px+6,b=mkc(w,h),c=b.getContext('2d');
function pass(col,ox,oy){var k=mkc(w,h),g=k.getContext('2d');g.font='bold '+px+'px sans-serif';g.textBaseline='top';g.fillStyle=col;g.fillText(txt,2+ox,2+oy);var d=g.getImageData(0,0,w,h),p=d.data;for(var i=3;i<p.length;i+=4)p[i]=p[i]>110?255:0;g.putImageData(d,0,0);return k}
var o=[[-1,0],[1,0],[0,-1],[0,1]];o.forEach(function(q){c.drawImage(pass(line,q[0],q[1]),0,0)});c.drawImage(pass(fill,0,0),0,0);return b}
var SUB=null,od=drawHomeScene;
drawHomeScene=function(c,T){if(typeof TXH!=='undefined'){if(!TXH)TXH={t:pixText('QUÊTE DU SAVOIR',14,'#ffd830','#4a1800'),s:mkc(1,1)};else TXH.s=mkc(1,1)}
od(c,T);SUB=SUB||crisp('Culture générale vidéo-ludique',9,'#ffffff','#201040');
c.save();c.imageSmoothingEnabled=false;c.globalAlpha=Math.min(1,Math.max(0,(T-30)/40));c.drawImage(SUB,W-SUB.width-3,H-SUB.height-2);c.restore()};
if(mode==='home')home();else if(mode==='title')title();
})();
