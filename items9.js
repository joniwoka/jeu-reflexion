/* v1.28.0 : araignee a toile paralysante, details du decor (oiseaux, chauves-souris, lucioles) */
var webT=0;
function pxSpider(v){return fSprite('spider'+v,46,32,function(g){var A=['#7a5aa8','#4a2e78','#2a1a4c'],H=['#6a4a98','#3e2668','#241442'],LG='#2a1a4c',LH='#5a3a88',a=v==='a';
var legs=[[[15,17],[6,6],[2,25]],[[16,18],[8,12],[5,29]],[[19,19],[14,14],[11,30]],[[22,19],[22,12],[20,30]],[[27,19],[33,6],[41,24]],[[29,19],[38,12],[43,29]],[[31,18],[40,17],[44,30]],[[25,19],[31,13],[34,30]]];
legs.forEach(function(l,i){var up=a&&i<4?-3:0;fL(g,l[0][0],l[0][1],l[1][0],l[1][1]+up,2,LG);fL(g,l[1][0],l[1][1]+up,l[2][0],l[2][1]+(a&&i<4?-5:0),1,LG);fS(g,l[1][0],l[1][1]+up,LH)});
fE(g,30,17,10,8.5,A);fP(g,[[28,13],[32,13],[30.5,17],[32,21],[28,21],[29.5,17]],'#d83030',[.4,.9]);
fE(g,15,18,7,6,H);
fB(g,9,12,3,3,'#ff4a4a',0);fB(g,13,11,3,3,'#ff4a4a',0);fS(g,10,13,'#ffffff');fS(g,14,12,'#ffffff');fB(g,6,15,2,2,'#ff7a7a',0);fB(g,11,15,2,2,'#ff7a7a',0);
if(a){fT(g,9,19,6,1.6,'#f6f0d8');fT(g,13,20,6,1.6,'#f6f0d8');fP(g,[[8,19],[14,19],[12,25],[10,25]],'#401020')}
else{fT(g,9,20,4,1.4,'#f6f0d8');fT(g,13,21,4,1.4,'#f6f0d8')}})}
function webShape(c,cx0,cy0,r){var a,i,ang,px,py;c.beginPath();for(a=0;a<8;a++){ang=a*Math.PI/4;c.moveTo(cx0,cy0);c.lineTo(cx0+Math.cos(ang)*r,cy0+Math.sin(ang)*r)}
for(i=1;i<=3;i++){for(a=0;a<=8;a++){ang=a*Math.PI/4;px=cx0+Math.cos(ang)*r*i/3;py=cy0+Math.sin(ang)*r*i/3;if(a)c.lineTo(px,py);else c.moveTo(px,py)}}c.stroke()}
EHP.spider=2;
ENM.spider={name:'Une araignée géante',w:46,h:32,f:function(c,x,y,s){var sp=pxSpider(eatk>0?'a':'i');pxShadow(c,x+4*s,y+(sp.ch-1)*s,38,s);fBlit(c,sp,x,y,s,false);
if(webT>0){var k=1-webT/34,px=x+8-k*(x-70),py=y+10*s+Math.sin(k*3)*8;c.save();c.globalAlpha=.9;c.strokeStyle='#f2f6ff';c.lineWidth=1.5;webShape(c,px,py,4+k*16);c.restore();webT--}}};
var osp11=spawn;
spawn=function(){osp11();if(run&&run.en&&run.reg>=2&&run.en.kind!=='behemoth'&&Math.random()<.2){var h=Math.max(1,EHP.spider+heroMod('spider'));if(hasI('sw4')&&h>=2)h--;run.en={kind:'spider',hp:h,max:h};run.web=0}};
function spOn(){return run&&!run.boss&&run.en&&run.en.kind==='spider'&&run.en.hp>0}
function webMark(bs,fb,sp){bs.forEach(function(b){b.disabled=true;if(b.dataset.c)b.classList.add('ok')});if(fb)fb.remove();if(sp)sp.remove()}
function webNext(){scr.appendChild(btn('Suivant ▶',function(){run.i++;run.reg++;next()},'menu'))}
function webThrow(o,bs,info,q,fb,sp){webMark(bs,fb,sp);bs.forEach(function(b){if(b.dataset.t===o.t)b.classList.add('ko')});
var lost=run.charge>0;run.streak=0;run.charge=0;run.web=2;webT=34;eatk=22;sfx('alert');
setTimeout(function(){shk=8;fl.push({t:'🕸 TOILE !',x:50,y:60,c:'#e8f0ff',life:70})},500);
info.innerHTML+='<hr>🕸 Raté ! Bonne réponse : <span class="gold">'+esc(q.a[0])+'</span><br>L’araignée lance sa toile : tu es <b>paralysé</b> ! Réponds juste à <b>2 questions</b> pour te libérer. À chaque erreur, elle t’attaque.'+(lost?'<br><span class="dim">La charge retombe à zéro.</span>':'')+'<br><span class="dim">'+esc(q.e)+'</span>';
save();hud(prog());webNext()}
function webFree(o,bs,info,q,fb,sp){webMark(bs,fb,sp);run.ok++;run.streak++;run.charge=Math.min(chMax(),run.charge+1);run.web--;S.gold+=5;run.earned+=5;sfx('ok');
var msg=run.web>0?'Tu déchires un fil de la toile ! Encore <b>'+run.web+'</b> question à réussir.':'Tu te libères de la toile ! Le combat reprend.';
if(run.web===0)setTimeout(function(){fl.push({t:'LIBÉRÉ !',x:50,y:60,c:'#80ff9a',life:60})},300);
info.innerHTML+='<hr><span class="gold">Bonne réponse ! +5 or</span><br>🕸 '+msg+'<br><span class="dim">'+esc(q.e)+'</span>';
save();hud(prog());webNext()}
var oans11=answer;
answer=function(o,bs,info,q,fb,sp){if(spOn()){if(run.web>0){if(o.c)return webFree(o,bs,info,q,fb,sp)}else if(!o.c)return webThrow(o,bs,info,q,fb,sp)}return oans11(o,bs,info,q,fb,sp)};
var oask11=ask;
ask=function(){oask11();if(!run||run.boss)return;if(!(run.en&&run.en.kind==='spider')){run.web=0;return}
var ch=scr.children,info=ch[0],i;if(!info)return;
if(run.web>0){for(i=0;i<ch.length;i++){if(ch[i].innerHTML&&ch[i].innerHTML.indexOf('SORT ÉLÉMENTAIRE')>=0){ch[i].remove();break}}
info.innerHTML='<b style="color:#e8f0ff">🕸 Paralysé !</b> Réponds juste à <b>'+run.web+'</b> question'+(run.web>1?'s':'')+' pour te libérer.<br>'+info.innerHTML}
else info.innerHTML+='<div class="dim">🕸 Attention : une erreur et la toile te paralyse !</div>'};
var opg11=prog;prog=function(){return opg11()+(run&&run.web>0?' · 🕸×'+run.web:'')};
var obi11=bossIntro;bossIntro=function(){if(run)run.web=0;webT=0;obi11()};
var ohs11=heroState;
heroState=function(){var o=ohs11();if(run&&run.web>0&&mode==='quiz'&&o.pose==='ready'){o.pose='tired';o.glow=false}return o};
var odh11=drawHero;
drawHero=function(c,x,y,sc,st){odh11(c,x,y,sc,st);if(typeof run!=='undefined'&&run&&run.web>0&&mode==='quiz'&&sc===2){c.save();c.globalAlpha=.8;c.strokeStyle='#f2f6ff';c.lineWidth=1.5;webShape(c,x+44,y+60,36);c.restore()}};
var BRD=null,brdNext=300,brdT=0,BIRD=[[[0,0],[1,1],[2,2],[3,1],[4,0]],[[0,2],[1,1],[2,0],[3,1],[4,2]]],BAT=[[[0,0],[1,0],[2,1],[3,0],[4,0],[5,1],[6,0],[7,0]],[[0,2],[1,1],[2,1],[3,0],[4,0],[5,1],[6,1],[7,2]]];
function drawBirds(th){brdT++;var night=th==='night',col,i,f,bx,by,sh,dir,pts,j;
if(!BRD&&brdT>=brdNext){BRD={x:Math.random()<.5?-30:350,y:14+Math.random()*44,n:night?2+Math.floor(Math.random()*2):1+Math.floor(Math.random()*4)};BRD.v=(BRD.x<0?1:-1)*(.5+Math.random()*.5)}
if(BRD){BRD.x+=BRD.v;dir=BRD.v>0?1:-1;col=night?'#05050f':th==='evening'?'#3a1e3c':th==='morning'?'#46386a':'#26305a';pts=night?BAT:BIRD;
for(i=0;i<BRD.n;i++){f=Math.floor((brdT+i*5)/(night?5:7))%2;bx=Math.round(BRD.x-dir*i*10);by=Math.round(BRD.y+i*3+Math.sin((brdT+i*7)/18)*2);
for(j=0;j<pts[f].length;j++)R(cx,bx+pts[f][j][0]*(night?2:1.5)|0,by+pts[f][j][1],night?2:2,1,col)}
if(BRD.x<-60||BRD.x>380){BRD=null;brdNext=brdT+60*(18+Math.floor(Math.random()*25))}}
if(night){for(i=0;i<7;i++){sh=Math.sin(brdT/22+i*2.1);if(sh>.2){cx.globalAlpha=Math.min(1,(sh-.2)*1.4);R(cx,Math.round((i*47+30)%310+Math.sin(brdT/50+i)*8),Math.round(138+i*5+Math.cos(brdT/40+i*3)*3),2,2,'#fff8a0');cx.globalAlpha=1}}}}
var odb11=drawBG;
drawBG=function(th){odb11(th);drawBirds(th)};
