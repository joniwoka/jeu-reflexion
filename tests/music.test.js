/* Musique : thème doux des menus, silence en galerie / salle de musique / apres le jingle, coupure nette entre pistes */
'use strict';
const { createEnv, read } = require('./harness');

function boot() { const e = createEnv(); e.load('ux.js'); e.fire('load'); e.flush(); return e; }
const last = e => e.calls().slice(-1)[0];

test('musique : accueil et arsenal jouent le theme doux (piste « title »)', () => {
  const e = boot(); e.run('play("home")'); assert.strictEqual(last(e), 'play:title');
  e.run('arsenal();play("shop")'); assert.strictEqual(last(e), 'play:title');
});
test('musique : les autres pistes ne sont pas touchees (combat, boss, morceaux)', () => {
  const e = boot(); ['quiz', 'boss', 'gameover', 'bn3'].forEach(n => { e.run('play("' + n + '")'); assert.strictEqual(last(e), 'play:' + n); });
});
test('musique : silence dans la galerie', () => {
  const e = boot(); e.run('gallery();play("shop")');
  assert.strictEqual(e.run('cur'), '__end'); assert.ok(!e.calls().includes('play:shop') && !e.calls().includes('play:title'));
});
test('musique : silence dans la salle de musique, mais un morceau choisi se joue', () => {
  const e = boot(); e.run('music();play("shop")'); assert.strictEqual(e.run('cur'), '__end');
  e.run('play("bn1")'); assert.strictEqual(last(e), 'play:bn1');
  e.run('play("shop")'); assert.strictEqual(e.run('cur'), '__end');
});
test('musique : en quittant la salle de musique pour l\'arsenal, le theme doux revient', () => {
  const e = boot(); e.run('music();play("shop");arsenal();play("shop")'); assert.strictEqual(last(e), 'play:title');
});
test('musique : apres les jingles de victoire et de defaite, silence (plus de reprise du menu)', () => {
  const e = boot(); assert.strictEqual(e.run('TRK.victory.next'), '__end'); assert.strictEqual(e.run('TRK.defeat.next'), '__end');
  e.run('play("victory");play("__end")'); assert.strictEqual(e.run('cur'), '__end');
});
test('musique : un changement de piste coupe net les notes de l\'ancienne', () => {
  const e = boot(); e.run('play("title")'); e.run('var oldDry=dry'); e.run('play("quiz")');
  assert.strictEqual(e.run('oldDry.cut'), true); assert.strictEqual(e.run('dry!==oldDry'), true);
});
test('musique : relancer la meme piste ne coupe rien', () => {
  const e = boot(); e.run('play("title")'); e.run('var oldDry=dry'); e.run('play("title")');
  assert.strictEqual(e.run('oldDry.cut'), false);
});

/* ---- le theme doux se construit avec le vrai moteur musical (music.js + music2.js) ---- */
function engine() {
  const e = createEnv({ music: false, items: true });
  e.load('music.js'); e.load('music2.js'); e.load('ux.js'); e.load('items13.js');
  return e;
}
test('theme doux : se construit (48 mesures de 16 pas)', () => {
  const b = engine().run('build(TRK.title)');
  assert.strictEqual(b.len, 48 * 16); assert.strictEqual(b.ev.length, b.len); assert.ok(b.ev.some(x => x.length > 0));
});
test('theme doux : calme, aucune percussion (grosse caisse, caisse claire, charleston, cymbale, tom, tambourin)', () => {
  const b = engine().run('build(TRK.title)');
  const kinds = new Set(); b.ev.forEach(step => step.forEach(x => kinds.add(x.k)));
  const perc = ['k', 's', 'h', 'o', 'c', 't', 'b'].filter(k => kinds.has(k));
  assert.deepStrictEqual(perc, []);
});
test('theme doux : seulement flute, cor, piano, harpe et basse', () => {
  const b = engine().run('build(TRK.title)'); const ins = new Set();
  b.ev.forEach(step => step.forEach(x => { if (x.k === 'n') ins.add(x.i); }));
  [...ins].forEach(i => assert.ok(['flute', 'horn', 'piano', 'harp', 'bass'].includes(i), 'instrument inattendu : ' + i));
});
test('theme doux : tonalite majeure, melodie dans la gamme de sol majeur et dans la tessiture', () => {
  const b = engine().run('build(TRK.title)'); const G = [7, 9, 11, 0, 2, 4, 6]; let n = 0;
  b.ev.forEach(step => step.forEach(x => { if (x.k === 'n' && x.i === 'flute') { n++; assert.ok(G.includes(x.m % 12), 'note hors gamme : ' + x.m); assert.ok(x.m >= 60 && x.m <= 86, 'hors tessiture : ' + x.m); } }));
  assert.ok(n > 40, 'melodie trop courte : ' + n + ' notes');
});
test('theme doux : tempo lent (moins de 80 pulsations par minute) et en boucle', () => {
  const e = engine(); assert.ok(e.run('TRK.title.bpm') < 80); assert.strictEqual(e.run('TRK.title.loop'), 1);
});
