/* Regles de jeu ajoutees dans ux.js : fin de partie, compteur de questions, score, monstre final, toile du heros, texte du contre */
'use strict';
const { createEnv } = require('./harness');

function boot() {
  const e = createEnv();
  e.load('ux.js'); e.fire('load'); e.flush();
  return e;
}
function setRun(e, o) {
  const base = { ok: 0, hp: 4, over: false, boss: false, reg: 0, i: 0, order: [0, 1, 2], en: { kind: 'wolf', hp: 0, max: 3 } };
  e.run('run=' + JSON.stringify(Object.assign(base, o || {})));
}
const has = (calls, s) => calls.some(c => c === s || c.indexOf(s) === 0);

/* ---- fin de partie : 15 bonnes reponses ET dernier monstre vaincu ---- */
test('fin : 15 bonnes reponses et monstre vaincu => la partie se termine', () => {
  const e = boot(); setRun(e, { ok: 15, reg: 9 }); e.run('next()');
  assert.ok(has(e.calls(), 'end')); assert.ok(!has(e.calls(), 'next:'));
});
test('fin : plus de 15 bonnes reponses (ex. 16) et monstre vaincu => fin aussi', () => {
  const e = boot(); setRun(e, { ok: 16 }); e.run('next()'); assert.ok(has(e.calls(), 'end'));
});
test('fin : 14 bonnes reponses => la partie continue meme avec 15 monstres vaincus', () => {
  const e = boot(); setRun(e, { ok: 14, reg: 15 }); e.run('next()');
  assert.ok(!has(e.calls(), 'end')); assert.deepStrictEqual(e.calls(), ['next:reg=14']);
});
test('fin : 15 bonnes reponses mais monstre encore en vie => on termine le monstre', () => {
  const e = boot(); setRun(e, { ok: 15, reg: 9, en: { kind: 'wolf', hp: 1, max: 3 } }); e.run('next()');
  assert.ok(!has(e.calls(), 'end')); assert.ok(has(e.calls(), 'next:'));
});
test('fin : pas de fin automatique pendant le combat de boss', () => {
  const e = boot(); setRun(e, { ok: 20, boss: true }); e.run('next()');
  assert.ok(!has(e.calls(), 'end')); assert.ok(has(e.calls(), 'next:'));
});
test('fin : a 0 coeur le jeu d\'origine decide (game over)', () => {
  const e = boot(); setRun(e, { ok: 20, hp: 0 }); e.run('next()');
  assert.ok(!has(e.calls(), 'end')); assert.ok(has(e.calls(), 'next:'));
});
test('fin : la liste de questions est rallongee quand elle s\'epuise', () => {
  const e = boot(); setRun(e, { order: Array.from({ length: 45 }, (_, i) => i), i: 44, ok: 3 }); e.run('next()');
  assert.strictEqual(e.run('run.order.length'), 90);
});
test('fin : liste de questions intacte tant qu\'il en reste', () => {
  const e = boot(); setRun(e, { order: Array.from({ length: 45 }, (_, i) => i), i: 10 }); e.run('next()');
  assert.strictEqual(e.run('run.order.length'), 45);
});

/* ---- monstre final : juste assez de vie pour tomber a la 15e bonne reponse ---- */
const spawnWith = (ok, extra) => { const e = boot(); setRun(e, Object.assign({ ok }, extra || {})); e.run('spawn()'); return e.run('run.en'); };
test('monstre : au debut de partie, vie normale', () => { const en = spawnWith(0); assert.deepStrictEqual([en.hp, en.max], [3, 3]); });
test('monstre : a 12 bonnes reponses, un monstre a 3 vies garde 3', () => { assert.strictEqual(spawnWith(12).hp, 3); });
test('monstre : a 13 bonnes reponses, 3 vies => 2', () => { const en = spawnWith(13); assert.deepStrictEqual([en.hp, en.max], [2, 2]); });
test('monstre : a 14 bonnes reponses, 3 vies => 1', () => { assert.strictEqual(spawnWith(14).hp, 1); });
test('monstre : jamais moins de 1 vie meme au-dela de 15', () => { assert.strictEqual(spawnWith(17).hp, 1); });
test('monstre : le boss n\'est pas limite', () => {
  const e = boot(); setRun(e, { ok: 14, boss: true, fakeSpawn: { kind: 'dragon', hp: 5, max: 5 } }); e.run('spawn()');
  assert.strictEqual(e.run('run.en.hp'), 5);
});

