/* v1.49.31 : statistiques de TOUS les joueurs hebergees sur Supabase (plus de base locale). Les evenements de jeu partent en ligne par lots (file d'attente locale si hors connexion) ; l'ecran admin (code STATS, ou 7 appuis sur le numero de version) lit tout depuis Supabase avec une cle admin. Au premier lancement de cette version, les anciens joueurs et anciennes statistiques locales sont supprimes. */
(function(){
var SB='https://ztdafcbyluknmzzxdvvp.supabase.co',SBK='sb_publishable_26W8FjkRJIDR5Wk6IgOZgg_eE9EFr6V',OBK='qsv_outbox',RST='qsv_reset_v2',ob=[],bank='?',qAt=0,taps=[],seenQ={},cnt=0,sending=false,ft=0,lastEv=[],lastQt={};
function LS(){try{return window.localStorage||null}catch(e){return null}}
function hash(s){var h=5381,i;s=String(s);for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
/* ---------- nettoyage unique : anciens joueurs, anciennes sauvegardes de joueurs et anciennes bases de statistiques ---------- */
function purge(){var l=LS(),del=[],i,k,idb=window.indexedDB;if(!l||l.getItem(RST))return;
try{for(i=0;i<l.length;i++){k=l.key(i);if(/^(qsv_profiles$|qsv_save_v1:|qsv_rev:|qsv_ev:)/.test(k))del.push(k)}del.forEach(function(x){l.removeItem(x)});l.setItem(RST,'1')}catch(e){return}
try{window.sessionStorage.clear()}catch(e){}
var done=function(n){if(n||del.length){try{window.location.reload()}catch(e){}}};
try{if(idb&&idb.databases){idb.databases().then(function(L){var n=0;(L||[]).forEach(function(d){if(/^qsv_stats/.test(d.name)){n++;try{idb.deleteDatabase(d.name)}catch(e){}}});done(n)},function(){done(0)})}else if(idb){idb.deleteDatabase('qsv_stats');done(0)}else done(0)}catch(e){done(0)}}
purge();
/* ---------- file d'attente et envoi ---------- */
try{var l0=LS();if(l0)ob=JSON.parse(l0.getItem(OBK)||'[]');if(!Array.isArray(ob))ob=[]}catch(e){ob=[]}
function persist(){var l=LS();if(l)try{l.setItem(OBK,JSON.stringify(ob))}catch(e){}}
function dev(){var l=LS(),d=l&&l.getItem('qsv_device');if(!d){d=Math.random().toString(36).slice(2,10);if(l)try{l.setItem('qsv_device',d)}catch(e){}}return d||'device'}
function plName(){try{var p=window.QPROF&&window.QPROF.current&&window.QPROF.current();return String((p&&p.name)||'invité').slice(0,24)}catch(e){return 'invité'}}
function rpc(fn,args,keep){if(typeof window.fetch!=='function')return Promise.reject('Réseau indisponible.');
return window.fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'apikey':SBK,'Content-Type':'application/json'},body:JSON.stringify(args),keepalive:!!keep}).then(function(r){return r.json().then(function(j){return r.ok?j:Promise.reject('Erreur du serveur ('+r.status+').')},function(){return Promise.reject('Réponse illisible.')})},function(){return Promise.reject('Pas de connexion.')})}
function sched(ms){if(ft)return;ft=setTimeout(function(){ft=0;flush()},ms||1500)}
var cur=null;
function flush(keep){persist();if(sending)return cur;if(!ob.length||typeof window.fetch!=='function')return Promise.resolve(false);
var batch=ob.slice(0,200),ids={};batch.forEach(function(x){ids[x.eid]=1});sending=true;
cur=rpc('qsv_log',{p_dev:dev(),p_events:batch},keep).then(function(r){sending=false;if(r&&(r.ok||r.err==='bad_request')){ob=ob.filter(function(x){return !ids[x.eid]});persist();if(ob.length)return flush();return true}sched(30000);return false},function(){sending=false;sched(30000);return false});return cur}
function log(e){var k=e.k,t=Date.now(),d={},x;for(x in e)if(x!=='k'&&x!=='t')d[x]=e[x];
ob.push({eid:dev()+':'+t.toString(36)+(cnt++).toString(36),pl:plName(),t:t,k:k,d:d});if(ob.length>3000)ob.splice(0,ob.length-3000);sched()}
function saveQt(id,t){log({k:'qt',id:id,tx:String(t).slice(0,120)})}
function all(cb){var ev=[],qt={};ob.forEach(function(x){if(x.k==='qt')qt[x.d.id]=x.d.tx;else{var o={k:x.k,t:x.t,pl:x.pl},y;for(y in x.d)o[y]=x.d[y];ev.push(o)}});cb(ev,qt)}
function dk(t){var d=new Date(t);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function agg(ev,now){var A={runs:0,wins:0,ends:0,ab:0,ok:0,ko:0,ms:0,msN:0,enemies:0,spells:0,flees:0,days:{},th:{},en:{},q:{},qs:0},i;
ev.forEach(function(e){var k=e.k,o;
if(k==='run'){A.runs++;o=A.th[e.th]=A.th[e.th]||{runs:0,ok:0,ko:0};o.runs++;A.days[dk(e.t)]=(A.days[dk(e.t)]||0)+1}
else if(k==='q'){A.qs++}
else if(k==='a'){o=A.th[e.th]=A.th[e.th]||{runs:0,ok:0,ko:0};e.ok?(A.ok++,o.ok++):(A.ko++,o.ko++);
o=A.en[e.en]=A.en[e.en]||{n:0,q:0,ok:0};o.q++;if(e.ok)o.ok++;
o=A.q[e.qid]=A.q[e.qid]||{n:0,ok:0};o.n++;if(e.ok)o.ok++;
if(e.ms>0&&e.ms<120000){A.ms+=e.ms;A.msN++}}
else if(k==='en'){A.enemies++;o=A.en[e.en]=A.en[e.en]||{n:0,q:0,ok:0};o.n++}
else if(k==='sp'){A.spells++}else if(k==='fl'){A.flees++}
else if(k==='end'){A.ends++;if(e.win)A.wins++}else if(k==='ab'){A.ab++}});
A.perEnemy=A.enemies?(A.ok+A.ko)/A.enemies:0;A.rate=(A.ok+A.ko)?A.ok/(A.ok+A.ko):0;A.avgMs=A.msN?A.ms/A.msN:0;A.distinct=Object.keys(A.q).length;
A.last=[];for(i=13;i>=0;i--){var d=new Date((now||Date.now())-i*86400000);A.last.push({k:dk(d.getTime()),d:d.getDate(),n:A.days[dk(d.getTime())]||0})}
return A}
function players(ev){var m={},out=[],k;ev.forEach(function(e){var n=e.pl||'invité',o=m[n]=m[n]||{name:n,runs:0,ends:0,wins:0,ok:0,ko:0};if(e.k==='run')o.runs++;else if(e.k==='end'){o.ends++;if(e.win)o.wins++}else if(e.k==='a'){e.ok?o.ok++:o.ko++}});
for(k in m)out.push(m[k]);return out.sort(function(a,b){return b.runs-a.runs||(a.name<b.name?-1:1)})}
/* ---------- collecte : on enveloppe les fonctions du jeu sans jamais les casser ---------- */
function rid(){if(typeof run==='undefined'||!run)return null;if(!run.__sid){run.__sid=Date.now().toString(36)+Math.random().toString(36).slice(2,6);run.__st={q:0,ok:0,ko:0,en:0,t0:Date.now()};log({k:'run',rid:run.__sid,th:bank,hero:(typeof S!=='undefined'&&S.hero)||'paladin',inf:(typeof S!=='undefined'&&S.infB)?1:0})}return run.__sid}
function enName(){return run.boss?'dragon':((run.en&&run.en.kind)||(typeof kind!=='undefined'?kind:'?'))}
if(typeof pickBank==='function'){var opb=pickBank;pickBank=function(k){try{bank=String(k)}catch(e){}return opb.apply(this,arguments)}}
if(typeof ask==='function'){var oask=ask;ask=function(){var r=oask.apply(this,arguments);try{var id=rid(),q=id&&QUESTIONS[run.order[run.i]];if(q&&typeof q.q==='string'){var qid=hash(q.q);qAt=performance.now();log({k:'q',rid:id,qid:qid,th:bank,en:enName()});if(!seenQ[qid]){seenQ[qid]=1;saveQt(qid,q.q)}}}catch(e){}return r}}
if(typeof spawn==='function'){var osp=spawn;spawn=function(){var r=osp.apply(this,arguments);try{if(run&&run.en){var id=rid();log({k:'en',rid:id,en:run.en.kind});run.__st.en++}}catch(e){}return r}}
if(typeof bossIntro==='function'){var obi=bossIntro;bossIntro=function(){var r=obi.apply(this,arguments);try{var id=rid();log({k:'en',rid:id,en:'dragon',boss:1});run.__st.en++}catch(e){}return r}}
if(typeof answer==='function'){var oans=answer;answer=function(o,bs,info,q){try{var id=rid();if(id&&o&&q&&typeof q.q==='string'){var ok=o.c?1:0;run.__st.q++;ok?run.__st.ok++:run.__st.ko++;log({k:'a',rid:id,qid:hash(q.q),th:bank,en:enName(),ok:ok,ms:Math.round(performance.now()-qAt)})}}catch(e){}return oans.apply(this,arguments)}}
if(typeof castSpell==='function'){var ocs=castSpell;castSpell=function(){try{var id=rid();if(id)log({k:'sp',rid:id,boss:run.boss?1:0})}catch(e){}return ocs.apply(this,arguments)}}
if(typeof flee==='function'){var ofl=flee;flee=function(){try{var id=rid();if(id)log({k:'fl',rid:id})}catch(e){}return ofl.apply(this,arguments)}}
if(typeof end==='function'){var oe=end;end=function(){try{if(run&&run.__sid&&!run.__ended){run.__ended=1;var s=run.__st;log({k:'end',rid:run.__sid,win:run.hp>0?1:0,ok:run.ok||0,q:s.q,en:s.en,hp:Math.max(run.hp,0),boss:run.bossDone?1:0,sp:run.specials||0,ms:Date.now()-s.t0,gold:run.earned||0});flush()}}catch(e){}return oe.apply(this,arguments)}}
if(typeof abandonRun==='function'){var oab=abandonRun;abandonRun=function(){try{var r=run;if(r&&r.__sid&&!r.__ended){r.__ended=1;log({k:'ab',rid:r.__sid,q:r.__st.q,en:r.__st.en});flush()}}catch(e){}return oab.apply(this,arguments)}}
/* ---------- mode admin cache (donnees lues sur Supabase) ---------- */
function mkc(w,h){var c=document.createElement('canvas'),g;c.width=w;c.height=h;c.className='art';c.style.imageRendering='pixelated';g=c.getContext('2d');g.fillStyle='#10142a';g.fillRect(0,0,w,h);return c}
function cut(s,n){s=String(s);return s.length>n?s.slice(0,n-1)+'…':s}
function hbars(rows,lw,col){var rh=16,h=rows.length*rh+8,c=mkc(320,Math.max(h,24)),g=c.getContext('2d'),bx=lw+4,bw=316-bx-62,w;g.font='bold 8px sans-serif';g.textBaseline='middle';
if(!rows.length){g.fillStyle='#9aa6c4';g.fillText('Pas encore de données',8,12);return c}
rows.forEach(function(r,i){var y=4+i*rh;g.fillStyle='#e4f0ff';g.textAlign='left';g.fillText(cut(r.l,Math.floor(lw/4.4)),4,y+rh/2);g.fillStyle='#252c4c';g.fillRect(bx,y+3,bw,rh-7);w=Math.round(bw*Math.max(0,Math.min(1,r.v/(r.max||100))));g.fillStyle=r.c||col;g.fillRect(bx,y+3,w,rh-7);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(bx,y+3,w,1);g.fillStyle='#ffd24a';g.textAlign='left';g.fillText(r.t,bx+bw+4,y+rh/2)});return c}
function vbars(list,col){var c=mkc(320,110),g=c.getContext('2d'),mx=1,bw=20,x,h,y;list.forEach(function(d){if(d.n>mx)mx=d.n});g.font='bold 8px sans-serif';g.textAlign='center';
list.forEach(function(d,i){x=8+i*22;h=Math.round(70*d.n/mx);y=86-h;g.fillStyle='#252c4c';g.fillRect(x,16,bw-4,70);g.fillStyle=col;g.fillRect(x,y,bw-4,h);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,y,bw-4,h?1:0);g.fillStyle='#ffd24a';g.fillText(d.n?d.n:'',x+8,y-6<10?10:y-6);g.fillStyle='#9aa6c4';g.fillText(d.d,x+8,98)});return c}
function pct(v){return Math.round(v*100)+'%'}
function css(){if(document.getElementById('qstcss'))return;var s=document.createElement('style');s.id='qstcss';s.textContent='.sg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.sc{background:#10142a;border:1px solid #2a3148;border-radius:10px;padding:8px 10px}.sc b{display:block;font-size:20px;color:#ffd24a}.sc span{font-size:12px;color:#9aa6c4}';document.head.appendChild(s)}
function render(A,qt,R){css();var els=[],o,rows;
els.push(box('<h2>📊 Statistiques de tous les joueurs</h2><div class="dim">Mode admin caché. Données hébergées sur Supabase : tous les joueurs, tous les appareils ('+lastEv.length+' événements chargés).</div>'));
els.push(box('<b>Vue d’ensemble</b><div class="sg">'+[[A.runs,'parties lancées'],[A.ends?pct(A.wins/A.ends):'—','victoires ('+A.wins+'/'+A.ends+')'],[A.ok+A.ko,'réponses données'],[pct(A.rate),'bonnes réponses'],[A.enemies,'ennemis rencontrés'],[A.enemies?A.perEnemy.toFixed(1):'—','questions par ennemi'],[A.avgMs?(A.avgMs/1000).toFixed(1)+' s':'—','temps moyen par réponse'],[R.length,'joueurs différents']].map(function(x){return '<div class="sc"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div>'));
var mxp=1;R.forEach(function(r){if(r.runs>mxp)mxp=r.runs});
rows=R.slice(0,12).map(function(r){var n=r.ok+r.ko;return{l:r.name,v:r.runs,max:mxp,t:r.runs+' p. · '+(n?Math.round(r.ok/n*100):0)+'%',c:'#4f8cff'}});
o=box('<b>Parties par joueur</b><div class="dim">Parties lancées · % de bonnes réponses (12 premiers)</div>');o.appendChild(hbars(rows,70,'#4f8cff'));els.push(o);
o=box('<b>Parties lancées, 14 derniers jours</b>');o.appendChild(vbars(A.last,'#4f8cff'));els.push(o);
rows=Object.keys(A.th).map(function(k){var t=A.th[k],n=t.ok+t.ko;return{l:k,v:n?t.ok/n*100:0,t:(n?Math.round(t.ok/n*100):0)+'% · '+t.runs+' p.',c:'#4fd08c'}}).sort(function(a,b){return b.v-a.v});
o=box('<b>Réussite par quiz (thème choisi)</b><div class="dim">% de bonnes réponses · nombre de parties</div>');o.appendChild(hbars(rows,70,'#4fd08c'));els.push(o);
rows=Object.keys(A.en).map(function(k){var e=A.en[k];return{l:k,v:e.q?e.ok/e.q*100:0,t:(e.q?Math.round(e.ok/e.q*100):0)+'% · '+e.n+' ×',c:'#ff8a7a'}}).sort(function(a,b){return b.v-a.v});
o=box('<b>Par ennemi : réussite aux questions</b><div class="dim">% de bonnes réponses · nombre d’apparitions</div>');o.appendChild(hbars(rows,70,'#ff8a7a'));els.push(o);
rows=Object.keys(A.q).filter(function(k){return A.q[k].n>=2}).map(function(k){var q=A.q[k];return{l:qt[k]||k,v:(1-q.ok/q.n)*100,t:Math.round((1-q.ok/q.n)*100)+'% · '+q.n,c:'#e8a030'}}).sort(function(a,b){return b.v-a.v}).slice(0,8);
o=box('<b>Questions les plus ratées</b><div class="dim">% d’échecs · fois posée (2 minimum)</div>');o.appendChild(hbars(rows,150,'#e8a030'));els.push(o);
rows=Object.keys(A.q).map(function(k){return{l:qt[k]||k,v:A.q[k].n,t:A.q[k].n+' ×',c:'#a07aff'}}).sort(function(a,b){return b.v-a.v}).slice(0,8);var mxq=rows.length?rows[0].v:1;rows.forEach(function(r){r.max=mxq});
o=box('<b>Questions les plus posées</b>');o.appendChild(hbars(rows,150,'#a07aff'));els.push(o);
els.push(btn('🔄 Actualiser',openAdmin,'menu'));
els.push(btn('⬇ Exporter les données (JSON)',exportJson,'menu'));
els.push(btn('🗑 Effacer toutes les statistiques (tous les joueurs)',clearAll,'menu'));
els.push(btn('◀ Menu principal',function(){title()},'menu'));
set.apply(null,els)}
function msg(t){set(box('<h2>📊 Statistiques</h2><div class="dim">'+t+'</div>'),btn('🔄 Réessayer',openAdmin,'menu'),btn('◀ Menu principal',function(){title()},'menu'))}
function adminKey(){try{return window.sessionStorage.getItem('qsv_adm')}catch(e){return null}}
function setKey(k){try{if(k)window.sessionStorage.setItem('qsv_adm',k);else window.sessionStorage.removeItem('qsv_adm')}catch(e){}}
function openAdmin(){try{mode='title';hud()}catch(e){}
var key=adminKey()||(window.prompt?window.prompt('Clé admin des statistiques :'):null);
if(!key){msg('Clé admin non saisie.');return Promise.resolve()}
key=String(key).trim();msg('Chargement depuis Supabase…');
return rpc('qsv_admin_events',{p_key:key,p_limit:30000}).then(function(r){
if(!r||!r.ok){setKey(null);msg(r&&r.err==='bad_key'?'Clé admin incorrecte.':'Erreur du serveur.');return}
setKey(key);lastEv=r.events||[];lastQt=r.qt||{};
try{render(agg(lastEv,Date.now()),lastQt,players(lastEv))}catch(e){msg('Erreur d’affichage : '+e.message)}},function(e){msg(String(e)+' Les statistiques se lisent en ligne.')})}
function exportJson(){try{var b=new Blob([JSON.stringify({exported:new Date().toISOString(),version:self.APP_VERSION,events:lastEv,questions:lastQt})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='quete-savoir-stats.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}catch(e){}}
function clearAll(){if(!window.confirm('Effacer définitivement les statistiques de TOUS les joueurs sur Supabase ?'))return Promise.resolve();return rpc('qsv_admin_clear',{p_key:adminKey()||''}).then(function(r){if(r&&r.ok)return openAdmin();msg('Effacement refusé.')},function(e){msg(String(e))})}
if(typeof redeemCode==='function'){var orc=redeemCode;redeemCode=function(raw){var c=String(raw||'').trim().toUpperCase().split(' ').join('');if(c==='STATS'){setTimeout(openAdmin,400);return{ok:true,m:'📊 Mode admin des statistiques : ouverture…'}}return orc.apply(this,arguments)}}
document.addEventListener('click',function(e){try{var t=e.target,now=Date.now();if(t&&t.closest&&t.closest('#hud')&&/^v\d+\.\d+\.\d+/.test((t.textContent||'').trim())){taps=taps.filter(function(x){return now-x<4000});taps.push(now);if(taps.length>=7){taps=[];openAdmin()}}}catch(err){}},true);
window.addEventListener('pagehide',function(){flush(true)});document.addEventListener('visibilitychange',function(){if(document.hidden)flush(true)});
window.addEventListener('online',function(){flush()});
if(ob.length)sched(3000);
window.QSTATS={agg:agg,hash:hash,open:openAdmin,all:all,log:log,flush:flush,players:players};
})();
