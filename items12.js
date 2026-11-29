/* v1.32.0 : animation de selection, bouton Fuir la partie, salle de musique sans musique de fond */
(function(){
var st=document.createElement('style');
st.textContent='button.win.pick{position:relative;overflow:hidden;animation:pickA .26s ease-out}@keyframes pickA{0%{transform:scale(1);filter:brightness(1)}40%{transform:scale(.96);filter:brightness(1.35);box-shadow:0 0 0 2px #7fa8ff,0 0 16px rgba(127,168,255,.65)}100%{transform:scale(1);filter:brightness(1)}}button.win.pick::after{content:"";position:absolute;top:0;bottom:0;left:0;width:40%;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.4),rgba(255,255,255,0));transform:translateX(-130%);animation:pickS .28s ease-out forwards;pointer-events:none}@keyframes pickS{to{transform:translateX(280%)}}button.fleeb{background:#353c5a;border:1px solid #6a74a0;color:#dfe5fa}';
document.head.appendChild(st);
btn=function(label,fn,cls){var b=document.createElement('button');b.className='win '+(cls||'');b.innerHTML=label;
b.onclick=function(){ensure();if(b._p)return;b.classList.remove('pick');void b.offsetWidth;b.classList.add('pick');
if(/\bans\b/.test(cls||'')){fn(b);return}b._p=1;setTimeout(function(){b._p=0;fn(b)},200)};return b};
var oh12=hud;hud=function(e){oh12(e);var b=document.querySelector('#hud .fleeb');if(b)b.textContent='🏃 Fuir la partie'};
var mrx=false,om12=music,opl12=play;
music=function(){mrx=true;try{om12()}finally{mrx=false}var f=scr.firstChild;if(f&&f.setAttribute)f.setAttribute('data-mr','1');if(!playing){try{stop()}catch(e){}}};
play=function(n){if(n==='shop'&&!playing&&(mrx||scr.querySelector('[data-mr]'))){try{stop()}catch(e){}return}return opl12.apply(this,arguments)};
})();
