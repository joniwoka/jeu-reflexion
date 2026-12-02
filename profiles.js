/* v1.49.26 : profils joueurs (pseudo + mot de passe facultatif de 5 caracteres). Chaque profil a sa propre sauvegarde et ses propres statistiques. Charge AVANT game.js : la cle de sauvegarde est redirigee vers le profil choisi. */
(function(){
var KEY='qsv_save_v1',PK='qsv_profiles',SS='qsv_session',ls=window.localStorage,og=Storage.prototype.getItem,os=Storage.prototype.setItem,orm=Storage.prototype.removeItem;
function rd(){try{var v=JSON.parse(og.call(ls,PK)||'null');if(v&&Array.isArray(v.list))return v}catch(e){}return{list:[],claimed:false}}
function wr(){os.call(ls,PK,JSON.stringify(P))}
var P=rd(),cur='guest',me=null,sid=null;
try{sid=window.sessionStorage.getItem(SS)}catch(e){}
me=P.list.filter(function(p){return p.id===sid})[0]||null;
if(me)cur=me.id;
function mk(k){return k===KEY?KEY+':'+cur:k}
Storage.prototype.getItem=function(k){return og.call(this,this===ls?mk(k):k)};
Storage.prototype.setItem=function(k,v){return os.call(this,this===ls?mk(k):k,v)};
Storage.prototype.removeItem=function(k){return orm.call(this,this===ls?mk(k):k)};
if(window.IDBFactory){var oo=IDBFactory.prototype.open;IDBFactory.prototype.open=function(n,v){if(n==='qsv_stats')n=(me&&me.legacy)?'qsv_stats':'qsv_stats_'+cur;return oo.call(this,n,v)}}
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
if(!P.claimed){var raw=og.call(ls,KEY);P.claimed=true;if(raw!==null){os.call(ls,KEY+':'+p.id,raw);p.legacy=true}}
return (pw?hp(pw,p.id).then(function(h){p.h=h}):Promise.resolve()).then(function(){P.list.push(p);wr();return p})}
function setPw(id,oldPw,newPw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,oldPw).then(function(ok){if(!ok)return bad('Mot de passe actuel incorrect.');
if(newPw===null||newPw===''){p.h=null;wr();return p}
if(String(newPw).length!==5)return bad('Le mot de passe doit faire exactement 5 caractères.');
return hp(newPw,p.id).then(function(h){p.h=h;wr();return p})})}
function remove(id,pw){var p=find(id);if(!p)return bad('Joueur introuvable.');
return verify(id,pw).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');
P.list=P.list.filter(function(x){return x.id!==id});wr();orm.call(ls,KEY+':'+id);
try{if(window.indexedDB)window.indexedDB.deleteDatabase(p.legacy?'qsv_stats':'qsv_stats_'+id)}catch(e){}
try{if(window.sessionStorage.getItem(SS)===id)window.sessionStorage.removeItem(SS)}catch(e){}
return true})}
function choose(p){try{window.sessionStorage.setItem(SS,p.id)}catch(e){}P.last=p.id;wr();try{orm.call(ls,KEY+':guest')}catch(e){}window.location.reload()}
function switchUser(){try{if(typeof save==='function')save()}catch(e){}try{window.sessionStorage.removeItem(SS)}catch(e){}window.location.reload()}
window.QPROF={list:function(){return P.list.slice()},current:function(){return me},create:create,verify:verify,setPw:setPw,remove:remove,choose:choose,switchUser:switchUser,hasGate:function(){return !me},_hash:hp};
/* ---------- ecran « Qui joue ? » (avant le jeu) ---------- */
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function gate(){try{
var st=el('style');st.textContent='#qpf{position:fixed;left:0;top:0;right:0;bottom:0;z-index:10000;background:#0f1218;color:#e8ecf6;font:15px system-ui,Segoe UI,Roboto,Arial,sans-serif;overflow:auto}#qpf .in{max-width:520px;margin:0 auto;padding:18px 14px 40px}#qpf h2{margin:6px 0 12px;font-size:20px;color:#ffd24a}#qpf .row{display:flex;gap:8px;margin-top:8px}#qpf button{font:inherit;color:#fff;background:#1b2030;border:1px solid #2a3148;border-radius:12px;padding:12px 14px;min-height:46px;cursor:pointer;text-align:left}#qpf button:active{background:#2b3552}#qpf .main{flex:1}#qpf .gear{flex:none;width:52px;text-align:center}#qpf .cta{background:#1f6b3a;border-color:#2e8f50;margin-top:12px;width:100%}#qpf input{width:100%;font:inherit;color:#fff;background:#10142a;border:1px solid #3a4468;border-radius:10px;padding:12px;margin-top:6px}#qpf label{display:block;margin-top:12px;color:#9aa6c4;font-size:13px}#qpf .msg{margin-top:10px;color:#ff9a9a;min-height:20px}#qpf .dim{color:#9aa6c4;font-size:13px;margin-top:8px}#qpf .full{width:100%;margin-top:8px}';document.head.appendChild(st);
var root=el('div');root.id='qpf';var box=el('div','in');root.appendChild(box);document.body.appendChild(root);
function clear(){while(box.firstChild)box.removeChild(box.firstChild)}
function btn(t,cls,fn){var b=el('button',cls,t);b.onclick=fn;return b}
function field(lab,type,max,ph){var l=el('label',null,lab),i=el('input');i.type=type;if(max)i.maxLength=max;i.autocomplete='off';if(ph)i.placeholder=ph;l.appendChild(i);return{l:l,i:i}}
function form(title,fields,okLabel,run,back,note){clear();box.appendChild(el('h2',null,title));if(note)box.appendChild(el('div','dim',note));fields.forEach(function(f){box.appendChild(f.l)});var m=el('div','msg');box.appendChild(m);
var ok=btn(okLabel,'cta',function(){ok.disabled=true;m.textContent='';var go;try{go=run()}catch(e){go=Promise.reject(String(e))}Promise.resolve(go).then(null,function(e){m.textContent=String(e);setTimeout(function(){ok.disabled=false},900)})});
box.appendChild(ok);box.appendChild(btn('◀ Retour','full',back));if(fields[0])setTimeout(function(){try{fields[0].i.focus()}catch(e){}},50)}
function listView(){clear();box.appendChild(el('h2',null,'👤 Qui joue ?'));
if(!P.list.length)box.appendChild(el('div','dim','Crée ton premier joueur pour commencer. Une partie déjà enregistrée sur cet appareil sera reprise par ce premier joueur.'));
P.list.forEach(function(p){var r=el('div','row');r.appendChild(btn((p.h?'🔒 ':'')+p.name+(P.last===p.id?'  · dernier':''),'main',function(){pick(p)}));r.appendChild(btn('⚙','gear',function(){manage(p)}));box.appendChild(r)});
if(P.list.length<8)box.appendChild(btn('➕ Nouveau joueur','cta',createView))}
function pick(p){if(!p.h){choose(p);return}var f=field('Mot de passe (5 caractères)','password',5);form('🔒 '+p.name,[f],'Valider',function(){return verify(p.id,f.i.value).then(function(ok){if(!ok)return bad('Mot de passe incorrect.');choose(p)})},listView)}
function createView(){var n=field('Pseudo (2 à 12 caractères)','text',12),w=field('Mot de passe (facultatif, exactement 5 caractères)','password',5);
form('➕ Nouveau joueur',[n,w],'Créer le joueur',function(){return create(n.i.value,w.i.value).then(choose)},listView)}
function manage(p){clear();box.appendChild(el('h2',null,'⚙ '+p.name));
box.appendChild(btn(p.h?'🔑 Changer le mot de passe':'🔒 Protéger par un mot de passe','full',function(){var a=p.h?field('Mot de passe actuel','password',5):null,b=field('Nouveau mot de passe (5 caractères)','password',5);form(p.h?'🔑 Changer le mot de passe':'🔒 Protéger '+p.name,a?[a,b]:[b],'Enregistrer',function(){return setPw(p.id,a?a.i.value:'',b.i.value).then(listView)},function(){manage(p)})}));
if(p.h)box.appendChild(btn('🔓 Retirer le mot de passe','full',function(){var a=field('Mot de passe actuel','password',5);form('🔓 Retirer le mot de passe',[a],'Retirer',function(){return setPw(p.id,a.i.value,null).then(listView)},function(){manage(p)})}));
box.appendChild(btn('🗑 Supprimer ce joueur','full',function(){var a=p.h?field('Mot de passe','password',5):null;form('🗑 Supprimer '+p.name+' ?',a?[a]:[],'Supprimer définitivement',function(){if(!window.confirm('Supprimer '+p.name+', sa sauvegarde et ses statistiques ? Cette action est définitive.'))return Promise.reject('Annulé.');return remove(p.id,a?a.i.value:'').then(listView)},function(){manage(p)},'La sauvegarde et les statistiques de ce joueur seront effacées.')}));
box.appendChild(btn('◀ Retour','full',listView))}
listView()}catch(e){}}
if(!me)gate();
/* ---------- bouton « Changer de joueur » dans le menu principal ---------- */
window.addEventListener('load',function(){try{if(!me||typeof title!=='function')return;var ot=title;title=function(){var r=ot.apply(this,arguments);try{if(!scr.querySelector('.qprof'))scr.appendChild(btn('👤 Joueur : '+me.name+' · changer','menu qprof',switchUser))}catch(e){}return r}}catch(e){}});
})();
