/* v1.49.30 : statistiques : nombre de parties par joueur (joueur actif, autres joueurs, joueur d'avant les profils) */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const boot = (extra) => {
  const ctx2d = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (() => {})), set: (t, k, v) => { t[k] = v; return true } });
  const ctx = Object.assign({ setTimeout, clearTimeout, performance: { now: () => Date.now() }, Date, Math, JSON, Blob: function () {}, URL: {},
    document: { addEventListener() {}, getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ style: {}, getContext: () => ctx2d, appendChild() {} }), body: { appendChild() {} } },
    self: { APP_VERSION: '9.9.9' } }, extra || {});
  vm.createContext(ctx);
  vm.runInContext(`this.window=this;this.addEventListener=function(){};var S={hero:'mage'},mode='quiz',run=null;
function title(){}function hud(){}function box(h){var d={html:h,kids:[],appendChild(c){this.kids.push(c)}};return d}function btn(l){return{label:l}}function set(){window.__set=[].slice.call(arguments)}`, ctx);
  vm.runInContext(read('stats.js'), ctx); return ctx;
};
const fakeIDB = (data) => ({ open(n) { const r = {}; setTimeout(() => { if (data[n]) { r.result = { transaction: () => ({ objectStore: () => ({ getAll() { const q = {}; setTimeout(() => { q.result = data[n]; q.onsuccess && q.onsuccess(); }); return q; } }) }), close() {} }; r.onsuccess && r.onsuccess(); } else { r.onupgradeneeded && r.onupgradeneeded(); r.onerror && r.onerror({ preventDefault() {} }); } }); return r; } });
const counts = (c) => new Promise(r => c.QSTATS.runCounts(r));

test('parties par joueur : chaque joueur est compte depuis sa propre base ; un joueur sans base a 0', async () => {
  const data = { qsv_stats_pa: [{ k: 'run' }, { k: 'run' }, { k: 'end', win: 1 }, { k: 'a' }], qsv_stats_pc: [{ k: 'run' }, { k: 'end', win: 0 }] };
  const c = boot({ indexedDB: fakeIDB(data), QPROF: { list: () => [{ id: 'pa', name: 'Ana', online: true }, { id: 'pb', name: 'Bob' }, { id: 'pc', name: 'Cléo' }], current: () => null } });
  const R = await counts(c); assert.strictEqual(JSON.stringify(R.map(r => [r.name, r.runs, r.ends, r.wins])), JSON.stringify([['Ana', 2, 1, 1], ['Bob', 0, 0, 0], ['Cléo', 1, 1, 0]])); assert.strictEqual(R[0].online, true);
});
test('parties par joueur : le joueur actif est compte avec la base courante ; le joueur d\'avant les profils n\'est lisible que s\'il est actif', async () => {
  const c = boot({ QPROF: { list: () => [{ id: 'pl', name: 'Ancien', legacy: true }, { id: 'pa', name: 'Ana' }], current: () => ({ id: 'pa' }) } });
  vm.runInContext("run={order:[0],i:0,hp:4,ok:0,en:null};", c); c.QSTATS.log({ k: 'run' }); c.QSTATS.log({ k: 'run' }); c.QSTATS.log({ k: 'end', win: 1 });
  const R = await counts(c); assert.strictEqual(R.find(r => r.name === 'Ana').runs, 2); assert.strictEqual(R.find(r => r.name === 'Ana').cur, true); assert.strictEqual(R.find(r => r.name === 'Ancien').runs, null);
  const d = boot({ QPROF: { list: () => [{ id: 'pl', name: 'Ancien', legacy: true }], current: () => ({ id: 'pl' }) } }); d.QSTATS.log({ k: 'run' }); assert.strictEqual((await counts(d))[0].runs, 1);
});
test('parties par joueur : sans profils, rien n\'est ajoute (les statistiques d\'avant continuent de fonctionner)', async () => {
  const c = boot(); assert.strictEqual(await counts(c), null);
});
test('parties par joueur : l\'ecran admin affiche la section « Parties par joueur » juste apres la vue d\'ensemble', async () => {
  const c = boot(); c.QSTATS.runCounts = (cb) => cb([{ name: 'Bob', runs: 1, online: false, cur: false }, { name: 'Ana', runs: 5, online: true, cur: true }, { name: 'Ancien', runs: null }]);
  c.QSTATS.open(); await new Promise(r => setTimeout(r, 50));
  const els = vm.runInContext('window.__set', c), sec = els.find(e => e.html && e.html.includes('Parties par joueur')); assert.ok(sec, 'section absente');
  assert.ok(sec.kids.length === 1, 'graphique des parties absent'); assert.ok(els.indexOf(sec) === 2, 'placee juste apres la vue d\'ensemble');
});
test('parties par joueur : si le comptage echoue, l\'ecran admin s\'affiche quand meme', async () => {
  const c = boot(); c.QSTATS.runCounts = () => { throw new Error('boom'); }; c.QSTATS.open(); await new Promise(r => setTimeout(r, 50));
  const els = vm.runInContext('window.__set', c); assert.ok(els && els.length >= 8); assert.ok(!els.some(e => e.html && e.html.includes('Parties par joueur')));
});
