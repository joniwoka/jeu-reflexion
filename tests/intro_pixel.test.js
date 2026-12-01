/* Ecran de lancement : meme rendu pixel art que le reste du jeu (canvas 320x180 agrandi sans lissage, fondu par paliers) */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const html = () => read('index.html');
const art = () => { const m = /<script>(\(function\(\)\{var iv=0;[\s\S]*?)<\/script>/.exec(html()); assert.ok(m, 'script du dessin introuvable'); return m[1]; };

test('lancement : un canvas 320x180 pixelise remplace le texte flou', () => {
  const h = html();
  assert.ok(/<canvas id="introcv" width="320" height="180"><\/canvas>/.test(h));
  assert.ok(/#intro canvas\{[^}]*image-rendering:pixelated/.test(h), 'rendu non pixelise');
});
test('lancement : plus de flou ni de zoom, les fondus avancent par paliers', () => {
  const h = html(), css = /<style>([\s\S]*?)<\/style>/.exec(h)[1];
  assert.ok(!/blur\(/.test(css), 'flou encore present');
  assert.ok(!/scale\(/.test(css), 'zoom encore present');
  assert.ok(/#intro\{[^}]*transition:opacity 1s steps\(/.test(css) && /animation:itApp 1s steps\(/.test(css) && /animation:itIn [^;}]*steps\(/.test(css));
});
test('lancement : le dessin s\'execute sans erreur et trace le titre en pixels dores', () => {
  const rects = [], fills = new Set(); let err = null, smooth = true;
  const mk = () => { const c = { font: '', fillStyle: '', measureText: t => ({ width: t.length * 7 }), fillText() {},
    getImageData: (x, y, w, h) => { const d = new Uint8ClampedArray(w * h * 4); for (let i = 0; i < w * h; i++) { const cx = i % w, cy = Math.floor(i / w); if (cx > 3 && cx < w - 3 && cy > 3 && cy < h - 3) d[i * 4 + 3] = 255; } return { data: d }; },
    fillRect(x, y, w, h) { rects.push([x, y, w, h]); fills.add(c.fillStyle); } };
    Object.defineProperty(c, 'imageSmoothingEnabled', { set(v) { smooth = v; }, get() { return smooth; } }); return c; };
  const ctx = { Math, document: { getElementById: id => (id === 'introcv' ? { getContext: () => mk() } : null), createElement: () => ({ width: 0, height: 0, getContext: () => mk() }) }, setInterval: () => 1, clearInterval() {} };
  vm.createContext(ctx);
  try { vm.runInContext(art(), ctx); } catch (e) { err = e; }
  assert.strictEqual(err, null, err && err.message);
  assert.strictEqual(smooth, false, 'le lissage doit etre coupe');
  assert.ok(rects.length > 1000, 'dessin trop vide : ' + rects.length);
  assert.ok(fills.has('#ffd830') && fills.has('#fff0a0') && fills.has('#4a1800'), 'titre dore a contour sombre absent');
});
test('lancement : le titre reste « QUÊTE DU SAVOIR » et le canvas existe avant les scripts du fondu', () => {
  const h = html(); assert.ok(h.includes('QUÊTE DU SAVOIR'));
  assert.ok(h.indexOf('id="introcv"') < h.indexOf('<script>(function(){var t0=Date.now()'));
});
