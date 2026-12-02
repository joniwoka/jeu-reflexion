/* v1.49.27 : profils joueurs : choix au menu d'accueil, nouveau joueur a zero, bouton « changer de joueur » fonctionnel */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const noop = () => {};
const mkEl = (tag) => ({ tag, className: '', textContent: '', value: '', style: {}, children: [], appendChild(c) { this.children.push(c); return c; }, focus: noop });
const boot = (store, sess) => {
  class Storage { constructor() { this.m = new Map(); } getItem(k) { return this.m.has(k) ? this.m.get(k) : null; } setItem(k, v) { this.m.set(k, String(v)); } removeItem(k) { this.m.delete(k); } }
  const ls = new Storage(), ss = new Storage(); Object.entries(store || {}).forEach(([k, v]) => ls.setItem(k, v)); Object.entries(sess || {}).forEach(([k, v]) => ss.setItem(k, v));
  const opened = [], deleted = [], reloads = [], loads = [], body = [];
  class IDBFactory { open(n, v) { opened.push(n); return {}; } deleteDatabase(n) { deleted.push(n); } }
  const win = { Storage, localStorage: ls, sessionStorage: ss, IDBFactory, indexedDB: new IDBFactory(), crypto: require('crypto').webcrypto, TextEncoder, location: { reload: () => reloads.push(1) }, confirm: () => true, addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const scr = { kids: [], appendChild(c) { this.kids.push(c); }, querySelector(sel) { const k = sel.slice(1); return this.kids.find(x => x && String(x.cls || '').split(' ').includes(k)) || null; } };
  const ctx = Object.assign(win, { window: win, document: { createElement: mkEl, getElementById: () => null, head: { appendChild: noop }, body: { appendChild: c => body.push(c) } }, Promise, Date, Math, JSON, Uint8Array, Array, setTimeout, console, scr });
  vm.createContext(ctx);
  vm.runInContext(`
function esc(s){return String(s)}
function box(html){return{html:html,kids:[],appendChild(c){this.kids.push(c)}}}
function btn(label,fn,cls){return{label:label,cls:cls||'',fn:fn,click(){if(typeof fn!=='function')throw new TypeError('fn is not a function');return fn(this)}}}
function set(){scr.kids=[].slice.call(arguments)}
function home(){set(box('<h2>Bienvenue, paladin</h2>'),btn('Commencer',function(){title()},'menu'))}
function title(){set(box('<h2>Quête</h2>'),btn('Nouvelle quête',function(){},'menu'))}
function save(){window.__saved=1}`, ctx);
  vm.runInContext(read('profiles.js'), ctx);
  const fire = () => loads.forEach(f => f());
  return { ctx, ls, ss, opened, deleted, reloads, body, scr, fire };
};
const labels = (e) => e.scr.kids.map(k => k && (k.label || k.html || '')).join(' | ');
const find = (e, txt) => e.scr.kids.find(k => k && String(k.label || '').includes(txt));
const wait = (ms) => new Promise(r => setTimeout(r, ms || 30));

test('profils : le choix du joueur se fait dans le menu d\'accueil du jeu (pas d\'ecran par-dessus)', () => {
  const e = boot({}); e.fire();
  assert.ok(labels(e).includes('Qui joue'), 'liste des joueurs absente de l\'accueil'); assert.ok(!labels(e).includes('Commencer'), 'le jeu ne doit pas etre jouable sans joueur');
  assert.strictEqual(e.body.length, 0, 'aucun ecran ne doit etre ajoute par-dessus la page'); assert.ok(find(e, 'Nouveau joueur'));
});
test('profils : creation depuis l\'accueil : pseudo saisi, joueur cree, jeu recharge sur ce joueur', async () => {
  const e = boot({}); e.fire(); find(e, 'Nouveau joueur').click();
  const form = e.scr.kids[0], inputs = form.kids.filter(k => k.tag === 'label').map(l => l.children[0]);
  assert.strictEqual(inputs.length, 2); inputs[0].value = 'Zoé'; inputs[1].value = 'abc12';
  find(e, 'Créer le joueur').click(); await wait();
  const L = e.ctx.QPROF.list(); assert.strictEqual(L.length, 1); assert.strictEqual(L[0].name, 'Zoé'); assert.ok(L[0].h);
  assert.strictEqual(e.ss.getItem('qsv_session'), L[0].id); assert.strictEqual(e.reloads.length, 1);
});
test('profils : un nouveau joueur demarre toujours a zero, meme s\'il existe une ancienne partie', async () => {
  const e = boot({ qsv_save_v1: '{"gold":500,"items":["sw1"]}' }), Q = e.ctx.QPROF;
  const a = await Q.create('Zoé', ''), b = await Q.create('Max', '');
  [a, b].forEach(p => { assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id), 'sauvegarde non vide pour ' + p.name); assert.strictEqual(p.legacy, false); });
  const f = boot(Object.fromEntries(e.ls.m), { qsv_session: a.id }); assert.strictEqual(f.ls.getItem('qsv_save_v1'), null);
  assert.strictEqual(e.ls.m.get('qsv_save_v1'), '{"gold":500,"items":["sw1"]}', 'l\'ancienne partie doit rester intacte');
});
test('profils : remise a zero d\'un joueur (mot de passe requis) : sauvegarde et statistiques effacees, ecritures bloquees avant le rechargement', async () => {
  const e0 = boot({}), p = await e0.ctx.QPROF.create('Eve', 'aaaaa');
  const e = boot(Object.fromEntries(e0.ls.m), { qsv_session: p.id }), Q = e.ctx.QPROF;
  e.ls.setItem('qsv_save_v1', '{"gold":9}'); assert.strictEqual(e.ls.m.get('qsv_save_v1:' + p.id), '{"gold":9}');
  await assert.rejects(() => Q.resetPlayer(p.id, 'zzzzz'));
  await Q.resetPlayer(p.id, 'aaaaa'); assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id)); assert.ok(e.deleted.includes('qsv_stats_' + p.id));
  e.ls.setItem('qsv_save_v1', '{"gold":10}'); assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id), 'le jeu ne doit pas reecrire la sauvegarde effacee');
  assert.strictEqual(Q.list().length, 1, 'le pseudo est conserve');
});
test('profils : reprendre l\'ancienne partie est possible mais seulement a la demande', async () => {
  const e = boot({ qsv_save_v1: '{"gold":42}' }), Q = e.ctx.QPROF, p = await Q.create('Léa', '');
  assert.strictEqual(Q.legacyExists(), true); await Q.importLegacy(p.id); assert.strictEqual(e.ls.m.get('qsv_save_v1:' + p.id), '{"gold":42}');
  const g = boot({}); await assert.rejects(() => g.ctx.QPROF.importLegacy('nimporte'));
});
test('profils : le bouton « Joueur : pseudo · changer » fonctionne (regression « fn is not a function »)', async () => {
  const e0 = boot({}), p = await e0.ctx.QPROF.create('Tom', '');
  const e = boot(Object.fromEntries(e0.ls.m), { qsv_session: p.id }); e.fire();
  const b = e.scr.kids.find(k => k && String(k.cls).includes('qprof')); assert.ok(b, 'bouton absent de l\'accueil'); assert.strictEqual(typeof b.fn, 'function', 'le bouton doit recevoir une fonction');
  assert.doesNotThrow(() => b.click()); assert.strictEqual(e.reloads.length, 1); assert.strictEqual(e.ss.getItem('qsv_session'), null); assert.strictEqual(e.ctx.__saved, 1);
  e.ctx.title(); const t = e.scr.kids.find(k => k && String(k.cls).includes('qprof')); assert.ok(t, 'bouton absent du menu principal'); assert.doesNotThrow(() => t.click());
});
test('profils : sans profil choisi, la sauvegarde va dans une cle jetable', () => {
  const e = boot({ qsv_save_v1: '{"gold":50}' }); assert.strictEqual(e.ctx.QPROF.hasGate(), true);
  e.ls.setItem('qsv_save_v1', '{"gold":1}'); assert.ok(e.ls.m.has('qsv_save_v1:guest'));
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
  assert.strictEqual(Q.list().length, 0); assert.ok(!e.ls.m.has('qsv_save_v1:' + p.id)); assert.ok(e.deleted.includes('qsv_stats_' + p.id));
});
test('profils : chaque joueur a sa base de statistiques ; un ancien profil « legacy » garde l\'ancienne', async () => {
  const e = boot({}), a = await e.ctx.QPROF.create('Ana', ''), b = await e.ctx.QPROF.create('Bob', '');
  const sA = boot(Object.fromEntries(e.ls.m), { qsv_session: a.id }), sB = boot(Object.fromEntries(e.ls.m), { qsv_session: b.id });
  sA.ctx.indexedDB.open('qsv_stats', 1); sB.ctx.indexedDB.open('qsv_stats', 1);
  assert.deepStrictEqual(Array.from(sA.opened), ['qsv_stats_' + a.id]); assert.deepStrictEqual(Array.from(sB.opened), ['qsv_stats_' + b.id]);
  const old = boot({ qsv_profiles: JSON.stringify({ list: [{ id: 'pold', name: 'Ancien', h: null, legacy: true }], claimed: true }) }, { qsv_session: 'pold' });
  old.ctx.indexedDB.open('qsv_stats', 1); assert.deepStrictEqual(Array.from(old.opened), ['qsv_stats']);
});
test('profils : charge juste apres version.js, avant game.js, et mis en cache hors ligne', () => {
  const h = read('index.html'), s = (h.match(/<script src="([^"]+)"/g) || []).map(x => /"([^"]+)"/.exec(x)[1]);
  assert.strictEqual(s[0], 'version.js'); assert.strictEqual(s[1], 'profiles.js'); assert.ok(s.indexOf('profiles.js') < s.indexOf('game.js'));
  assert.ok(read('sw.js').includes("'profiles.js'"));
});
