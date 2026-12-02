/* v1.49.29 : profils (mot de passe de 8 caracteres) et sauvegarde en ligne (serveur simule en memoire) */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const noop = () => {};
const mkEl = (tag) => ({ tag, tagName: tag.toUpperCase(), className: '', textContent: '', value: '', style: {}, children: [], appendChild(c) { this.children.push(c); c.parentNode = this; return c; }, focus: noop });
const mkServer = () => {
  const S = { players: new Map(), log: [], calls: [], off: false }, key = n => String(n).toLowerCase();
  S.rpc = (fn, a) => {
    S.log.push(JSON.stringify(a)); S.calls.push(fn);
    if (fn === 'qsv_register') { if (S.players.has(key(a.p_pseudo))) return { ok: false, err: 'pseudo_taken' }; S.players.set(key(a.p_pseudo), { pseudo: a.p_pseudo, secret: a.p_secret, save: null, rev: 0, events: new Map(), failed: 0 }); return { ok: true }; }
    const p = S.players.get(key(a.p_pseudo)); if (!p) return { ok: false, err: 'unknown_player' };
    if (p.secret !== (a.p_secret || a.p_old)) { p.failed++; return { ok: false, err: 'bad_secret' }; }
    if (fn === 'qsv_pull') return { ok: true, save: p.save, rev: p.rev, games: [...p.events.values()].filter(e => e.k === 'run').length };
    if (fn === 'qsv_push') { let stale = false; if (a.p_save) { if (!p.save || a.p_rev >= p.rev) { p.save = a.p_save; p.rev = a.p_rev; } else stale = true; } let n = 0; (a.p_events || []).forEach(e => { if (!p.events.has(e.eid)) { p.events.set(e.eid, e); n++; } }); return { ok: true, stale, added: n }; }
    if (fn === 'qsv_change_secret') { p.secret = a.p_new; return { ok: true }; }
    if (fn === 'qsv_wipe') { p.save = null; p.rev = 0; p.events.clear(); if (a.p_delete_account) S.players.delete(key(a.p_pseudo)); return { ok: true }; }
    return { ok: false, err: 'bad_request' };
  };
  return S;
};
const boot = (store, sess, srv, opt) => {
  opt = opt || {};
  class Storage { constructor() { this.m = new Map(); } getItem(k) { return this.m.has(k) ? this.m.get(k) : null; } setItem(k, v) { this.m.set(k, String(v)); } removeItem(k) { this.m.delete(k); } }
  const ls = new Storage(), ss = new Storage(); Object.entries(store || {}).forEach(([k, v]) => ls.setItem(k, v)); Object.entries(sess || {}).forEach(([k, v]) => ss.setItem(k, v));
  const opened = [], deleted = [], reloads = [], loads = [], conf = { v: true }, alerts = [], events = opt.events || [];
  class IDBFactory { open(n, v) { opened.push(n); return {}; } deleteDatabase(n) { deleted.push(n); } }
  const fetch = (url, o) => { if (srv && srv.off) return Promise.reject(new TypeError('Failed to fetch')); const res = srv.rpc(url.split('/rpc/')[1], JSON.parse(o.body)); return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(res) }); };
  const win = { Storage, localStorage: ls, sessionStorage: ss, IDBFactory, indexedDB: new IDBFactory(), crypto: require('crypto').webcrypto, TextEncoder, location: { reload: () => reloads.push(1) }, confirm: () => conf.v, alert: m => alerts.push(m), addEventListener: (n, f) => { if (n === 'load') loads.push(f); }, QSTATS: { all: cb => cb(events.slice()) }, fetch: srv ? fetch : undefined };
  const scr = { kids: [], appendChild(c) { this.kids.push(c); }, querySelector(sel) { const k = sel.slice(1); return this.kids.find(x => x && String(x.cls || '').split(' ').includes(k)) || null; } };
  const timers = [];
  const ctx = Object.assign(win, { window: win, document: { createElement: mkEl, getElementById: () => null, head: { appendChild: noop }, addEventListener: noop }, Promise, Date, Math, JSON, Uint8Array, Array, setTimeout: (f, ms) => { timers.push([f, ms]); return 1; }, console, scr });
  vm.createContext(ctx);
  if (opt.ui) vm.runInContext(`
function esc(s){return String(s)}
function box(html){return{html:html,kids:[],appendChild(c){this.kids.push(c)}}}
function btn(label,fn,cls){return{label:label,cls:cls||'',fn:fn,click(){if(typeof fn!=='function')throw new TypeError('fn is not a function');return fn(this)}}}
function set(){scr.kids=[].slice.call(arguments)}
function home(){set(box('<h2>Bienvenue, paladin</h2>'),btn('Commencer',function(){title()},'menu'))}
function title(){set(box('<h2>Quête</h2>'),btn('Nouvelle quête',function(){},'menu'))}
function save(){window.__saved=1}`, ctx);
  vm.runInContext(read('profiles.js'), ctx);
  return { ctx, ls, ss, opened, deleted, reloads, scr, conf, alerts, timers, fire: () => loads.forEach(f => f()) };
};
const wait = (ms) => new Promise(r => setTimeout(r, ms || 30));
const labels = (e) => e.scr.kids.map(k => k && (k.label || k.html || '')).join(' | ');
const find = (e, txt) => e.scr.kids.find(k => k && String(k.label || '').includes(txt));
const PW = 'abcd1234';
const sessOf = (e, p, s) => Object.assign({ qsv_session: p.id }, s ? { qsv_sec: s } : {});
const device = async (srv, name, pw, extra) => { const e = boot({}, {}, srv, extra), p = await e.ctx.QPROF.create(name, pw), s = await e.ctx.QPROF.secretOf(name, pw); return { e, p, s }; };

