/* v1.49.31 : statistiques de tous les joueurs hebergees sur Supabase (serveur simule en memoire) : collecte, envoi par lots, ecran admin, nettoyage unique des anciennes donnees locales */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const mkServer = () => {
  const S = { events: new Map(), qt: {}, calls: [], off: false, key: 'CLE-ADMIN' };
  S.rpc = (fn, a) => {
    S.calls.push(fn);
    if (fn === 'qsv_log') { a.p_events.forEach(e => { if (e.k === 'qt') S.qt[e.d.id] = e.d.tx; else if (!S.events.has(e.eid)) S.events.set(e.eid, Object.assign({ dev: a.p_dev }, e)); }); return { ok: true, n: a.p_events.length }; }
    if (a.p_key !== S.key) return { ok: false, err: 'bad_key' };
    if (fn === 'qsv_admin_events') return { ok: true, events: [...S.events.values()].map(e => Object.assign({}, e.d, { k: e.k, t: e.t, pl: e.pl })), qt: S.qt };
    if (fn === 'qsv_admin_clear') { S.events.clear(); S.qt = {}; return { ok: true }; }
    return { ok: false, err: 'bad_request' };
  };
  return S;
};
class Store { constructor(o) { this.m = new Map(Object.entries(o || {})); } get length() { return this.m.size; } key(i) { return [...this.m.keys()][i] || null; } getItem(k) { return this.m.has(k) ? this.m.get(k) : null; } setItem(k, v) { this.m.set(k, String(v)); } removeItem(k) { this.m.delete(k); } clear() { this.m.clear(); } }
const boot = (opt) => {
  opt = opt || {};
  const srv = opt.srv || null, ls = new Store(opt.ls), ss = new Store(opt.ss), reloads = [], deleted = [], idbOpen = [], prompts = [], confirms = { v: true };
  const ctx2d = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (() => {})), set: (t, k, v) => { t[k] = v; return true } });
  const bodies = [];
  const fetch = srv && ((url, o) => { if (srv.off) return Promise.reject(new TypeError('Failed to fetch')); const b = JSON.parse(o.body); bodies.push(b); return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(srv.rpc(url.split('/rpc/')[1], b)) }); });
  const idb = { databases: () => Promise.resolve((opt.dbs || []).map(name => ({ name }))), deleteDatabase: n => deleted.push(n), open: n => { idbOpen.push(n); return {}; } };
  const prof = { name: opt.player || null };
  const ctx = { setTimeout, clearTimeout, performance: { now: () => Date.now() }, Date, Math, JSON, Blob: function () {}, URL: {}, Promise, localStorage: ls, sessionStorage: ss, fetch, indexedDB: idb,
    location: { reload: () => reloads.push(1) }, prompt: (m) => { prompts.push(m); return opt.key === undefined ? null : opt.key; }, confirm: () => confirms.v,
    document: { addEventListener() {}, getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ style: {}, getContext: () => ctx2d, appendChild() {} }), body: { appendChild() {} } }, self: { APP_VERSION: '9.9.9' } };
  ctx.QPROF = { current: () => (prof.name ? { name: prof.name } : null) };
  vm.createContext(ctx);
  vm.runInContext(`this.window=this;this.addEventListener=function(){};var S={hero:'mage',infB:null},mode='quiz',kind='wolf',run=null,calls=[],hearts=0;
var QUESTIONS=[{q:'Capitale de la France ?',a:['Paris','Rome']},{q:'2+2 ?',a:['4','5']}];
function pickBank(k){}function title(){window.__title=1}function hud(){}function box(h){return{html:h,kids:[],appendChild(c){this.kids.push(c)}}}function btn(l,f){return{label:l,fn:f}}function set(){window.__set=[].slice.call(arguments)}
function spawn(){run.en={kind:'wolf',hp:2,max:2}}function bossIntro(){run.boss=true}
function ask(){if(!run.en||run.en.hp<=0)spawn()}function answer(o){}function castSpell(){}function flee(){}function end(){}function abandonRun(){}
function redeemCode(r){return{ok:false,m:'inconnu'}}function startRun(){run={order:[0,1],i:0,hp:4,ok:0,en:null,boss:false}}`, ctx);
  vm.runInContext(read('stats.js'), ctx);
  return { ctx, ls, ss, srv, reloads, deleted, idbOpen, prompts, confirms, bodies, prof };
};
const ev = (e, s) => vm.runInContext(s, e.ctx);
const getAll = (e) => new Promise(r => e.ctx.QSTATS.all((x, q) => r({ e: x, q })));
const wait = (ms) => new Promise(r => setTimeout(r, ms || 40));
const PLAY = "pickBank('geo');startRun();ask();answer({c:true},[],{},{q:'Capitale de la France ?'});run.i=1;ask();answer({c:false},[],{},{q:'2+2 ?'});run.ok=1;run.hp=0;end()";

