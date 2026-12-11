/* v1.50.32 : (1) page Qui joue ? (avant le choix du joueur) : le heros n'est plus dessine et le sous-titre Culture generale videoludique est neutralise ; (2) nouveau morceau epique et entrainant (id select, mi mineur, 132 bpm, melodie originale, 4 passages de plus en plus puissants avec cuivres, cors et percussions) joue pendant le choix du heros, l'arsenal et le choix du theme ; il s'arrete des que la partie ou l'accueil reprend. Charge par version.js apres flow.js. Aucune regle de jeu n'est modifiee. */
(function(){
if(window.__hm)return;window.__hm=1;
try{TRK.select={bpm:132,loop:1,chords:['Em','C','G','D','Em','C','B','Em'],
passes:[{int:.55,inst:['flute']},{int:.8,inst:['brass','flute']},{int:1,inst:['brass','flute','horn']},{int:.9,inst:['brass','horn']}],
parts:[['x','E5/6 G5/2 B5/4 G5/4 C6/6 B5/2 G5/4 E5/4 D5/4 G5/4 B5/4 D6/4 F#5/4 A5/4 D6/8 E6/6 D6/2 B5/4 G5/4 C6/4 D6/4 E6/8 D#6/4 F#6/4 B5/4 D#6/4 E6/12 r/4']]}}catch(e){}
var force=false;
try{var op=window.play;if(typeof op==='function'){window.play=function(n){if(n==='title'&&!force&&cur==='select')return;return op.apply(this,arguments)}}}catch(e){}
function gate(){try{return !!(window.QPROF&&QPROF.hasGate())}catch(e){return false}}
function inSel(){try{return !!scr.querySelector('.qzw,.fstep')||/Choisis ton niveau/.test(scr.textContent||'')}catch(e){return false}}
function chk(){try{if(!S.music)return;
if(inSel()){if(cur!=='select'&&!gate())window.play('select')}
else if(cur==='select'){force=true;try{window.play('title')}finally{force=false}}}catch(e){}}
try{new MutationObserver(chk).observe(scr,{childList:true})}catch(e){}
try{var dh=window.drawHero;if(typeof dh==='function'&&!dh.__hm){window.drawHero=function(){if(gate())return;return dh.apply(this,arguments)};window.drawHero.__hm=1;for(var k in dh){try{window.drawHero[k]=dh[k]}catch(e){}}}}catch(e){}
try{if(typeof pixText==='function'){var pt=pixText;pixText=function(t){if(/Culture/.test(String(t)))return mkc(1,1);return pt.apply(this,arguments)}}}catch(e){}
try{if(typeof TXH!=='undefined'){TXH=TXH||{t:pixText('QU\u00caTE DU SAVOIR',14,'#ffd830','#4a1800')};TXH.s=mkc(1,1)}}catch(e){}
chk();
})();
