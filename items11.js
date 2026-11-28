/* v1.31.0 : chateau a contours gris fonce, nuages doux et clairs */
(function(){
var oc=castle;
castle=function(c,x,y){var oP=P;P=function(c2,x2,y2,w,h,col){R(c2,x2-1,y2-1,w+2,h+2,'#4c5066');R(c2,x2,y2,w,h,col)};try{oc(c,x,y)}finally{P=oP}};
function hx(h){var n=parseInt(h.slice(1),16);return [n>>16,(n>>8)&255,n&255]}
cloud=function(c,x,y,s,col){var rgb,a=.7,m;
if(col.charAt(0)==='#'){rgb=hx(col);rgb=rgb.map(function(v){return Math.round(v+(255-v)*.4)});
if(rgb[0]+rgb[1]+rgb[2]<600)a=.5}
else{m=col.match(/[\d.]+/g);rgb=[+m[0],+m[1],+m[2]];a=(m[3]==null?1:+m[3])*.85}
c.save();c.globalAlpha=(c.globalAlpha==null?1:c.globalAlpha)*a;c.fillStyle='rgb('+rgb[0]+','+rgb[1]+','+rgb[2]+')';c.beginPath();
c.ellipse(x+6*s,y+6.2*s,8.6*s,2.2*s,0,0,6.2832);
c.moveTo(x+5*s,y+4.6*s);c.arc(x+2.6*s,y+4.6*s,2.4*s,0,6.2832);
c.moveTo(x+9.4*s,y+3.4*s);c.arc(x+6*s,y+3.4*s,3.4*s,0,6.2832);
c.moveTo(x+12.4*s,y+4.6*s);c.arc(x+9.8*s,y+4.6*s,2.6*s,0,6.2832);
c.fill();c.restore()};
})();
