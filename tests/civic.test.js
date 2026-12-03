/* v1.50.6 : test civique cache : 200 questions (civic.js + civic2.js) d'apres le livret du citoyen, charge a la demande ; serie de 40 questions posees ; compteur QUESTIONS x/40 */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const loadBank = () => { const ctx = { QUESTIONS: [] }; vm.createContext(ctx); vm.runInContext(read('qbanks.js'), ctx); vm.runInContext(read('civic.js'), ctx); vm.runInContext(read('civic2.js'), ctx); return { ctx, bank: vm.runInContext('QB.civic', ctx) }; };
const SECTIONS = (f) => { const out = []; let cur = null; read(f).split('\n').forEach(l => { if (l.startsWith('# ')) { cur = { t: l.slice(2), n: 0 }; out.push(cur); } else if (cur && l.split('|').length === 6) cur.n++; }); return out; };

test('civic : 200 questions, chacune avec 4 reponses distinctes et une explication, sans doublon', () => {
  const { bank } = loadBank(); assert.strictEqual(bank.length, 200);
  bank.forEach((q, i) => { assert.ok(q.q.length > 15, 'question ' + (i + 1)); assert.strictEqual(q.a.length, 4); assert.strictEqual(new Set(q.a).size, 4, 'reponses identiques : ' + q.q); q.a.forEach(a => assert.ok(a.trim().length > 0 && !a.includes('|'))); assert.ok(q.e.length > 15, 'explication : ' + q.q); });
  assert.strictEqual(new Set(bank.map(q => q.q)).size, 200, 'questions en double');
});
test('civic : chaque fichier respecte la repartition de l\'examen (27 / 15 / 27 / 20 / 11 sur 100, soit 54 / 30 / 54 / 40 / 22 sur 200)', () => {
  const a = SECTIONS('civic.js'), b = SECTIONS('civic2.js'); [a, b].forEach(s => { assert.strictEqual(s.length, 5); assert.deepStrictEqual(s.map(x => x.n), [27, 15, 27, 20, 11]); });
  assert.deepStrictEqual(a.map(x => x.t), b.map(x => x.t));
  assert.ok(/valeurs/i.test(a[0].t) && /institutionnel/i.test(a[1].t) && /Droits/.test(a[2].t) && /Histoire/.test(a[3].t) && /Vivre/.test(a[4].t));
});
test('civic : les reperes chiffres du livret sont presents (577 deputes, 348 senateurs, 101 departements, 500 parrainages)', () => {
  const { bank } = loadBank(), all = JSON.stringify(bank);
  ['577', '348', '101', '500'].forEach(n => assert.ok(all.includes(n), n));
});
test('civic : les fichiers ne sont charges qu\'a la demande (absents de index.html)', () => {
  const h = read('index.html'); assert.ok(!h.includes('civic.js') && !h.includes('civic2.js'), 'civic*.js ne doivent pas etre charges au demarrage'); assert.ok(read('quizmenu.js').includes("'civic.js','civic2.js'"));
});
test('civic : civic2.js n\'agit que si civic.js est deja charge, et une seule fois (pas de double chargement)', () => {
  const ctx = { QUESTIONS: [] }; vm.createContext(ctx); vm.runInContext(read('qbanks.js'), ctx); vm.runInContext(read('civic2.js'), ctx); assert.strictEqual(vm.runInContext('QB.civic', ctx), undefined);
  const { ctx: c2 } = loadBank(); vm.runInContext(read('civic2.js'), c2); assert.strictEqual(vm.runInContext('QB.civic.length', c2), 200);
});
test('civic : le compteur de jeu affiche QUESTIONS x/40 en theme civique et RESPONSES x/15 ailleurs (contrat de hud.js)', () => {
  const h = read('hud.js');
  assert.ok(h.includes("curBank==='civic'") && h.includes("'QUESTIONS'") && h.includes("Math.min(run.asked||0,40)/40") && h.includes("Math.min(run.asked||0,40)+'/40'"));
  assert.ok(h.includes("Math.min(run.ok||0,15)/15") && h.includes("'RÉPONSES'") && h.includes("Math.min(run.ok||0,15)+'/15'"));
});

