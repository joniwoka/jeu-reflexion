/* v1.49.28 : profils joueurs (pseudo + mot de passe facultatif de 5 caracteres) integres au menu d'accueil du jeu. Chaque profil a sa propre sauvegarde et ses propres statistiques ; un nouveau joueur demarre toujours a zero. Charge AVANT game.js : la cle de sauvegarde est redirigee vers le profil choisi. */
(function(){
var KEY='qsv_save_v1',PK='qsv_profiles',SS='qsv_session',ls=window.localStorage,og=Storage.prototype.getItem,os=Storage.prototype.setItem,orm=Storage.prototype.removeItem;
function rd(){try{var v=JSON.parse(og.call(ls,PK)||'null');if(v&&Array.isArray(v.list))return v}catch(e){}return{list:[]}}
function wr(){os.call(ls,PK,JSON.stringify(P))}
var P=rd(),cur='guest',me=null,sid=null,frozen=false;
try{sid=window.sessionStorage.getItem(SS)}catch(e){}
me=P.list.filter(function(p){return p.id===sid})[0]||null;
if(me)cur=me.id;
function mk(k){return k===KEY?KEY+':'+cur:k}
Storage.prototype.getItem=function(k){return og.call(this,this===ls?mk(k):k)};
Storage.prototype.setItem=function(k,v){if(frozen&&this===ls&&k===KEY)return;return os.call(this,this===ls?mk(k):k,v)};
Storage.prototype.removeItem=function(k){if(frozen&&this===ls&&k===KEY)return;return orm.call(this,this===ls?mk(k):k)};
function statsName(p){return(p&&p.legacy)?'qsv_stats':'qsv_stats_'+(p?p.id:cur)}
if(window.IDBFactory){var oo=IDBFactory.prototype.open;IDBFactory.prototype.open=function(n,v){if(n==='qsv_stats')n=me?statsName(me):'qsv_stats_'+cur;return oo.call(this,n,v)}}
function djb(s){var h=5381,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
function hp(pw,salt,mode){var s=salt+':'+pw;
if(mode!=='d'&&window.crypto&&window.crypto.subtle&&window.TextEncoder){return window.crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return 'h'+Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}
return Promise.resolve('d'+djb(s))}
function find(id){return P.list.filter(function(p){return p.id===id})[0]||null}
function verify(id,pw){var p=find(id);if(!p)return Promise.resolve(false);if(!p.h)return Promise.resolve(true);if(String(pw||'').length!==5)return Promise.resolve(false);return hp(pw,p.id,p.h.charAt(0)).then(function(h){return h===p.h})}
function bad(m){return Promise.reject(m)}
function create(name,pw){name=String(name||'').trim();
if(!/^[\p{L}\p{N} _-]{2,12}$/u.test(name))return bad('Pseudo : 2 à 12 caractères (lettres, chiffres, espace, - ou _).');
if(P.list.some(function(p){return p.name.toLowerCase()===name.toLowerCase()}))return bad('Ce pseudo existe déjà.');
if(P.list.length>=8)return bad('8 joueurs maximum.');
if(pw&&String(pw).length!==5)return bad('Le mot de passe doit faire exactement 5 caractères.');
var p={id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:name,h:null,legacy:false,created:Date.now()};
return (pw?hp(pw,p.id).then(function(h){p.h=h}):Promise.resolve()).then(function(){P.list.push(p);wr();return p})}
function setPw(id,oldPw,newPw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,oldPw).then(function(ok){if(!ok)return bad('Mot de passe actuel incorrect.');
if(newPw===null||newPw===''){p.h=null;wr();return p}
if(String(newPw).length!==5)return bad('Le mot de passe doit faire exactement 5 caractères.');
return hp(newPw,p.id).then(function(h){p.h=h;wr();return p})})}
function dropStats(p){try{if(window.indexedDB)window.indexedDB.deleteDatabase(statsName(p))}catch(e){}}
function remove(id,pw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,pw).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');
P.list=P.list.filter(function(x){return x.id!==id});wr();orm.call(ls,KEY+':'+id);dropStats(p);
try{if(window.sessionStorage.getItem(SS)===id)window.sessionStorage.removeItem(SS)}catch(e){}
if(me&&me.id===id)frozen=true;
return true})}
function resetPlayer(id,pw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,pw).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');
orm.call(ls,KEY+':'+id);dropStats(p);if(me&&me.id===id)frozen=true;return true})}
function legacyExists(){return og.call(ls,KEY)!==null}
function importLegacy(id){var p=find(id),raw=og.call(ls,KEY);if(!p||raw===null)return bad('Aucune ancienne partie à reprendre.');os.call(ls,KEY+':'+id,raw);if(me&&me.id===id)frozen=true;return Promise.resolve(true)}
function choose(p){try{window.sessionStorage.setItem(SS,p.id)}catch(e){}P.last=p.id;wr();try{orm.call(ls,KEY+':guest')}catch(e){}window.location.reload()}
function switchUser(){try{if(typeof save==='function')save()}catch(e){}try{window.sessionStorage.removeItem(SS)}catch(e){}window.location.reload()}
window.QPROF={list:function(){return P.list.slice()},current:function(){return me},create:create,verify:verify,setPw:setPw,remove:remove,resetPlayer:resetPlayer,importLegacy:importLegacy,legacyExists:legacyExists,choose:choose,switchUser:switchUser,hasGate:function(){return !me},_hash:hp};
/* ---------- interface dans le menu d'accueil du jeu (apres le chargement de tous les scripts) ---------- */
function css(){if(document.getElementById('qpcss'))return;var s=document.createElement('style');s.id='qpcss';s.textContent='.qpi{width:100%;font:inherit;color:#fff;background:#10142a;border:1px solid #3a4468;border-radius:10px;padding:12px;margin-top:6px}.qpl{display:block;margin-top:12px;color:#9aa6c4;font-size:13px}.qpm{margin-top:10px;color:#ff9a9a;min-height:20px}.qprow{display:flex;gap:8px}.qprow>button.win:first-child{flex:1;width:auto;min-height:60px}.qprow>button.win:last-child{flex:none;width:58px;text-align:center}.qprow>button.win:last-child::before{content:none}.qprow .cta .dim{color:#dbe8ff}button.win.qpnew{min-height:40px;font-size:13px;color:#9aa6c4;background:transparent;border-style:dashed;box-shadow:none}';document.head.appendChild(s)}
function mkEl(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function field(lab,type,max){var l=mkEl('label','qpl',lab),i=mkEl('input','qpi');i.type=type;i.maxLength=max||40;i.autocomplete='off';l.appendChild(i);return{l:l,i:i}}
function form(title,fields,okLabel,run,back,note){var b=box('<h2>'+title+'</h2>'+(note?'<div class="dim">'+note+'</div>':'')),m=mkEl('div','qpm'),ok;
fields.forEach(function(f){b.appendChild(f.l)});b.appendChild(m);
ok=btn(okLabel,function(){ok.disabled=true;m.textContent='';var go;try{go=run()}catch(e){go=Promise.reject(String(e))}Promise.resolve(go).then(null,function(e){m.textContent=String(e);setTimeout(function(){ok.disabled=false},900)})},'cta');
set(b,ok,btn('◀ Retour',back,'menu'));if(fields[0])setTimeout(function(){try{fields[0].i.focus()}catch(e){}},50)}
function listView(){var els=[box('<h2>👤 Qui joue ?</h2><div class="dim">'+(P.list.length?'Touche ton nom pour jouer. Chaque joueur a sa propre progression.':'Crée ton premier joueur pour commencer : il démarre une partie toute neuve.')+'</div>')];
P.list.forEach(function(p){var row=mkEl('div','qprow');row.appendChild(btn((p.h?'🔒 ':'')+esc(p.name)+(P.last===p.id?' <span class="dim">· dernier</span>':''),function(){pick(p)},'cta'));row.appendChild(btn('⚙',function(){manage(p)},''));els.push(row)});
if(P.list.length<8)els.push(btn('➕ Nouveau joueur',createView,P.list.length?'menu qpnew':'cta'));
set.apply(null,els)}
function pick(p){if(!p.h){choose(p);return}var f=field('Mot de passe (5 caractères)','password',5);form('🔒 '+esc(p.name),[f],'Valider',function(){return verify(p.id,f.i.value).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');choose(p)})},listView)}
function createView(){var n=field('Pseudo (2 à 12 caractères)','text',12),w=field('Mot de passe (facultatif, exactement 5 caractères)','password',5);
form('➕ Nouveau joueur',[n,w],'Créer le joueur',function(){return create(n.i.value,w.i.value).then(choose)},listView,'Le nouveau joueur démarre une partie toute neuve (or, armes et objets à zéro).')}
function after(p){if(me&&me.id===p.id)window.location.reload();else listView()}
function manage(p){var els=[box('<h2>⚙ '+esc(p.name)+'</h2>')];
els.push(btn(p.h?'🔑 Changer le mot de passe':'🔒 Protéger par un mot de passe',function(){var a=p.h?field('Mot de passe actuel','password',5):null,b=field('Nouveau mot de passe (5 caractères)','password',5);form(p.h?'🔑 Changer le mot de passe':'🔒 Protéger '+esc(p.name),a?[a,b]:[b],'Enregistrer',function(){return setPw(p.id,a?a.i.value:'',b.i.value).then(function(){manage(p)})},function(){manage(p)})},'menu'));
if(p.h)els.push(btn('🔓 Retirer le mot de passe',function(){var a=field('Mot de passe actuel','password',5);form('🔓 Retirer le mot de passe',[a],'Retirer',function(){return setPw(p.id,a.i.value,null).then(function(){manage(p)})},function(){manage(p)})},'menu'));
if(legacyExists())els.push(btn('📥 Reprendre l’ancienne partie (avant les profils)',function(){var a=p.h?field('Mot de passe','password',5):null;form('📥 Reprendre l’ancienne partie',a?[a]:[],'Reprendre',function(){if(!window.confirm('Remplacer la progression de '+p.name+' par l’ancienne partie enregistrée sur cet appareil ?'))return Promise.reject('Annulé.');return verify(p.id,a?a.i.value:'').then(function(ok){if(!ok)return bad('Mot de passe incorrect.');return importLegacy(p.id)}).then(function(){after(p)})},function(){manage(p)},'Les statistiques ne sont pas reprises.')},'menu'));
els.push(btn('🔄 Remettre à zéro (sauvegarde et statistiques)',function(){var a=p.h?field('Mot de passe','password',5):null;form('🔄 Remettre '+esc(p.name)+' à zéro ?',a?[a]:[],'Tout effacer',function(){if(!window.confirm('Effacer toute la progression et les statistiques de '+p.name+' ? Le pseudo est conservé.'))return Promise.reject('Annulé.');return resetPlayer(p.id,a?a.i.value:'').then(function(){after(p)})},function(){manage(p)},'Or, armes, objets, galerie, records et statistiques seront effacés.')},'menu'));
els.push(btn('🗑 Supprimer ce joueur',function(){var a=p.h?field('Mot de passe','password',5):null;form('🗑 Supprimer '+esc(p.name)+' ?',a?[a]:[],'Supprimer définitivement',function(){if(!window.confirm('Supprimer '+p.name+', sa sauvegarde et ses statistiques ? Cette action est définitive.'))return Promise.reject('Annulé.');return remove(p.id,a?a.i.value:'').then(function(){if(me&&me.id===p.id)window.location.reload();else listView()})},function(){manage(p)},'La sauvegarde et les statistiques de ce joueur seront effacées.')},'menu'));
els.push(btn('◀ Retour',listView,'menu'));set.apply(null,els)}
function switchBtn(){return btn('👤 Joueur : '+esc(me.name)+' · changer',switchUser,'menu qprof')}
window.addEventListener('load',function(){try{css();
if(typeof home==='function'){var oh=home;home=function(){var r=oh.apply(this,arguments);try{if(!me)listView();else if(!scr.querySelector('.qprof'))scr.appendChild(switchBtn())}catch(e){}return r}}
if(me&&typeof title==='function'){var ot=title;title=function(){var r=ot.apply(this,arguments);try{if(!scr.querySelector('.qprof'))scr.appendChild(switchBtn())}catch(e){}return r}}
if(typeof home==='function')home()}catch(e){}});
})();
