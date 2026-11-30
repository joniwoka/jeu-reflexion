/* v1.46.0 : heros a terre (game over) : le corps repose sur le sol, plus bas dans l'ecran de game over */
(function(){
var IM={},BB={},CW=56,CH=46;
['paladin','mage'].forEach(function(k){var im=new Image();im.onload=function(){IM[k]=im};im.src='hero_'+k+'.png?v='+(self.APP_VERSION||'0')});
function bbox(k){if(BB[k])return BB[k];var im=IM[k];if(!im)return null;var cv=document.createElement('canvas');cv.width=CW;cv.height=CH;var c=cv.getContext('2d');c.drawImage(im,5*CW,0,CW,CH,0,0,CW,CH);
var d=c.getImageData(0,0,CW,CH).data,u0=CW,u1=-1,v0=CH,v1=-1,x,y;for(y=0;y<CH;y++)for(x=0;x<CW;x++)if(d[(y*CW+x)*4+3]>40){if(x<u0)u0=x;if(x>u1)u1=x;if(y<v0)v0=y;if(y>v1)v1=y}
if(u1<0)return null;return BB[k]={u0:u0,u1:u1,v0:v0,v1:v1}}
function drawDead(c,x,y,sc,st){var key=(typeof S!=='undefined'&&S&&S.hero==='mage')?'mage':'paladin',im=IM[key],b=im&&bbox(key);if(!b)return false;
c.save();c.translate(st.flip?x+40*sc:x,y);c.scale(st.flip?-sc:sc,sc);
c.fillStyle='rgba(0,0,0,.35)';c.fillRect(44+b.v0-46,CH-1,b.v1-b.v0+1,2);
c.save();c.imageSmoothingEnabled=false;c.translate(44,CH-22+b.u0);c.rotate(-Math.PI/2);c.drawImage(im,5*CW,0,CW,CH,-22,-CH,CW,CH);c.restore();
c.restore();return true}
function wrap(){var cur=window.drawHero;if(typeof cur!=='function'||cur.__dd)return;
var f=function(c,x,y,sc,st){if(st&&typeof st==='object'&&st.pose==='dead'){var dy=(typeof mode!=='undefined'&&mode==='gameover')?16:0;try{if(drawDead(c,x,y+dy,sc,st))return}catch(err){}}return cur.apply(this,arguments)};
f.__dd=1;window.drawHero=f}
wrap();window.addEventListener('load',wrap);
})();