/* ---- serie de 40 questions posees (theme civique uniquement) ---- */
const serie = (bankName, run) => {
  const ctx = { QUESTIONS: [], calls: [], curBank: bankName }; vm.createContext(ctx);
  vm.runInContext("var run=" + JSON.stringify(run) + ";function next(){calls.push('next:ok='+run.ok)} function end(){calls.push('end')} function spawn(){calls.push('spawn:ok='+run.ok)}", ctx);
  vm.runInContext(read('qbanks.js'), ctx); vm.runInContext(read('civic.js'), ctx); vm.runInContext(read('civic2.js'), ctx);
  return { ctx, calls: () => Array.from(ctx.calls), go: s => vm.runInContext(s, ctx) };
};
test('serie civique : apres 40 questions posees (bien ou mal repondues), la partie se termine', () => {
  const s = serie('civic', { asked: 40, ok: 3, hp: 2 }); s.go('next()'); assert.deepStrictEqual(s.calls(), ['end']);
  const t = serie('civic', { asked: 40, ok: 30, hp: 4 }); t.go('next()'); assert.deepStrictEqual(t.calls(), ['end']);
});
test('serie civique : avant 40 questions, la partie continue meme avec 15 bonnes reponses ou plus (regle des 15 neutralisee)', () => {
  const s = serie('civic', { asked: 39, ok: 15, hp: 4 }); s.go('next()'); assert.deepStrictEqual(s.calls(), ['next:ok=14']); assert.strictEqual(s.go('run.ok'), 15, 'run.ok restitue');
  const t = serie('civic', { asked: 10, ok: 3, hp: 4 }); t.go('next()'); assert.deepStrictEqual(t.calls(), ['next:ok=3']); assert.strictEqual(t.go('run.ok'), 3);
});
test('serie civique : les monstres ne sont pas limites par la regle des 15 bonnes reponses, run.ok restitue', () => {
  const s = serie('civic', { asked: 20, ok: 14, hp: 4 }); s.go('spawn()'); assert.deepStrictEqual(s.calls(), ['spawn:ok=0']); assert.strictEqual(s.go('run.ok'), 14);
});
test('serie civique : a 0 coeur, le jeu d\'origine decide (game over), pas la fin de serie', () => {
  const s = serie('civic', { asked: 40, ok: 3, hp: 0 }); s.go('next()'); assert.deepStrictEqual(s.calls(), ['next:ok=3']);
});
test('serie civique : sans effet sur les autres themes (15 bonnes reponses, rien de masque)', () => {
  for (const b of ['video', 'geo4', 'eng3']) { const s = serie(b, { asked: 40, ok: 15, hp: 4 }); s.go('next()'); s.go('spawn()'); assert.deepStrictEqual(s.calls(), ['next:ok=15', 'spawn:ok=15']); }
});
test('serie civique : partie deja terminee (run.over) => rien de modifie', () => {
  const s = serie('civic', { asked: 40, ok: 15, hp: 4, over: true }); s.go('next()'); assert.deepStrictEqual(s.calls(), ['next:ok=15']);
});

const hookBoot = (opts) => {
  opts = opts || {}; const loads = [], appended = [], picks = [], alerts = [];
  const win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); }, alert: m => alerts.push(m) };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '9.9.9' }, setTimeout: f => f(), alert: win.alert, document: { getElementById: () => null, createElement: t => ({ tag: t, style: {} }), head: { appendChild: c => { appended.push(c); } } }, pickBank: k => picks.push(k) });
  vm.createContext(ctx); vm.runInContext("function redeemCode(raw){return{ok:false,m:'origine:'+raw}}", ctx); if (opts.loaded) vm.runInContext("var QB={civic:new Array(200).fill(1)}", ctx);
  vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f()); return { ctx, appended, picks, alerts, scripts: () => appended.filter(s => s.src), red: (s) => vm.runInContext('redeemCode(' + JSON.stringify(s) + ')', ctx) };
};
test('civic : le code CIVIC (casse et espaces ignores) charge civic.js PUIS civic2.js, puis lance le test ; les autres codes passent a l\'ancien traitement', () => {
  for (const code of ['civic', ' CIVIC ', 'Civic']) {
    const b = hookBoot(); const r = b.red(code); assert.strictEqual(r.ok, true); assert.ok(/200 questions/.test(r.m));
    assert.deepStrictEqual(b.scripts().map(s => s.src), ['civic.js?v=9.9.9']); assert.strictEqual(b.picks.length, 0);
    b.scripts()[0].onload(); assert.deepStrictEqual(b.scripts().map(s => s.src), ['civic.js?v=9.9.9', 'civic2.js?v=9.9.9']); assert.strictEqual(b.picks.length, 0, 'pas avant le second fichier');
    b.scripts()[1].onload(); assert.deepStrictEqual(b.picks, ['civic']);
  }
  const o = hookBoot(); assert.strictEqual(o.red('INFINITY').m, 'origine:INFINITY'); assert.strictEqual(o.scripts().length, 0);
});
test('civic : deja charge (200 questions) => lancement direct ; hors connexion => message clair, sans lancement', () => {
  const b = hookBoot({ loaded: true }); b.red('civic'); assert.strictEqual(b.scripts().length, 0); assert.deepStrictEqual(b.picks, ['civic']);
  const c = hookBoot(); c.red('civic'); c.scripts()[0].onerror(); assert.ok(/Internet/.test(c.alerts[0])); assert.strictEqual(c.picks.length, 0);
  const d = hookBoot(); d.red('civic'); d.scripts()[0].onload(); d.scripts()[1].onerror(); assert.ok(/Internet/.test(d.alerts[0])); assert.strictEqual(d.picks.length, 0);
});
