/* Le pendentif cyan du collier de fuite (carre bleu ciel a point blanc) ne doit plus etre dessine sur les heros */
'use strict';
const { read } = require('./harness');
test('heros : le pendentif du collier n\'est plus dessine par hero_frames.js', () => {
  const h = read('hero_frames.js');
  assert.ok(!h.includes('#40e0ff'), 'pendentif cyan encore dessine');
  assert.ok(!/if\(st\.amu\)/.test(h), 'dessin du pendentif encore present');
});
test('heros : l\'etat transmis au dessin ne contient plus le pendentif (aussi pour le contre)', () => {
  const h = read('hero_frames.js');
  assert.ok(/window\.heroState=function\(\)\{var o=ohs\.apply\(this,arguments\);if\(o&&typeof o==='object'\)o\.amu=0;return o\}/.test(h));
});
