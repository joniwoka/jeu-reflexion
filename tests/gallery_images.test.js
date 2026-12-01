/* Galerie : illustrations en fichiers images (racine du depot) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { read, ROOT } = require('./harness');
const src = () => read('gallery_img.js');
const files = () => { const o = []; let m; const re = /f:"([^"]+)"/g, s = src(); while ((m = re.exec(s))) o.push(m[1]); return o; };

test('galerie : 6 illustrations, ids uniques, tous les fichiers images existent a la racine', () => {
  const f = files(); assert.strictEqual(f.length, 6);
  const ids = (src().match(/id:"(i\d)"/g) || []); assert.strictEqual(new Set(ids).size, 6);
  f.forEach(n => assert.ok(fs.existsSync(path.join(ROOT, n)), 'image absente : ' + n));
});
test('galerie : charge apres counter.js et avant items13.js (qui reste le dernier)', () => {
  const h = read('index.html'), s = (h.match(/<script src="([^"]+)"/g) || []).map(x => /"([^"]+)"/.exec(x)[1]);
  assert.ok(s.indexOf('counter.js') < s.indexOf('gallery_img.js') && s.indexOf('gallery_img.js') < s.indexOf('items13.js'));
  assert.strictEqual(s[s.length - 1], 'items13.js');
  assert.ok(read('sw.js').includes("'gallery_img.js'"), 'absent du cache hors ligne');
});
test('galerie : vide l\'ancienne liste, puis affiche chaque image dans son canvas (proportions conservees)', () => {
  const drawn = [], urls = [], cvs = {};
  const mk = id => (cvs[id] = { width: 160, height: 90, style: {}, getContext: () => ({ fillRect() {}, fillText() {}, drawImage: (im, x, y, w, h) => drawn.push([id, w, h]) }) });
  class Img { set src(v) { urls.push(v); this.naturalWidth = 1672; this.naturalHeight = 941; if (this.onload) this.onload(); } }
  const ctx = { document: { getElementById: id => cvs[id] || (/^i\d$/.test(id) ? mk(id) : null) }, Image: Img, self: { APP_VERSION: '9.9.9' } };
  vm.createContext(ctx); vm.runInContext('this.window=this;const GAL=[{id:"g1",k:"sword"},{id:"g7"}];var called=0;function gallery(){called++;return 7}', ctx);
  vm.runInContext(src(), ctx);
  assert.strictEqual(vm.runInContext('GAL.length', ctx), 6); assert.strictEqual(vm.runInContext('GAL.some(a=>/^g\\d/.test(a.id))', ctx), false);
  assert.strictEqual(vm.runInContext('gallery()', ctx), 7); assert.strictEqual(vm.runInContext('called', ctx), 1);
  assert.strictEqual(drawn.length, 6); drawn.forEach(d => assert.deepStrictEqual([d[1], d[2]], [640, 360]));
  assert.ok(urls.every(u => /\?v=9\.9\.9$/.test(u)) && urls.some(u => u.includes('%C3%A9') && u.includes('%3A')), 'URL mal encodees : ' + urls[0]);
});
