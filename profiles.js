/* v1.49.29 : profils joueurs (pseudo + mot de passe de 8 caracteres) integres au menu d'accueil, avec sauvegarde en ligne facultative (Supabase). Chaque profil a sa propre sauvegarde et ses propres statistiques ; un nouveau joueur demarre toujours a zero. Charge AVANT game.js : la cle de sauvegarde est redirigee vers le profil choisi. En ligne, seul un secret derive du mot de passe (SHA-256) est envoye, jamais le mot de passe. */
(function(){
var KEY='qsv_save_v1',PK='qsv_profiles',SS='qsv_session',SEC='qsv_sec',PWL=8,SB='https://ztdafcbyluknmzzxdvvp.supabase.co',SBK='sb_publishable_26W8FjkRJIDR5Wk6IgOZgg_eE9EFr6V',ls=window.localStorage,og=Storage.prototype.getItem,os=Storage.prototype.setItem,orm=Storage.prototype.removeItem;
function rd(){try{var v=JSON.parse(og.call(ls,PK)||'null');if(v&&Array.isArray(v.list))return v}catch(e){}return{list:[]}}
function wr(){os.call(ls,PK,JSON.stringify(P))}
var P=rd(),cur='guest',me=null,sid=null,sec=null,frozen=false,busy=false,dirty=false,tm=0;
try{sid=window.sessionStorage.getItem(SS);sec=window.sessionStorage.getItem(SEC)}catch(e){}
me=P.list.filter(function(p){return p.id===sid})[0]||null;
if(me)cur=me.id;
function mk(k){return k===KEY?KEY+':'+cur:k}
function revKey(id){return 'qsv_rev:'+id}
function getRev(id){return +og.call(ls,revKey(id))||0}
function setRev(id,v){os.call(ls,revKey(id),String(v))}
function touch(){if(me&&me.online&&sec){setRev(me.id,Date.now());dirty=true;if(!tm)tm=setTimeout(function(){tm=0;syncNow()},20000)}}
Storage.prototype.getItem=function(k){return og.call(this,this===ls?mk(k):k)};
Storage.prototype.setItem=function(k,v){if(this===ls&&k===KEY){if(frozen)return;os.call(this,mk(k),v);touch();return}return os.call(this,k,v)};
Storage.prototype.removeItem=function(k){if(this===ls&&k===KEY&&frozen)return;return orm.call(this,this===ls?mk(k):k)};
function statsName(p){return(p&&p.legacy)?'qsv_stats':'qsv_stats_'+(p?p.id:cur)}
if(window.IDBFactory){var oo=IDBFactory.prototype.open;IDBFactory.prototype.open=function(n,v){if(n==='qsv_stats')n=me?statsName(me):'qsv_stats_'+cur;return oo.call(this,n,v)}}
function djb(s){var h=5381,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
function sha(s){return window.crypto&&window.crypto.subtle&&window.TextEncoder?window.crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(hex):Promise.resolve(null)}
function hp(pw,salt,mode){var s=salt+':'+pw;if(mode!=='d'&&window.crypto&&window.crypto.subtle&&window.TextEncoder)return sha(s).then(function(h){return 'h'+h});return Promise.resolve('d'+djb(s))}
function secretOf(name,pw){return sha('qsv-online:'+String(name).toLowerCase()+':'+pw)}
function keepSecret(s){try{if(s)window.sessionStorage.setItem(SEC,s);else window.sessionStorage.removeItem(SEC)}catch(e){}}
function find(id){return P.list.filter(function(p){return p.id===id})[0]||null}
function bad(m){return Promise.reject(m)}
function verify(id,pw){var p=find(id),L=String(pw||'').length;if(!p)return Promise.resolve(false);if(!p.h)return Promise.resolve(true);if(L<5||L>PWL)return Promise.resolve(false);return hp(pw,p.id,p.h.charAt(0)).then(function(h){return h===p.h})}
var PWM='Le mot de passe doit faire exactement '+PWL+' caractères.';
function create(name,pw){name=String(name||'').trim();
if(!/^[\p{L}\p{N} _-]{2,12}$/u.test(name))return bad('Pseudo : 2 à 12 caractères (lettres, chiffres, espace, - ou _).');
if(P.list.some(function(p){return p.name.toLowerCase()===name.toLowerCase()}))return bad('Ce pseudo existe déjà.');
if(P.list.length>=8)return bad('8 joueurs maximum.');
if(pw&&String(pw).length!==PWL)return bad(PWM);
var p={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:name,h:null,legacy:false,online:false,created:Date.now()};
return (pw?hp(pw,p.id).then(function(h){p.h=h}):Promise.resolve()).then(function(){P.list.push(p);wr();return p})}
/* ---------- en ligne ---------- */
var ERR={unknown_player:'Ce joueur n’existe pas en ligne.',bad_secret:'Ce pseudo existe déjà en ligne avec un autre mot de passe.',locked:'Trop d’essais : réessaie dans 15 minutes.',bad_request:'Pseudo ou mot de passe refusé par le serveur.',full:'Le serveur est plein.',too_big:'Sauvegarde trop volumineuse.',too_many:'Trop d’événements à envoyer.'};
function rpc(fn,args,keep){if(typeof window.fetch!=='function')return bad('Réseau indisponible.');
return window.fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'apikey':SBK,'Content-Type':'application/json'},body:JSON.stringify(args),keepalive:!!keep}).then(function(r){return r.json().then(function(j){return r.ok?j:bad('Erreur du serveur ('+r.status+').')},function(){return bad('Réponse illisible du serveur.')})},function(){return bad('Pas de connexion : réessaie en ligne.')})}
function must(r){return r&&r.ok?r:bad(ERR[r&&r.err]||'Erreur en ligne.')}
function deviceId(){var d=og.call(ls,'qsv_device');if(!d){d=Math.random().toString(36).slice(2,10);os.call(ls,'qsv_device',d)}return d}
function evBatch(p,cb){if(!window.QSTATS||!me||me.id!==p.id){cb([],0);return}
window.QSTATS.all(function(ev){var last=+og.call(ls,'qsv_ev:'+p.id)||0,dev=deviceId(),out=[],mx=last;
ev.filter(function(e){return typeof e.id==='number'&&e.id>last}).sort(function(a,b){return a.id-b.id}).slice(0,500).forEach(function(e){var d={},k;for(k in e)if(k!=='id'&&k!=='k'&&k!=='t')d[k]=e[k];out.push({eid:dev+':'+e.id,t:e.t,k:e.k,d:d});mx=Math.max(mx,e.id)});cb(out,mx)})}
function pushNow(p,s,keep){var raw=og.call(ls,KEY+':'+p.id),save=null;try{save=raw?JSON.parse(raw):null}catch(e){}
return new Promise(function(res){evBatch(p,function(a,m){res([a,m])})}).then(function(a){var rev=getRev(p.id);if(!rev){rev=Date.now();if(raw)setRev(p.id,rev)}
return rpc('qsv_push',{p_pseudo:p.name,p_secret:s,p_save:save,p_rev:rev,p_events:a[0]},keep).then(must).then(function(r){if(a[0].length)os.call(ls,'qsv_ev:'+p.id,String(a[1]));if(me&&me.id===p.id)dirty=false;return r})})}
function applyServer(p,r){var cp=me&&me.id===p.id;if(cp)frozen=true;os.call(ls,KEY+':'+p.id,JSON.stringify(r.save));setRev(p.id,+r.rev||0);if(cp)window.location.reload()}
function syncNow(){if(!me||!me.online||!sec||busy)return Promise.resolve(null);busy=true;var p=me,s=sec;
return rpc('qsv_pull',{p_pseudo:p.name,p_secret:s}).then(must).then(function(r){if(r.save&&(+r.rev||0)>getRev(p.id)){applyServer(p,r);return 'reload'}return pushNow(p,s).then(function(){return 'ok'})}).then(function(x){busy=false;return x},function(e){busy=false;SY.error=String(e);return null})}
function same(raw,o){function st(v){return v&&typeof v==='object'?Array.isArray(v)?'['+v.map(st).join(',')+']':'{'+Object.keys(v).sort().map(function(k){return JSON.stringify(k)+':'+st(v[k])}).join(',')+'}':JSON.stringify(v)}try{return st(JSON.parse(raw))===st(o)}catch(e){return false}}
function enableOnline(p,s){return rpc('qsv_register',{p_pseudo:p.name,p_secret:s}).then(function(r){return !r.ok&&r.err!=='pseudo_taken'?must(r):rpc('qsv_pull',{p_pseudo:p.name,p_secret:s})}).then(must).then(function(r){
var raw=og.call(ls,KEY+':'+p.id),useSrv=false;
if(r.save&&raw&&same(raw,r.save))r.save=null;
if(r.save)useSrv=!raw||window.confirm('Une sauvegarde en ligne existe déjà pour « '+p.name+' ».\n\nOK = utiliser la sauvegarde EN LIGNE (celle de cet appareil sera remplacée).\nAnnuler = garder celle de CET appareil (la sauvegarde en ligne sera écrasée).');
p.online=true;wr();if(me&&me.id===p.id){sec=s;keepSecret(s)}
if(useSrv){applyServer(p,r);return 'applied'}
if(raw)setRev(p.id,Date.now());
return pushNow(p,s).then(function(){return 'pushed'})})}
function wipeOnline(p,s,del){return rpc('qsv_wipe',{p_pseudo:p.name,p_secret:s,p_delete_account:!!del}).then(must)}
function disableOnline(p){p.online=false;wr();if(me&&me.id===p.id){sec=null;keepSecret(null)}}
function setPw(id,oldPw,newPw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,oldPw).then(function(ok){if(!ok)return bad('Mot de passe actuel incorrect.');
if(newPw===null||newPw===''){if(p.online)return bad('Désactive d’abord la sauvegarde en ligne pour retirer le mot de passe.');p.h=null;wr();return p}
if(String(newPw).length!==PWL)return bad(PWM);
function go(s){return hp(newPw,p.id).then(function(h){p.h=h;wr();if(s&&me&&me.id===p.id){sec=s;keepSecret(s)}return p})}
if(!p.online)return go(null);
return Promise.all([secretOf(p.name,oldPw),secretOf(p.name,newPw)]).then(function(x){if(!x[0]||!x[1])return bad('Chiffrement indisponible sur cet appareil.');return rpc('qsv_change_secret',{p_pseudo:p.name,p_old:x[0],p_new:x[1]}).then(must).then(function(){return go(x[1])})})})}
function dropStats(p){try{if(window.indexedDB)window.indexedDB.deleteDatabase(statsName(p))}catch(e){}}
function clearLocal(p){orm.call(ls,KEY+':'+p.id);orm.call(ls,revKey(p.id));orm.call(ls,'qsv_ev:'+p.id)}
function remove(id,pw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,pw).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');
function go(){P.list=P.list.filter(function(x){return x.id!==id});wr();clearLocal(p);dropStats(p);try{if(window.sessionStorage.getItem(SS)===id)window.sessionStorage.removeItem(SS)}catch(e){}if(me&&me.id===id)frozen=true;return true}
if(!p.online)return go();return secretOf(p.name,pw).then(function(s){return wipeOnline(p,s,true)}).then(go)})}
function resetPlayer(id,pw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,pw).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');
function go(){clearLocal(p);dropStats(p);if(me&&me.id===id)frozen=true;return true}
if(!p.online)return go();return secretOf(p.name,pw).then(function(s){return wipeOnline(p,s,false)}).then(go)})}
function legacyExists(){return og.call(ls,KEY)!==null}
function importLegacy(id){var p=find(id),raw=og.call(ls,KEY);if(!p||raw===null)return bad('Aucune ancienne partie à reprendre.');os.call(ls,KEY+':'+id,raw);if(p.online)setRev(id,Date.now());if(me&&me.id===id)frozen=true;return Promise.resolve(true)}
function choose(p,s){try{window.sessionStorage.setItem(SS,p.id)}catch(e){}keepSecret(s||null);P.last=p.id;wr();try{orm.call(ls,KEY+':guest')}catch(e){}window.location.reload()}
function switchUser(){try{if(typeof save==='function')save()}catch(e){}try{window.sessionStorage.removeItem(SS)}catch(e){}keepSecret(null);window.location.reload()}
var SY={sync:syncNow,enable:enableOnline,disable:disableOnline,wipe:wipeOnline,error:null};
window.QSYNC=SY;
window.QPROF={list:function(){return P.list.slice()},current:function(){return me},create:create,verify:verify,setPw:setPw,remove:remove,resetPlayer:resetPlayer,importLegacy:importLegacy,legacyExists:legacyExists,choose:choose,switchUser:switchUser,secretOf:secretOf,hasGate:function(){return !me},_hash:hp};
if(me&&me.online&&sec)setTimeout(syncNow,3000);
try{document.addEventListener('visibilitychange',function(){if(document.hidden&&dirty&&me&&me.online&&sec)pushNow(me,sec,true).then(null,function(){})})}catch(e){}
/* ---------- interface dans le menu d'accueil du jeu (apres le chargement de tous les scripts) ---------- */
function css(){if(document.getElementById('qpcss'))return;var s=document.createElement('style');s.id='qpcss';s.textContent='.qpi{width:100%;font:inherit;color:#fff;background:#10142a;border:1px solid #3a4468;border-radius:10px;padding:12px;margin-top:6px}.qpl{display:block;margin-top:12px;color:#9aa6c4;font-size:13px}.qpm{margin-top:10px;color:#ff9a9a;min-height:20px}.qprow{display:flex;gap:8px}.qprow>button.win:first-child{flex:1;width:auto;min-height:60px}.qprow>button.win:last-child{flex:none;width:58px;text-align:center}.qprow>button.win:last-child::before{content:none}.qprow .cta .dim{color:#dbe8ff}button.win.qpnew{min-height:40px;font-size:13px;color:#9aa6c4;background:transparent;border-style:dashed;box-shadow:none}';document.head.appendChild(s)}
function mkEl(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function field(lab,type,max){var l=mkEl('label','qpl',lab),i=mkEl('input','qpi');i.type=type;i.maxLength=max||40;i.autocomplete='off';l.appendChild(i);return{l:l,i:i}}
function form(title,fields,okLabel,run,back,note){var b=box('<h2>'+title+'</h2>'+(note?'<div class="dim">'+note+'</div>':'')),m=mkEl('div','qpm'),ok;
fields.forEach(function(f){b.appendChild(f.l)});b.appendChild(m);
ok=btn(okLabel,function(){ok.disabled=true;m.textContent='';var go;try{go=run()}catch(e){go=Promise.reject(String(e))}Promise.resolve(go).then(null,function(e){m.textContent=String(e);setTimeout(function(){ok.disabled=false},900)})},'cta');
set(b,ok,btn('◀ Retour',back,'menu'));if(fields[0])setTimeout(function(){try{fields[0].i.focus()}catch(e){}},50)}
function pw8(l){return field(l||'Mot de passe ('+PWL+' caractères)','password',PWL)}
function listView(){var els=[box('<h2>👤 Qui joue ?</h2><div class="dim">'+(P.list.length?'Touche ton nom pour jouer. Chaque joueur a sa propre progression.':'Crée ton premier joueur pour commencer : il démarre une partie toute neuve.')+'</div>')];
P.list.forEach(function(p){var row=mkEl('div','qprow');row.appendChild(btn((p.h?'🔒 ':'')+esc(p.name)+(p.online?' ☁':'')+(P.last===p.id?' <span class="dim">· dernier</span>':''),function(){pick(p)},'cta'));row.appendChild(btn('⚙',function(){manage(p)},''));els.push(row)});
if(P.list.length<8)els.push(btn('➕ Nouveau joueur',createView,P.list.length?'menu qpnew':'cta'));
set.apply(null,els)}
function pick(p){if(!p.h){choose(p);return}var f=pw8();form('🔒 '+esc(p.name),[f],'Valider',function(){var pw=f.i.value;return verify(p.id,pw).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');return pw.length===PWL?secretOf(p.name,pw):null}).then(function(s){choose(p,s)})},listView)}
function createView(){var n=field('Pseudo (2 à 12 caractères)','text',12),w=pw8('Mot de passe (facultatif, exactement '+PWL+' caractères)');
form('➕ Nouveau joueur',[n,w],'Créer le joueur',function(){var pw=w.i.value;return create(n.i.value,pw).then(function(p){return pw?secretOf(p.name,pw).then(function(s){choose(p,s)}):choose(p)})},listView,'Le nouveau joueur démarre une partie toute neuve (or, armes et objets à zéro).')}
function after(p){if(me&&me.id===p.id)window.location.reload();else listView()}
function manage(p){var els=[box('<h2>⚙ '+esc(p.name)+(p.online?' ☁':'')+'</h2>')];
els.push(btn(p.h?'🔑 Changer le mot de passe':'🔒 Protéger par un mot de passe',function(){var a=p.h?pw8('Mot de passe actuel'):null,b=pw8('Nouveau mot de passe ('+PWL+' caractères)');form(p.h?'🔑 Changer le mot de passe':'🔒 Protéger '+esc(p.name),a?[a,b]:[b],'Enregistrer',function(){return setPw(p.id,a?a.i.value:'',b.i.value).then(function(){manage(p)})},function(){manage(p)})},'menu'));
if(p.h)els.push(btn('🔓 Retirer le mot de passe',function(){var a=pw8('Mot de passe actuel');form('🔓 Retirer le mot de passe',[a],'Retirer',function(){return setPw(p.id,a.i.value,null).then(function(){manage(p)})},function(){manage(p)})},'menu'));
if(!p.online)els.push(btn('☁ Activer la sauvegarde en ligne',function(){var a=pw8();form('☁ Sauvegarde en ligne',[a],'Activer',function(){var pw=a.i.value;if(!p.h)return bad('Protège d’abord ce joueur par un mot de passe de '+PWL+' caractères.');if(pw.length!==PWL)return bad('Il faut le mot de passe de '+PWL+' caractères (change-le d’abord s’il est plus court).');
return verify(p.id,pw).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');return secretOf(p.name,pw)}).then(function(s){if(!s)return bad('Chiffrement indisponible sur cet appareil.');return enableOnline(p,s)}).then(function(x){window.alert(x==='applied'?'☁ Sauvegarde en ligne activée : la progression en ligne a été reprise.':'☁ Sauvegarde en ligne activée : la progression a été envoyée.');manage(p)})},function(){manage(p)},'Seuls ton pseudo, ta progression et tes statistiques de jeu sont envoyés. Le mot de passe, lui, ne quitte jamais cet appareil.')},'menu'));
else{if(me&&me.id===p.id)els.push(btn('☁ Synchroniser maintenant',function(){SY.error=null;syncNow().then(function(x){window.alert(x?'☁ Synchronisé.':'☁ Échec : '+(SY.error||'session non connectée (reconnecte-toi avec ton mot de passe).'))})},'menu'));
els.push(btn('☁ Désactiver la sauvegarde en ligne (les données en ligne restent)',function(){if(window.confirm('Désactiver la sauvegarde en ligne sur cet appareil pour '+p.name+' ?')){disableOnline(p);manage(p)}},'menu'))}
if(legacyExists())els.push(btn('📥 Reprendre l’ancienne partie (avant les profils)',function(){var a=p.h?pw8('Mot de passe'):null;form('📥 Reprendre l’ancienne partie',a?[a]:[],'Reprendre',function(){if(!window.confirm('Remplacer la progression de '+p.name+' par l’ancienne partie enregistrée sur cet appareil ?'))return Promise.reject('Annulé.');return verify(p.id,a?a.i.value:'').then(function(ok){if(!ok)return bad('Mot de passe incorrect.');return importLegacy(p.id)}).then(function(){after(p)})},function(){manage(p)},'Les statistiques ne sont pas reprises.')},'menu'));
els.push(btn('🔄 Remettre à zéro (sauvegarde et statistiques)',function(){var a=p.h?pw8('Mot de passe'):null;form('🔄 Remettre '+esc(p.name)+' à zéro ?',a?[a]:[],'Tout effacer',function(){if(!window.confirm('Effacer toute la progression et les statistiques de '+p.name+(p.online?' (y compris en ligne)':'')+' ? Le pseudo est conservé.'))return Promise.reject('Annulé.');return resetPlayer(p.id,a?a.i.value:'').then(function(){after(p)})},function(){manage(p)},'Or, armes, objets, galerie, records et statistiques seront effacés.')},'menu'));
els.push(btn('🗑 Supprimer ce joueur',function(){var a=p.h?pw8('Mot de passe'):null;form('🗑 Supprimer '+esc(p.name)+' ?',a?[a]:[],'Supprimer définitivement',function(){if(!window.confirm('Supprimer '+p.name+', sa sauvegarde et ses statistiques'+(p.online?' (y compris le compte en ligne)':'')+' ? Cette action est définitive.'))return Promise.reject('Annulé.');return remove(p.id,a?a.i.value:'').then(function(){if(me&&me.id===p.id)window.location.reload();else listView()})},function(){manage(p)},'La sauvegarde et les statistiques de ce joueur seront effacées.')},'menu'));
els.push(btn('◀ Retour',listView,'menu'));set.apply(null,els)}
function switchBtn(){return btn('👤 Joueur : '+esc(me.name)+(me.online?' ☁':'')+' · changer',switchUser,'menu qprof')}
window.addEventListener('load',function(){try{css();
if(typeof home==='function'){var oh=home;home=function(){var r=oh.apply(this,arguments);try{if(!me)listView();else if(!scr.querySelector('.qprof'))scr.appendChild(switchBtn())}catch(e){}return r}}
if(me&&typeof title==='function'){var ot=title;title=function(){var r=ot.apply(this,arguments);try{if(!scr.querySelector('.qprof'))scr.appendChild(switchBtn())}catch(e){}return r}}
if(typeof home==='function')home()}catch(e){}});
})();