test('stats : une partie complete est enregistree avec le nom du joueur', async () => {
  const b = boot({ player: 'Zoé' }); ev(b, PLAY); const { e, q } = await getAll(b);
  assert.strictEqual(e.map(x => x.k).join(','), 'run,en,q,a,q,a,end'); assert.strictEqual(e[0].th, 'geo'); assert.strictEqual(e[0].pl, 'Zoé'); assert.strictEqual(e[3].ok, 1); assert.strictEqual(e[5].ok, 0); assert.strictEqual(e[6].win, 0); assert.strictEqual(e[6].q, 2);
  assert.strictEqual(q[b.ctx.QSTATS.hash('2+2 ?')], '2+2 ?'); assert.strictEqual(boot().ctx.QSTATS.players([{ k: 'run' }])[0].name, 'invité');
});
test('stats : un seul evenement de fin ; les fonctions du jeu continuent de marcher ; sorts, fuites, abandons', async () => {
  const b = boot(); ev(b, 'startRun();ask();end();end();'); assert.strictEqual((await getAll(b)).e.filter(x => x.k === 'end').length, 1); assert.strictEqual(ev(b, "redeemCode('autre').m"), 'inconnu');
  const c = boot(); ev(c, 'startRun();ask();castSpell();flee();abandonRun()'); const A = c.ctx.QSTATS.agg((await getAll(c)).e, Date.now()); assert.strictEqual(A.spells, 1); assert.strictEqual(A.flees, 1); assert.strictEqual(A.ab, 1);
});
test('stats : agregats (reussite, questions par ennemi, par theme, 14 jours)', () => {
  const c = boot(), t = Date.now(), E = [{ k: 'run', th: 'geo', t }, { k: 'run', th: 'hist', t }, { k: 'en', en: 'wolf', t }, { k: 'en', en: 'slime', t }, { k: 'a', th: 'geo', en: 'wolf', qid: 'x', ok: 1, ms: 2000, t }, { k: 'a', th: 'geo', en: 'wolf', qid: 'x', ok: 0, ms: 4000, t }, { k: 'a', th: 'hist', en: 'slime', qid: 'y', ok: 1, ms: 3000, t }, { k: 'end', win: 1, t }, { k: 'end', win: 0, t }];
  const A = c.ctx.QSTATS.agg(E, t); assert.strictEqual(A.runs, 2); assert.strictEqual(A.ok, 2); assert.strictEqual(A.ko, 1); assert.strictEqual(A.enemies, 2); assert.strictEqual(A.perEnemy, 1.5); assert.strictEqual(A.avgMs, 3000); assert.strictEqual(A.wins, 1); assert.strictEqual(A.ends, 2); assert.strictEqual(A.last.length, 14); assert.strictEqual(A.last[13].n, 2); assert.strictEqual(A.distinct, 2);
});
test('en ligne : les evenements partent par lots vers Supabase, sans doublon, file videe', async () => {
  const srv = mkServer(), b = boot({ srv, player: 'Zoé' }); ev(b, PLAY); assert.strictEqual(await b.ctx.QSTATS.flush(), true);
  assert.strictEqual(srv.events.size, 7); const first = [...srv.events.values()][0]; assert.strictEqual(first.pl, 'Zoé'); assert.ok(/^[^:]+:[0-9a-z]+$/.test(first.eid)); assert.strictEqual(srv.qt[b.ctx.QSTATS.hash('2+2 ?')], '2+2 ?');
  assert.strictEqual((await getAll(b)).e.length, 0, 'file d\'attente videe'); assert.strictEqual(JSON.parse(b.ls.getItem('qsv_outbox')).length, 0); const n = srv.calls.length; await b.ctx.QSTATS.flush(); assert.strictEqual(srv.calls.length, n, 'rien a renvoyer');
});
test('en ligne : hors connexion rien n\'est perdu ; le renvoi ne cree pas de doublons ; la file survit au rechargement', async () => {
  const srv = mkServer(); srv.off = true; const b = boot({ srv, player: 'Max' }); ev(b, PLAY); assert.strictEqual(await b.ctx.QSTATS.flush(), false); assert.strictEqual(srv.events.size, 0);
  const saved = b.ls.getItem('qsv_outbox'); assert.ok(JSON.parse(saved).length >= 7);
  srv.off = false; const c = boot({ srv, ls: { qsv_outbox: saved, qsv_device: 'devA' }, player: 'Max' }); assert.strictEqual(await c.ctx.QSTATS.flush(), true); assert.strictEqual(srv.events.size, 7); await c.ctx.QSTATS.flush(); assert.strictEqual(srv.events.size, 7);
});
test('en ligne : les parties de TOUS les joueurs sont regroupees (meme appareil, joueurs differents)', async () => {
  const srv = mkServer(), b = boot({ srv, player: 'Zoé' }); ev(b, PLAY); b.prof.name = 'Max'; ev(b, PLAY + ';'); ev(b, 'run=null;' + PLAY); b.prof.name = null; ev(b, 'run=null;' + PLAY); await b.ctx.QSTATS.flush();
  const R = b.ctx.QSTATS.players([...srv.events.values()].map(e => Object.assign({}, e.d, { k: e.k, t: e.t, pl: e.pl })));
  assert.strictEqual(JSON.stringify(R.map(r => [r.name, r.runs, r.ends])), JSON.stringify([['Max', 2, 2], ['Zoé', 1, 1], ['invité', 1, 1]]));
});
test('admin : la cle est demandee, les donnees de tous les joueurs s\'affichent, la cle est retenue pour la session', async () => {
  const srv = mkServer(), w = boot({ srv, player: 'Zoé' }); ev(w, PLAY); await w.ctx.QSTATS.flush();
  const b = boot({ srv, key: 'CLE-ADMIN' }); await b.ctx.QSTATS.open(); const els = ev(b, 'window.__set'); assert.ok(els.length >= 9, 'ecran admin non construit'); assert.ok(els.some(x => x.html && x.html.includes('Parties par joueur')) && els.some(x => x.html && x.html.includes('tous les joueurs')));
  assert.strictEqual(b.ss.getItem('qsv_adm'), 'CLE-ADMIN'); await b.ctx.QSTATS.open(); assert.strictEqual(b.prompts.length, 1, 'la cle n\'est demandee qu\'une fois');
});
test('admin : mauvaise cle, annulation et hors connexion affichent un message sans casser le jeu', async () => {
  const srv = mkServer(), a = boot({ srv, key: 'mauvaise' }); await a.ctx.QSTATS.open(); assert.ok(ev(a, 'window.__set')[0].html.includes('incorrecte')); assert.strictEqual(a.ss.getItem('qsv_adm'), null);
  const c = boot({ srv }); await c.ctx.QSTATS.open(); assert.ok(ev(c, 'window.__set')[0].html.includes('non saisie'));
  srv.off = true; const d = boot({ srv, key: 'CLE-ADMIN' }); await d.ctx.QSTATS.open(); assert.ok(ev(d, 'window.__set')[0].html.includes('Pas de connexion'));
});
test('admin : effacer toutes les statistiques demande confirmation puis vide Supabase', async () => {
  const srv = mkServer(), w = boot({ srv, player: 'Zoé' }); ev(w, PLAY); await w.ctx.QSTATS.flush();
  const b = boot({ srv, key: 'CLE-ADMIN' }); await b.ctx.QSTATS.open(); const del = ev(b, 'window.__set').find(x => x.label && x.label.includes('Effacer'));
  b.confirms.v = false; await del.fn(); assert.strictEqual(srv.events.size, 7); b.confirms.v = true; await del.fn(); assert.strictEqual(srv.events.size, 0);
});
test('nettoyage : anciens joueurs, sauvegardes de joueurs et bases locales supprimes une seule fois ; l\'ancienne partie d\'avant les profils reste', async () => {
  const seed = { qsv_profiles: '{"list":[{"id":"p1"}]}', 'qsv_save_v1:p1': '{}', 'qsv_save_v1:guest': '{}', 'qsv_rev:p1': '1', 'qsv_ev:p1': '3', qsv_save_v1: '{"gold":9}', qsv_device: 'devA', autre: 'x' };
  const b = boot({ ls: seed, ss: { qsv_session: 'p1', qsv_sec: 's' }, dbs: ['qsv_stats', 'qsv_stats_p1', 'autre_base'] }); await wait();
  assert.deepStrictEqual([...b.ls.m.keys()].sort(), ['autre', 'qsv_device', 'qsv_reset_v2', 'qsv_save_v1']); assert.strictEqual(b.ss.length, 0); assert.deepStrictEqual(b.deleted.sort(), ['qsv_stats', 'qsv_stats_p1']); assert.strictEqual(b.reloads.length, 1);
  const c = boot({ ls: Object.fromEntries(b.ls.m), dbs: ['qsv_stats'] }); await wait(); assert.strictEqual(c.reloads.length, 0); assert.strictEqual(c.deleted.length, 0);
  const d = boot({ ls: { qsv_device: 'x' } }); await wait(); assert.strictEqual(d.reloads.length, 0, 'rien a nettoyer : pas de rechargement inutile'); assert.strictEqual(d.ls.getItem('qsv_reset_v2'), '1');
});
test('stats : plus aucune base locale n\'est utilisee', async () => {
  const srv = mkServer(), b = boot({ srv, ls: { qsv_reset_v2: '1' }, player: 'Zoé' }); ev(b, PLAY); await b.ctx.QSTATS.flush(); assert.strictEqual(b.idbOpen.length, 0);
});
test('stats : fichier charge entre counter.js et items13.js, mis en cache hors ligne', () => {
  const h = read('index.html'), s = (h.match(/<script src="([^"]+)"/g) || []).map(x => /"([^"]+)"/.exec(x)[1]);
  assert.ok(s.indexOf('gallery_img.js') < s.indexOf('stats.js') && s.indexOf('stats.js') < s.indexOf('items13.js')); assert.strictEqual(s[s.length - 1], 'items13.js'); assert.ok(read('sw.js').includes("'stats.js'"));
});
