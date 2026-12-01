/* Textes d'interface : plus de « Garcon / Fille » dans le choix du heros, sous-titre de l'accueil supprime */
'use strict';
const { createEnv } = require('./harness');

function boot() { const e = createEnv({ items: true }); e.load('items13.js'); return e; }
function clean(e, valeurs) {
  const nodes = valeurs.map(v => ({ firstChild: { nodeType: 3, nodeValue: v } }));
  e.scr.querySelectorAll = () => nodes;
  e.ctx.__mo[e.ctx.__mo.length - 1].cb();
  return nodes.map(n => n.firstChild.nodeValue);
}
test('heros : « Garcon. » retire de la description du paladin', () => {
  assert.deepStrictEqual(clean(boot(), ['Garçon. Polyvalent, à l\'aise face aux ennemis au sol.']), ['Polyvalent, à l\'aise face aux ennemis au sol.']);
});
test('heros : « Fille. » retire de la description du mage, majuscule conservee', () => {
  assert.deepStrictEqual(clean(boot(), ['Fille. Sorts bien plus puissants.']), ['Sorts bien plus puissants.']);
});
test('heros : variantes (sans cedille, deux-points, minuscules) aussi retirees', () => {
  assert.deepStrictEqual(clean(boot(), ['Garcon: test', 'fille. autre']), ['Test', 'Autre']);
});
test('heros : un texte qui contient « fille » ailleurs n\'est pas touche', () => {
  const t = ['Une fille traverse la rue.', 'Le garçon et la fille.', 'Fillette. Texte'];
  assert.deepStrictEqual(clean(boot(), t), t);
});
test('accueil : le sous-titre est remplace par une image vide (1x1), le titre est conserve', () => {
  const e = boot(); assert.deepStrictEqual([e.run('TXH.s.width'), e.run('TXH.s.height')], [1, 1]);
  assert.ok(e.run('TXH.t.text').includes('QUÊTE DU SAVOIR'));
});