test('mot de passe : exactement 8 caracteres a la creation et au changement', async () => {
  const Q = boot({}).ctx.QPROF;
  for (const pw of ['abc12', 'abcd123', 'abcd12345']) await assert.rejects(() => Q.create('Zoé' + pw.length, pw), /exactement 8/);
  const p = await Q.create('Tom', PW); assert.ok(/^h[0-9a-f]{64}$/.test(p.h));
  await assert.rejects(() => Q.setPw(p.id, PW, 'abc12'), /exactement 8/); await Q.setPw(p.id, PW, 'wxyz9876'); assert.strictEqual(await Q.verify(p.id, 'wxyz9876'), true);
  assert.strictEqual(await Q.verify(p.id, PW), false); assert.strictEqual(await Q.verify(p.id, ''), false);
});
test('mot de passe : un ancien mot de passe de 5 caracteres permet encore de se connecter (mais pas la synchro)', async () => {
  const h = await boot({}).ctx.QPROF._hash('abc12', 'pold', 'h');
  const e = boot({ qsv_profiles: JSON.stringify({ list: [{ id: 'pold', name: 'Ancien', h, legacy: false }] }) }), Q = e.ctx.QPROF;
  assert.strictEqual(await Q.verify('pold', 'abc12'), true); assert.strictEqual(await Q.verify('pold', 'abc13'), false);
  await Q.setPw('pold', 'abc12', PW); assert.strictEqual(await Q.verify('pold', PW), true);
});
test('mot de passe : jamais stocke en clair, ni envoye en ligne (seul un secret SHA-256 part)', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW);
  assert.ok(!e.ls.m.get('qsv_profiles').includes(PW)); assert.ok(/^[0-9a-f]{64}$/.test(s) && s !== PW);
  await e.ctx.QSYNC.enable(p, s); assert.ok(srv.log.length > 0); assert.ok(!srv.log.join('').includes(PW), 'le mot de passe ne doit jamais partir');
});
test('en ligne : activer envoie la progression et les statistiques du joueur actif', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW); e.ls.setItem('qsv_save_v1:' + p.id, '{"gold":42}');
  assert.strictEqual(await e.ctx.QSYNC.enable(p, s), 'pushed'); assert.strictEqual(p.online, true);
  const row = srv.players.get('zoé'); assert.strictEqual(row.save.gold, 42); assert.ok(row.rev > 0);
  const f = boot(Object.fromEntries(e.ls.m), sessOf(e, p, s), srv, { events: [{ id: 1, k: 'run', t: 1764700000000, th: 'video' }, { id: 2, k: 'end', t: 1764700001000, win: 1 }, { id: 3, k: 'a', t: 1764700002000, ok: 1 }] });
  assert.strictEqual(await f.ctx.QSYNC.sync(), 'ok'); assert.strictEqual(row.events.size, 3); assert.deepStrictEqual(row.events.get([...row.events.keys()][0]).d, { th: 'video' });
  await f.ctx.QSYNC.sync(); assert.strictEqual(row.events.size, 3, 'pas de doublon'); assert.strictEqual(JSON.parse(srv.log[srv.log.length - 1]).p_events.length, 0, 'rien de nouveau a envoyer');
});
test('en ligne : nouvel appareil, meme pseudo et meme mot de passe : la progression en ligne est reprise', async () => {
  const srv = mkServer(), A = await device(srv, 'Zoé', PW); A.e.ls.setItem('qsv_save_v1:' + A.p.id, '{"gold":42}'); await A.e.ctx.QSYNC.enable(A.p, A.s);
  const B = await device(srv, 'Zoé', PW); assert.strictEqual(await B.e.ctx.QSYNC.enable(B.p, B.s), 'applied');
  assert.strictEqual(B.e.ls.m.get('qsv_save_v1:' + B.p.id), '{"gold":42}'); assert.strictEqual(B.p.online, true);
});
test('en ligne : autre mot de passe pour un pseudo deja pris : refuse, rien n\'est ecrase', async () => {
  const srv = mkServer(), A = await device(srv, 'Zoé', PW); A.e.ls.setItem('qsv_save_v1:' + A.p.id, '{"gold":42}'); await A.e.ctx.QSYNC.enable(A.p, A.s);
  const B = await device(srv, 'Zoé', 'zzzz9999'); await assert.rejects(() => B.e.ctx.QSYNC.enable(B.p, B.s), /autre mot de passe/); assert.strictEqual(B.p.online, false); assert.strictEqual(srv.players.get('zoé').save.gold, 42);
});
test('en ligne : si les deux existent, le joueur choisit (confirmation) ; la reponse est respectee', async () => {
  for (const keepServer of [true, false]) {
    const srv = mkServer(), A = await device(srv, 'Zoé', PW); A.e.ls.setItem('qsv_save_v1:' + A.p.id, '{"gold":42}'); await A.e.ctx.QSYNC.enable(A.p, A.s);
    const B = await device(srv, 'Zoé', PW); B.e.ls.setItem('qsv_save_v1:' + B.p.id, '{"gold":1}'); B.e.conf.v = keepServer;
    await B.e.ctx.QSYNC.enable(B.p, B.s);
    assert.strictEqual(B.e.ls.m.get('qsv_save_v1:' + B.p.id), keepServer ? '{"gold":42}' : '{"gold":1}'); assert.strictEqual(srv.players.get('zoé').save.gold, keepServer ? 42 : 1);
  }
});
test('en ligne : synchro : une sauvegarde en ligne plus recente est reprise (rechargement), les ecritures du jeu sont bloquees le temps du rechargement', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW); e.ls.setItem('qsv_save_v1:' + p.id, '{"gold":1}'); await e.ctx.QSYNC.enable(p, s);
  const row = srv.players.get('zoé'); row.save = { gold: 99 }; row.rev += 5000;
  const f = boot(Object.fromEntries(e.ls.m), sessOf(e, p, s), srv); assert.strictEqual(await f.ctx.QSYNC.sync(), 'reload');
  assert.strictEqual(f.reloads.length, 1); assert.strictEqual(JSON.parse(f.ls.m.get('qsv_save_v1:' + p.id)).gold, 99);
  f.ls.setItem('qsv_save_v1', '{"gold":-1}'); assert.strictEqual(JSON.parse(f.ls.m.get('qsv_save_v1:' + p.id)).gold, 99, 'le jeu ne doit pas ecraser la sauvegarde reprise');
});
test('en ligne : une partie jouee sur cet appareil est envoyee (la plus recente gagne)', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW); e.ls.setItem('qsv_save_v1:' + p.id, '{"gold":1}'); await e.ctx.QSYNC.enable(p, s);
  const f = boot(Object.fromEntries(e.ls.m), sessOf(e, p, s), srv); await wait(2); f.ls.setItem('qsv_save_v1', '{"gold":77}');
  assert.ok(f.timers.some(t => t[1] === 20000), 'envoi differe planifie'); assert.strictEqual(await f.ctx.QSYNC.sync(), 'ok'); assert.strictEqual(srv.players.get('zoé').save.gold, 77);
});
test('en ligne : hors connexion, le jeu continue a fonctionner et l\'erreur est memorisee', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW); await e.ctx.QSYNC.enable(p, s);
  const f = boot(Object.fromEntries(e.ls.m), sessOf(e, p, s), srv); srv.off = true;
  f.ls.setItem('qsv_save_v1', '{"gold":5}'); assert.strictEqual(JSON.parse(f.ls.m.get('qsv_save_v1:' + p.id)).gold, 5);
  assert.strictEqual(await f.ctx.QSYNC.sync(), null); assert.match(f.ctx.QSYNC.error, /Pas de connexion/);
  const g = await device(srv, 'Max', PW); await assert.rejects(() => g.e.ctx.QSYNC.enable(g.p, g.s), /Pas de connexion/); assert.strictEqual(g.p.online, false);
});
test('en ligne : changer le mot de passe met aussi a jour le secret en ligne (et refuse hors connexion)', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW); await e.ctx.QSYNC.enable(p, s);
  const f = boot(Object.fromEntries(e.ls.m), sessOf(e, p, s), srv), Q = f.ctx.QPROF; srv.off = true;
  await assert.rejects(() => Q.setPw(p.id, PW, 'wxyz9876'), /Pas de connexion/); assert.strictEqual(await Q.verify(p.id, PW), true, 'le mot de passe local ne change pas si le serveur n\'a pas suivi');
  srv.off = false; await Q.setPw(p.id, PW, 'wxyz9876'); const s2 = await Q.secretOf('Zoé', 'wxyz9876');
  assert.strictEqual(srv.players.get('zoé').secret, s2); assert.strictEqual(f.ss.getItem('qsv_sec'), s2); assert.strictEqual(await Q.verify(p.id, 'wxyz9876'), true);
  await assert.rejects(() => Q.setPw(p.id, 'wxyz9876', null), /Désactive d.abord/);
});
test('en ligne : remise a zero efface aussi les donnees en ligne ; suppression supprime le compte en ligne', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW); e.ls.setItem('qsv_save_v1:' + p.id, '{"gold":42}'); await e.ctx.QSYNC.enable(p, s);
  const f = boot(Object.fromEntries(e.ls.m), sessOf(e, p, s), srv), Q = f.ctx.QPROF;
  await Q.resetPlayer(p.id, PW); assert.strictEqual(srv.players.get('zoé').save, null); assert.ok(!f.ls.m.has('qsv_save_v1:' + p.id)); assert.ok(f.ls.m.get('qsv_profiles').includes('Zoé'));
  await Q.remove(p.id, PW); assert.ok(!srv.players.has('zoé')); assert.strictEqual(Q.list().length, 0);
});
test('en ligne : desactiver garde les donnees en ligne ; la reactivation les retrouve', async () => {
  const srv = mkServer(), { e, p, s } = await device(srv, 'Zoé', PW); e.ls.setItem('qsv_save_v1:' + p.id, '{"gold":42}'); await e.ctx.QSYNC.enable(p, s);
  e.ctx.QSYNC.disable(p); assert.strictEqual(p.online, false); assert.strictEqual(srv.players.get('zoé').save.gold, 42);
  assert.strictEqual(await e.ctx.QSYNC.enable(p, s), 'pushed');
});
test('accueil : le choix du joueur se fait dans le menu du jeu (pas d\'ecran par-dessus)', () => {
  const e = boot({}, {}, null, { ui: true }); e.fire(); assert.ok(labels(e).includes('Qui joue')); assert.ok(!labels(e).includes('Commencer')); assert.ok(find(e, 'Nouveau joueur'));
});
test('accueil : creation d\'un joueur avec mot de passe de 8 caracteres : session + secret enregistres, jeu recharge', async () => {
  const e = boot({}, {}, null, { ui: true }); e.fire(); find(e, 'Nouveau joueur').click();
  const inputs = e.scr.kids[0].kids.filter(k => k.tag === 'label').map(l => l.children[0]); assert.strictEqual(inputs.length, 2); assert.strictEqual(inputs[1].maxLength, 8);
  inputs[0].value = 'Zoé'; inputs[1].value = PW; find(e, 'Créer le joueur').click(); await wait();
  const L = e.ctx.QPROF.list(); assert.strictEqual(L.length, 1); assert.strictEqual(e.ss.getItem('qsv_session'), L[0].id); assert.strictEqual(e.ss.getItem('qsv_sec'), await e.ctx.QPROF.secretOf('Zoé', PW)); assert.strictEqual(e.reloads.length, 1);
});
test('accueil : choisir un joueur protege demande le mot de passe, refuse un mauvais, garde le secret en session', async () => {
  const e0 = boot({}), p = await e0.ctx.QPROF.create('Max', PW), e = boot(Object.fromEntries(e0.ls.m), {}, null, { ui: true }); e.fire();
  const row = e.scr.kids.find(k => k.tag === 'div'); row.children[0].click();
  const inp = e.scr.kids[0].kids.filter(k => k.tag === 'label').map(l => l.children[0])[0]; inp.value = 'mauvais!!'; find(e, 'Valider').click(); await wait(); assert.strictEqual(e.reloads.length, 0);
  inp.value = PW; e.scr.kids.find(k => k.label === 'Valider').click(); await wait(); assert.strictEqual(e.reloads.length, 1); assert.strictEqual(e.ss.getItem('qsv_sec').length, 64);
});
test('profils : un nouveau joueur demarre toujours a zero, meme s\'il existe une ancienne partie', async () => {
  const e = boot({ qsv_save_v1: '{"gold":500}' }), Q = e.ctx.QPROF, a = await Q.create('Zoé', ''), b = await Q.create('Max', '');
  [a, b].forEach(p => { assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id)); assert.strictEqual(p.legacy, false); });
  assert.strictEqual(boot(Object.fromEntries(e.ls.m), { qsv_session: a.id }).ls.getItem('qsv_save_v1'), null); assert.strictEqual(e.ls.m.get('qsv_save_v1'), '{"gold":500}');
  await Q.importLegacy(a.id); assert.strictEqual(e.ls.m.get('qsv_save_v1:' + a.id), '{"gold":500}');
});
test('profils : le bouton « Joueur · changer » fonctionne (regression « fn is not a function »)', async () => {
  const e0 = boot({}), p = await e0.ctx.QPROF.create('Tom', ''), e = boot(Object.fromEntries(e0.ls.m), { qsv_session: p.id }, null, { ui: true }); e.fire();
  const b = e.scr.kids.find(k => k && String(k.cls).includes('qprof')); assert.ok(b); assert.strictEqual(typeof b.fn, 'function'); assert.doesNotThrow(() => b.click());
  assert.strictEqual(e.reloads.length, 1); assert.strictEqual(e.ss.getItem('qsv_session'), null); assert.strictEqual(e.ss.getItem('qsv_sec'), null);
  e.ctx.title(); assert.doesNotThrow(() => e.scr.kids.find(k => k && String(k.cls).includes('qprof')).click());
});
test('profils : sauvegarde separee par joueur (cle redirigee), cle jetable sans joueur', async () => {
  const g = boot({ qsv_save_v1: '{"gold":50}' }); assert.strictEqual(g.ctx.QPROF.hasGate(), true); g.ls.setItem('qsv_save_v1', '{"gold":1}'); assert.ok(g.ls.m.has('qsv_save_v1:guest'));
  const e = boot({}), p = await e.ctx.QPROF.create('Léa', ''), f = boot(Object.fromEntries(e.ls.m), { qsv_session: p.id });
  f.ls.setItem('qsv_save_v1', '{"gold":7}'); assert.strictEqual(f.ls.getItem('qsv_save_v1'), '{"gold":7}'); f.ls.removeItem('qsv_save_v1'); assert.strictEqual(f.ls.getItem('qsv_save_v1'), null); f.ls.setItem('autre', 'x'); assert.strictEqual(f.ls.m.get('autre'), 'x');
});
test('profils : pseudo valide et unique ; statistiques separees par joueur', async () => {
  const e = boot({}), Q = e.ctx.QPROF; await Q.create('Zoé', ''); for (const n of ['', 'a', 'x'.repeat(13), 'zoé', '<b>']) await assert.rejects(() => Q.create(n, ''), n);
  const a = await Q.create('Ana', ''), b = await Q.create('Bob', ''), sA = boot(Object.fromEntries(e.ls.m), { qsv_session: a.id }), sB = boot(Object.fromEntries(e.ls.m), { qsv_session: b.id });
  sA.ctx.indexedDB.open('qsv_stats', 1); sB.ctx.indexedDB.open('qsv_stats', 1); assert.deepStrictEqual(Array.from(sA.opened), ['qsv_stats_' + a.id]); assert.deepStrictEqual(Array.from(sB.opened), ['qsv_stats_' + b.id]);
  const old = boot({ qsv_profiles: JSON.stringify({ list: [{ id: 'pold', name: 'Ancien', h: null, legacy: true }] }) }, { qsv_session: 'pold' }); old.ctx.indexedDB.open('qsv_stats', 1); assert.deepStrictEqual(Array.from(old.opened), ['qsv_stats']);
});
test('profils : remise a zero locale (mot de passe requis, ecritures bloquees) et suppression', async () => {
  const e0 = boot({}), p = await e0.ctx.QPROF.create('Eve', PW), e = boot(Object.fromEntries(e0.ls.m), { qsv_session: p.id }), Q = e.ctx.QPROF;
  e.ls.setItem('qsv_save_v1', '{"gold":9}'); await assert.rejects(() => Q.resetPlayer(p.id, 'zzzzzzzz')); await Q.resetPlayer(p.id, PW);
  assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id)); assert.ok(e.deleted.includes('qsv_stats_' + p.id)); e.ls.setItem('qsv_save_v1', '{"gold":10}'); assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id));
  await assert.rejects(() => Q.remove(p.id, 'xxxxxxxx')); await Q.remove(p.id, PW); assert.strictEqual(Q.list().length, 0);
});
test('profils : charge juste apres version.js, avant game.js, et mis en cache hors ligne', () => {
  const h = read('index.html'), s = (h.match(/<script src="([^"]+)"/g) || []).map(x => /"([^"]+)"/.exec(x)[1]);
  assert.strictEqual(s[0], 'version.js'); assert.strictEqual(s[1], 'profiles.js'); assert.ok(s.indexOf('profiles.js') < s.indexOf('game.js')); assert.ok(read('sw.js').includes("'profiles.js'"));
});
