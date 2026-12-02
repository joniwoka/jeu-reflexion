/* v1.49.24 : contre : le heros reste sur place (mage comprise) et l'ennemi ne se deforme qu'a l'impact du coup */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const src = () => read('counter.js');

test('contre : la distorsion de l\'ennemi n\'est plus declenchee a la parade mais a l\'impact', () => {
  const s = src();
  const parade = /setTimeout\(function\(\)\{if\(!same\(\)\)return;blkT=26;[^\n]*?,200\);/.exec(s), impact = /setTimeout\(function\(\)\{if\(!same\(\)\)return;if\(window\.sfxImpact\)[^\n]*?,760\);/.exec(s);
  assert.ok(parade && impact, 'blocs introuvables');
  assert.ok(!parade[0].includes('DIST='), 'distorsion encore lancee a la parade');
  assert.ok(impact[0].includes('DIST={t0:performance.now(),dur:760}') && impact[0].indexOf('setE()') < impact[0].indexOf('DIST='), 'distorsion absente de l\'impact');
  assert.strictEqual((s.match(/DIST=\{t0:/g) || []).length, 1, 'une seule source de distorsion');
});
test('contre : pendant la riposte le heros n\'est decale qu\'une fois (mage : plus de double recul)', () => {
  const s = src(), a = s.indexOf('function wrapHero(){'), b = s.indexOf('wrapHero();window.addEventListener');
  assert.ok(a > 0 && b > a);
  const run = (hero, st) => {
    const got = []; const ctx = { window: { drawHero: (c, x) => got.push(x), addEventListener() {} }, atk: 11, lunge: () => 100, S: { hero } };
    vm.createContext(ctx); vm.runInContext('var CS=true;function kneelHero(){return false}' + s.slice(a, b) + 'wrapHero();', ctx);
    ctx.window.drawHero({}, 136, 42, 2, st); return got[0];
  };
  assert.strictEqual(run('paladin', { pose: 'attack', p: .5 }), 36, 'le paladin doit etre ramene a sa place');
  assert.strictEqual(run('mage', { pose: 'attack', p: .5 }), 136, 'la mage est deja ramenee par son lancer de boule : pas de 2e soustraction');
  assert.strictEqual(run('mage', { pose: 'attack', p: .5, special: 1 }), 36, 'sort special de la mage : mouvement a corriger comme avant');
});
