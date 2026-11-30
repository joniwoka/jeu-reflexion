/* v1.42.0 : sons plus puissants : coups d'epee, blessures, impact du contre, parade, sorts elementaires (feu, glace, terre, eclair) */
(function(){
var osfx=sfx,SHC=null,BUS=null;
function sc(){var n=1024,c=new Float32Array(n),i,x;for(i=0;i<n;i++){x=i*2/n-1;c[i]=Math.tanh(x*1.6)}return c}
function bus(){if(BUS&&BUS.ctx===AC)return BUS.i;var i=AC.createGain(),ws=AC.createWaveShaper(),og=AC.createGain();i.gain.value=2.4;ws.curve=sc();og.gain.value=.9;i.connect(ws);ws.connect(og);og.connect(AC.destination);BUS={ctx:AC,i:i};return i}
var LV=1;
function OUT(g,wet){if(LV!==1){var m=AC.createGain();m.gain.value=LV;g.connect(m);m.connect(bus())}else g.connect(bus());if(wet&&typeof rev!=='undefined'&&rev)g.connect(rev)}
function shp(){if(SHC)return SHC;var n=1024,c=new Float32Array(n),i,x;for(i=0;i<n;i++){x=i*2/n-1;c[i]=Math.tanh(x*3.2)}return SHC=c}
function T1(type,f0,f1,t,d,v,wet,dist,a){var o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(a||.006));g.gain.exponentialRampToValueAtTime(.0001,t+d);
if(dist){var w=AC.createWaveShaper();w.curve=shp();o.connect(w);w.connect(g)}else o.connect(g);OUT(g,wet||0);o.start(t);o.stop(t+d+.05)}
function NZ(t,type,f0,f1,d,v,wet,a){var s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;s.loop=true;fl.type=type;fl.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)fl.frequency.exponentialRampToValueAtTime(f1,t+d);
if(type==='bandpass')fl.Q.value=1.2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(a||.008));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);OUT(g,wet||0);s.start(t);s.stop(t+d+.05)}
function SW(t,d,f0,f1,v){var o=AC.createOscillator(),o2=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o2.type='square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);o2.frequency.setValueAtTime(f0*1.01,t);o2.frequency.exponentialRampToValueAtTime(f1*1.01,t+d);
lp.type='lowpass';lp.Q.value=3;lp.frequency.setValueAtTime(400,t);lp.frequency.exponentialRampToValueAtTime(5000,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.9);g.gain.exponentialRampToValueAtTime(.0001,t+d+.08);
o.connect(lp);o2.connect(lp);lp.connect(g);OUT(g,.4);o.start(t);o.stop(t+d+.1);o2.start(t);o2.stop(t+d+.1)}
function impact(t,p){p=p||1;
T1('sine',300,52,t,.3,1,0);T1('triangle',620,120,t,.22,.8*p,0,true);T1('sine',96,34,t,.55,.9*p,.2);
NZ(t,'lowpass',1800,220,.26,1*p,.3);NZ(t,'highpass',2600,2600,.05,.55,0);NZ(t+.01,'bandpass',700,260,.5,.5*p,.7)}
function clang(t){LV=1.25;try{clang2(t)}finally{LV=1}}
function clang2(t){NZ(t,'bandpass',3600,2400,.16,.55,.3);T1('triangle',340,120,t,.14,.7,0,true);
[[1180,.4],[1760,.34],[2490,.3],[3320,.26]].forEach(function(p){T1('sine',p[0],0,t,p[1],.22,.5)});impact(t,.5)}
function swellUp(t,d){SW(t,d,150,1500,.5);T1('sine',110,360,t,d,.4,.2);NZ(t,'bandpass',300,3500,d,.35,.5,d*.8)}
function finale(t){INST.brass(48,t,.9,1);INST.brass(55,t,.9,1);INST.horn(60,t,1,1)}
function fireFx(t){NZ(t+.15,'bandpass',400,2600,.7,.7,.3,.4);T1('sawtooth',72,44,t+.3,1.1,.5,.2,true);
for(var i=0;i<16;i++)NZ(t+.55+Math.random()*.9,'highpass',3500+Math.random()*2500,0,.03+Math.random()*.03,.3,.1,.002)}
function iceFx(t){[1568,1976,2349,2637,3136,3951].forEach(function(f,i){T1('sine',f,0,t+.08+i*.09,.55,.2,.6);T1('triangle',f*2,0,t+.08+i*.09,.3,.07,.6)});
[.72,.77,.83].forEach(function(o){NZ(t+o,'highpass',5000,5000,.06,.6,.2,.002)});
NZ(t+.8,'highpass',6500,6500,.55,.55,.5,.002);[3136,4186,5274].forEach(function(f,i){T1('sine',f,0,t+.8+i*.03,.6,.18,.7)})}
function earthFx(t){NZ(t+.05,'lowpass',240,110,1.5,.9,.2,.4);T1('sawtooth',56,38,t+.1,1.4,.5,.1,true);
[.55,.65,.72,.78].forEach(function(o,i){T1('sine',170-i*15,60,t+o,.18,.8,.1);NZ(t+o,'lowpass',950,300,.14,.7,.1,.002)})}
function boltFx(t){var o=AC.createOscillator(),g=AC.createGain(),i,w=AC.createWaveShaper();o.type='square';w.curve=shp();g.gain.setValueAtTime(.0001,t+.3);g.gain.exponentialRampToValueAtTime(.35,t+.34);g.gain.setValueAtTime(.35,t+.74);g.gain.exponentialRampToValueAtTime(.0001,t+.9);
for(i=0;i<22;i++)o.frequency.setValueAtTime(600+Math.random()*3400,t+.3+i*.027);o.connect(w);w.connect(g);OUT(g,.2);o.start(t+.3);o.stop(t+.95);
T1('sawtooth',5200,180,t+.72,.2,.7,.2,true);NZ(t+.72,'highpass',4000,4000,.08,.7,.1,.002);NZ(t+.82,'lowpass',520,90,1.3,.9,.5,.01)}
function riser(t,d){SW(t,d,90,1800,.8);SW(t+.05,d-.05,180,3600,.45);T1('sine',80,420,t,d,.55,.3);NZ(t,'bandpass',200,5200,d,.55,.5,d*.85);
[0,.18,.33,.45,.55,.63,.7,.75].forEach(function(o,i){T1('sine',72,45,t+.05+o,.15,.55+i*.07,.1)})}
function boom(t){T1('sine',72,22,t,1.5,1.3,.4);T1('sine',150,40,t,.6,.9,.3);T1('triangle',420,70,t,.35,.8,.2,true);NZ(t,'lowpass',1100,60,1.4,1.1,.6);NZ(t,'highpass',3200,3200,.7,.6,.5);NZ(t+.02,'bandpass',900,200,.9,.7,.7);
[110,130.8,164.8,220,261.6,329.6].forEach(function(f){T1('sawtooth',f,0,t+.03,1.8,.2,.6,true,.04);T1('sawtooth',f*1.006,0,t+.03,1.8,.12,.6,true,.04)})}
function special(t,el){LV=.62;try{special2(t,el)}finally{LV=1}}
function special2(t,el){riser(t,.78);var tH=t+.8;boom(tH);impact(tH,1.8);finale(tH);
if(el==='fire')fireFx(t);else if(el==='ice')iceFx(t);else if(el==='earth')earthFx(t);else boltFx(t);
[60,64,67,72,76,79,84,88].forEach(function(n,i){INST.piano(n,t+i*.06,.4,.5)});
NZ(tH+.05,'highpass',4500,4500,1.6,.5,.8,.01)}
function slash(t){NZ(t,'bandpass',700,5200,.2,.8,.2,.03);NZ(t+.02,'highpass',3000,6000,.15,.5,.1,.02);T1('sawtooth',900,3200,t,.16,.25,.1,false,.03)}
function swordHit(t){T1('triangle',2400,0,t,.22,.5,.4);T1('sine',3600,0,t,.16,.3,.4);NZ(t,'highpass',3000,3000,.06,.8,.1,.001);impact(t,.8)}
function wound(t){T1('sawtooth',320,90,t,.32,.7,.2,true,.01);T1('sine',200,48,t,.3,1,.1);NZ(t,'lowpass',1500,200,.24,1,.2);NZ(t,'bandpass',500,250,.3,.8,.2);NZ(t,'highpass',2800,2800,.04,.6,.1,.001)}
function atkWhoosh(t){NZ(t,'bandpass',300,2200,.22,.7,.2,.05);T1('sawtooth',160,420,t,.2,.25,.1,false,.05)}
function combat(){return(typeof mode!=='undefined')&&(mode==='intro'||(mode==='quiz'&&typeof run!=='undefined'&&run))}
function sword(t){LV=1.2;try{slash(t);swordHit(t+.24)}finally{LV=1}}
function hurt(t){LV=1.4;try{atkWhoosh(t);wound(t+.26)}finally{LV=1}}
function elNow(){var e=(typeof mode!=='undefined'&&mode==='intro'&&typeof IN!=='undefined'&&IN)?IN.el:(typeof spEl!=='undefined'?spEl:null);return e||['fire','ice','earth','bolt'][Math.floor(Math.random()*4)]}
function hit(t){LV=1.7;try{impact(t,1.3)}finally{LV=1}}
window.sfxImpact=function(){if(!S.music)return;try{ensure();hit(AC.currentTime)}catch(e){}};
window.sfxTest={special:special,impact:hit,clang:clang,sword:sword,hurt:hurt};
sfx=function(k){if(!S.music)return osfx(k);
if(k==='special'){try{ensure();special(AC.currentTime,elNow());return}catch(e){return osfx(k)}}
if(k==='ok'&&combat()){osfx(k);try{ensure();sword(AC.currentTime)}catch(e){}return}
if(k==='ko'&&combat()){osfx(k);try{ensure();hurt(AC.currentTime)}catch(e){}return}
if(k==='block'){try{ensure();clang(AC.currentTime);return}catch(e){return osfx(k)}}
if(k==='charge'){osfx(k);try{ensure();swellUp(AC.currentTime,.5)}catch(e){}return}
return osfx(k)};
})();