/* ---- compteur de questions repondues ---- */
const btn = (disabled) => { const b = { disabled: !!disabled, added: [], classList: { add(c) { b.added.push(c); }, contains: () => false }, style: { setProperty() {} } }; return b; };
const target = (b, isAns) => ({ closest: s => (s === 'button' ? b : s === 'button.ans' && isAns ? b : null) });
test('questions repondues : un clic sur une reponse compte 1', () => {
  const e = boot(); setRun(e, {}); const b = btn(); e.click(target(b, true));
  assert.strictEqual(e.run('run.asked'), 1); assert.ok(b.added.includes('picked'));
});
test('questions repondues : un bouton deja desactive ne compte pas', () => {
  const e = boot(); setRun(e, {}); e.click(target(btn(true), true)); assert.ok(!e.run('run.asked'));
});
test('questions repondues : un bouton qui n\'est pas une reponse ne compte pas', () => {
  const e = boot(); setRun(e, {}); e.click(target(btn(), false)); assert.ok(!e.run('run.asked'));
});
test('questions repondues : plusieurs clics s\'additionnent', () => {
  const e = boot(); setRun(e, {}); for (let i = 0; i < 4; i++) e.click(target(btn(), true));
  assert.strictEqual(e.run('run.asked'), 4);
});

/* ---- message de fin ---- */
const endText = (ok, asked) => { const e = boot(); setRun(e, { ok, asked }); e.run('end()'); return e.scr.firstElementChild.innerHTML; };
test('score : « 15 bonnes reponses sur 19 questions »', () => { assert.ok(endText(15, 19).includes('Score : 15 bonnes réponses sur 19 questions')); });
test('score : le total n\'est jamais inferieur au nombre de bonnes reponses', () => { assert.ok(endText(9, 3).includes('9 bonnes réponses sur 9 questions')); });
test('score : accords au singulier', () => { assert.ok(endText(1, 1).includes('Score : 1 bonne réponse sur 1 question')); });
test('score : le reste du message (or, titre) est conserve', () => { const h = endText(15, 19); assert.ok(h.includes('<h2>Victoire</h2>') && h.includes('Or')); });

/* ---- texte du contre ---- */
test('contre : le texte long est remplace par « CONTRE ! »', () => {
  const e = boot(); e.run('cx.fillText("CONTRE : TOUCHE LE HÉROS !",10,10)'); e.run('cx.fillText("Autre",1,1)');
  assert.deepStrictEqual(e.texts, ['👇 CONTRE !', 'Autre']);
});

/* ---- toile d'araignee sur le heros paralyse ---- */
const webCalls = (setup, sc) => { const e = boot(); setRun(e, {}); e.run(setup); e.run('calls.length=0;drawHero(c2,10,10,' + (sc || 2) + ',{})'); return e.calls(); };
test('toile : dessinee par-dessus le heros quand il est paralyse', () => { assert.deepStrictEqual(webCalls('mode="quiz";run.web=2'), ['hero', 'web']); });
test('toile : absente quand le heros n\'est pas paralyse', () => { assert.deepStrictEqual(webCalls('mode="quiz";run.web=0'), ['hero']); });
test('toile : absente hors combat (menus)', () => { assert.deepStrictEqual(webCalls('mode="home";run.web=2'), ['hero']); });
test('toile : absente sur les petits portraits (echelle differente de 2)', () => { assert.deepStrictEqual(webCalls('mode="quiz";run.web=2', 1), ['hero']); });
