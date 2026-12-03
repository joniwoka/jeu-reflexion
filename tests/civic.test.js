/* v1.50.2 : test civique cache (code CIVIC) : 100 questions d'apres le livret du citoyen, chargees a la demande */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const loadBank = () => { const ctx = { QUESTIONS: [] }; vm.createContext(ctx); vm.runInContext(read('qbanks.js'), ctx); vm.runInContext(read('civic.js'), ctx); return { ctx, bank: vm.runInContext('QB.civic', ctx) }; };
const SECTIONS = () => { const out = []; let cur = null; read('civic.js').split('\n').forEach(l => { if (l.startsWith('# ')) { cur = { t: l.slice(2), n: 0 }; out.push(cur); } else if (cur && l.split('|').length === 6) cur.n++; }); return out; };

test('civic : 100 questions, chacune avec 4 reponses distinctes et une explication', () => {
  const { bank } = loadBank(); assert.strictEqual(bank.length, 100);
  bank.forEach((q, i) => { assert.ok(q.q.length > 15, 'question ' + (i + 1)); assert.strictEqual(q.a.length, 4); assert.strictEqual(new Set(q.a).size, 4, 'reponses identiques : ' + q.q); q.a.forEach(a => assert.ok(a.trim().length > 0 && !a.includes('|'))); assert.ok(q.e.length > 15, 'explication : ' + q.q); });
  assert.strictEqual(new Set(bank.map(q => q.q)).size, 100, 'questions en double');
});
test('civic : repartition proche de l\'examen officiel (11 / 6 / 11 / 8 / 4 sur 40, soit 27 / 15 / 27 / 20 / 11 sur 100)', () => {
  const s = SECTIONS(); assert.strictEqual(s.length, 5); assert.deepStrictEqual(s.map(x => x.n), [27, 15, 27, 20, 11]);
  assert.ok(/valeurs/i.test(s[0].t) && /institutionnel/i.test(s[1].t) && /Droits/.test(s[2].t) && /Histoire/.test(s[3].t) && /Vivre/.test(s[4].t));
});
test('civic : les reperes chiffres du livret sont presents (577 deputes, 348 senateurs, 101 departements, 500 parrainages)', () => {
  const { bank } = loadBank(), all = JSON.stringify(bank);
  ['577', '348', '101', '500'].forEach(n => assert.ok(all.includes(n), n));
});
test('civic : le fichier n\'est charge qu\'a la demande (absent de index.html), mis en cache a la volee par le service worker', () => {
  assert.ok(!read('index.html').includes('civic.js'), 'civic.js ne doit pas etre charge au demarrage'); assert.ok(read('quizmenu.js').includes("'civic.js?v='"));
});
const hookBoot = (opts) => {
  opts = opts || {}; const loads = [], appended = [], picks = [], alerts = [];
  const win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); }, alert: m => alerts.push(m), setTimeout: f => f() };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '9.9.9' }, setTimeout: f => f(), alert: win.alert, document: { getElementById: () => null, createElement: t => ({ tag: t, style: {} }), head: { appendChild: c => { appended.push(c); } } }, pickBank: k => picks.push(k) });
  vm.createContext(ctx); vm.runInContext("function redeemCode(raw){return{ok:false,m:'origine:'+raw}}", ctx); if (opts.loaded) vm.runInContext("var QB={civic:[1,2,3,4,5]}", ctx);
  vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f()); return { ctx, appended, picks, alerts, red: (s) => vm.runInContext('redeemCode(' + JSON.stringify(s) + ')', ctx) };
};
test('civic : le code CIVIC (casse et espaces ignores) charge civic.js puis lance le test ; les autres codes passent a l\'ancien traitement', () => {
  for (const code of ['civic', ' CIVIC ', 'Civic']) { const b = hookBoot(); const r = b.red(code); assert.strictEqual(r.ok, true); assert.ok(/civique/i.test(r.m)); assert.strictEqual(b.appended.filter(s => s.src).length, 1); assert.strictEqual(b.appended.find(s => s.src).src, 'civic.js?v=9.9.9'); assert.strictEqual(b.picks.length, 0, 'pas avant le chargement'); b.appended.find(s => s.src).onload(); assert.deepStrictEqual(b.picks, ['civic']); }
  const o = hookBoot(); assert.strictEqual(o.red('INFINITY').m, 'origine:INFINITY'); assert.strictEqual(o.appended.filter(s => s.src).length, 0);
});
test('civic : deja charge => lancement direct sans recharger le fichier ; hors connexion => message clair', () => {
  const b = hookBoot({ loaded: true }); b.red('civic'); assert.strictEqual(b.appended.filter(s => s.src).length, 0); assert.deepStrictEqual(b.picks, ['civic']);
  const c = hookBoot(); c.red('civic'); c.appended.find(s => s.src).onerror(); assert.ok(/Internet/.test(c.alerts[0])); assert.strictEqual(c.picks.length, 0);
});
