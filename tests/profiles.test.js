/* v1.49.26 : profils joueurs : sauvegarde separee, mot de passe de 5 caracteres, statistiques separees */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const noop = () => {}; const stub = () => new Proxy(function () {}, { get: (t, k) => (k === 'style' ? {} : k === 'firstChild' ? null : stub()), set: () => true, apply: () => stub() });
const boot = (store, sess) => {
  class Storage { constructor() { this.m = new Map(); } getItem(k) { return this.m.has(k) ? this.m.get(k) : null; } setItem(k, v) { this.m.set(k, String(v)); } removeItem(k) { this.m.delete(k); } }
  const ls = new Storage(), ss = new Storage(); Object.entries(store || {}).forEach(([k, v]) => ls.setItem(k, v)); Object.entries(sess || {}).forEach(([k, v]) => ss.setItem(k, v));
  const opened = [], deleted = [], reloads = [];
  class IDBFactory { open(n, v) { opened.push(n); return {}; } deleteDatabase(n) { deleted.push(n); } }
  const win = { Storage, localStorage: ls, sessionStorage: ss, IDBFactory, indexedDB: new IDBFactory(), crypto: require('crypto').webcrypto, TextEncoder, location: { reload: () => reloads.push(1) }, confirm: () => true, addEventListener: noop };
  const ctx = Object.assign(win, { window: win, document: { createElement: stub, head: { appendChild: noop }, body: { appendChild: noop } }, Promise, Date, Math, JSON, Uint8Array, Array, setTimeout, console });
  vm.createContext(ctx); vm.runInContext(read('profiles.js'), ctx); return { ctx, ls, ss, opened, deleted, reloads, Storage };
};

test('profils : sans profil choisi, l\'ecran de choix s\'affiche et la sauvegarde va dans une cle jetable', () => {
  const e = boot({ qsv_save_v1: '{"gold":50}' }); assert.strictEqual(e.ctx.QPROF.hasGate(), true);
  e.ls.setItem('qsv_save_v1', '{"gold":1}'); assert.ok(e.ls.m.has('qsv_save_v1:guest'));
});
test('profils : le premier joueur reprend la partie existante, les suivants partent de zero', async () => {
  const e = boot({ qsv_save_v1: '{"gold":50}' }), Q = e.ctx.QPROF;
  const a = await Q.create('Zoé', ''), b = await Q.create('Max', '');
  assert.strictEqual(e.ls.m.get('qsv_save_v1:' + a.id), '{"gold":50}'); assert.ok(!e.ls.m.has('qsv_save_v1:' + b.id)); assert.strictEqual(a.legacy, true); assert.strictEqual(b.legacy, false);
});
test('profils : une fois un joueur choisi, getItem/setItem/removeItem visent sa sauvegarde', async () => {
  const e = boot({}), p = await e.ctx.QPROF.create('Léa', '');
  const f = boot(Object.fromEntries(e.ls.m), { qsv_session: p.id });
  f.ls.setItem('qsv_save_v1', '{"gold":7}'); assert.strictEqual(f.ls.getItem('qsv_save_v1'), '{"gold":7}'); assert.strictEqual(f.ls.m.get('qsv_save_v1:' + p.id), '{"gold":7}');
  f.ls.removeItem('qsv_save_v1'); assert.strictEqual(f.ls.getItem('qsv_save_v1'), null); f.ls.setItem('autre', 'x'); assert.strictEqual(f.ls.m.get('autre'), 'x');
  assert.strictEqual(f.ctx.QPROF.hasGate(), false);
});
test('profils : pseudo valide et unique (2 a 12 caracteres)', async () => {
  const Q = boot({}).ctx.QPROF; await Q.create('Zoé', '');
  for (const n of ['', 'a', 'x'.repeat(13), 'zoé', '<b>']) await assert.rejects(() => Q.create(n, ''), n);
  assert.strictEqual((await Q.create('Mia-2', '')).name, 'Mia-2');
});
test('profils : mot de passe de 5 caracteres exactement, verifie sans etre stocke en clair', async () => {
  const e = boot({}), Q = e.ctx.QPROF; await assert.rejects(() => Q.create('Tom', 'abcd'));
  const p = await Q.create('Tom', 'abc12');
  assert.ok(!e.ls.m.get('qsv_profiles').includes('abc12')); assert.ok(/^h[0-9a-f]{64}$/.test(p.h));
  assert.strictEqual(await Q.verify(p.id, 'abc12'), true); assert.strictEqual(await Q.verify(p.id, 'abc13'), false); assert.strictEqual(await Q.verify(p.id, ''), false);
});
test('profils : changer, retirer le mot de passe (ancien requis) et supprimer un joueur', async () => {
  const e = boot({}), Q = e.ctx.QPROF, p = await Q.create('Eve', 'aaaaa');
  await assert.rejects(() => Q.setPw(p.id, 'zzzzz', 'bbbbb')); await Q.setPw(p.id, 'aaaaa', 'bbbbb'); assert.strictEqual(await Q.verify(p.id, 'bbbbb'), true);
  await assert.rejects(() => Q.setPw(p.id, 'bbbbb', 'abc')); await Q.setPw(p.id, 'bbbbb', null); assert.strictEqual(await Q.verify(p.id, 'nimporte'), true);
  await Q.setPw(p.id, '', 'ccccc'); e.ls.setItem('qsv_save_v1:' + p.id, '{}');
  await assert.rejects(() => Q.remove(p.id, 'xxxxx')); await Q.remove(p.id, 'ccccc');
  assert.strictEqual(Q.list().length, 0); assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id)); assert.ok(e.deleted.some(n => n.includes(p.id)) || e.deleted.includes('qsv_stats'));
});
test('profils : chaque joueur a sa base de statistiques (le premier garde l\'ancienne)', async () => {
  const e = boot({ qsv_save_v1: '{}' }), a = await e.ctx.QPROF.create('Ana', ''), b = await e.ctx.QPROF.create('Bob', '');
  const sA = boot(Object.fromEntries(e.ls.m), { qsv_session: a.id }), sB = boot(Object.fromEntries(e.ls.m), { qsv_session: b.id });
  sA.ctx.indexedDB.open('qsv_stats', 1); sB.ctx.indexedDB.open('qsv_stats', 1);
  assert.deepStrictEqual(Array.from(sA.opened), ['qsv_stats']); assert.deepStrictEqual(Array.from(sB.opened), ['qsv_stats_' + b.id]);
});
test('profils : charge juste apres version.js, avant game.js, et mis en cache hors ligne', () => {
  const h = read('index.html'), s = (h.match(/<script src="([^"]+)"/g) || []).map(x => /"([^"]+)"/.exec(x)[1]);
  assert.strictEqual(s[0], 'version.js'); assert.strictEqual(s[1], 'profiles.js'); assert.ok(s.indexOf('profiles.js') < s.indexOf('game.js'));
  assert.ok(read('sw.js').includes("'profiles.js'"));
});
