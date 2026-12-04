/* v1.50.14 : 3e heros « Brigand » : planche integree, remplacement du sprite du paladin, cartes de choix */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const node = (t, cls, html) => ({ tagName: t.toUpperCase(), className: cls || '', innerHTML: html || '', style: {}, children: [], appendChild(c) { this.children.push(c); return c; }, querySelector(s) { const k = s.slice(1); return this.children.find(c => (' ' + c.className + ' ').includes(' ' + k + ' ')) || null; } });
const boot = (hero, loaded) => {
  const loads = [], draws = [], log = [];
  class Img { constructor() { this.tagName = 'IMG'; } set src(v) { this._s = v; this.complete = loaded !== false; this.naturalWidth = loaded !== false ? 448 : 0; } get src() { return this._s; } }
  class Ctx2D { drawImage(im) { draws.push(im); } }
  const win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); }, CanvasRenderingContext2D: Ctx2D };
  const row = node('div', 'hrow'); const scr = node('div'); scr.children.push(row);
  const ctx = Object.assign(win, { window: win, Image: Img, scr, log });
  vm.createContext(ctx);
  vm.runInContext("var S={hero:'" + hero + "'};function save(){log.push('save')}function btn(l,fn,c){var b={tagName:'BUTTON',innerHTML:l,className:c,style:{},fn:fn};return b}\n" +
    "function themePick(){log.push('theme');scr.children[0].children=[btn('P',0,'hsel'),btn('M',0,'hsel')]}function arsenal(){log.push('arsenal');scr.children[0].children=[btn('P',0,'hsel'),btn('M',0,'hsel')]}", ctx);
  vm.runInContext(read('rogue.js'), ctx); loads.forEach(f => f());
  const g = (src) => ({ tagName: 'IMG', src, __pal: undefined }); const c2 = new Ctx2D();
  return { ctx, row, log, draws, c2, g, go: s => vm.runInContext(s, ctx), Ctx2D };
};
const b64 = () => { const m = /base64,'\+\[([\s\S]*?)\]\.join/.exec(read('rogue.js')); return m[1].split(',').map(s => s.trim().replace(/^'|'$/g, '')).join(''); };
const crcT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc = (buf) => { let c = 0xFFFFFFFF; for (const b of buf) c = crcT[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
test('brigand : la planche integree est un PNG valide de 448x46 (8 images de 56x46), chunks et CRC corrects', () => {
  const d = Buffer.from(b64(), 'base64'); assert.strictEqual(d.slice(0, 8).toString('hex'), '89504e470d0a1a0a');
  let p = 8, names = []; while (p < d.length) { const len = d.readUInt32BE(p), name = d.slice(p + 4, p + 8).toString(), body = d.slice(p + 4, p + 8 + len); assert.strictEqual(crc(body), d.readUInt32BE(p + 8 + len), 'CRC ' + name); names.push(name); if (name === 'IHDR') { assert.strictEqual(d.readUInt32BE(p + 8), 448); assert.strictEqual(d.readUInt32BE(p + 12), 46); } p += 12 + len; }
  assert.strictEqual(names[0], 'IHDR'); assert.ok(names.includes('PLTE') && names.includes('tRNS') && names.includes('IDAT')); assert.strictEqual(names[names.length - 1], 'IEND');
  const idat = require('zlib').inflateSync(Buffer.concat((() => { const o = []; let q = 8; while (q < d.length) { const l = d.readUInt32BE(q), n = d.slice(q + 4, q + 8).toString(); if (n === 'IDAT') o.push(d.slice(q + 8, q + 8 + l)); q += 12 + l; } return o; })())); assert.strictEqual(idat.length, 46 * (1 + 448));
});
test('brigand : choisi, il remplace seulement l\'image du paladin (les autres images et canvas restent intacts)', () => {
  const e = boot('rogue'); const proto = e.Ctx2D.prototype, pal = e.g('hero_paladin.png?v=1'), mage = e.g('hero_mage.png?v=1'), cv = { tagName: 'CANVAS' };
  proto.drawImage.call(e.c2, pal, 0, 0); proto.drawImage.call(e.c2, mage, 0, 0); proto.drawImage.call(e.c2, cv, 0, 0);
  assert.ok(e.draws[0] !== pal && /^data:image\/png;base64,/.test(e.draws[0].src)); assert.strictEqual(e.draws[1], mage); assert.strictEqual(e.draws[2], cv);
});
test('brigand : paladin et mage gardent leurs sprites ; image pas encore chargee = paladin affiche', () => {
  ['paladin', 'mage'].forEach(h => { const e = boot(h), pal = e.g('hero_paladin.png?v=1'); e.Ctx2D.prototype.drawImage.call(e.c2, pal, 0, 0); assert.strictEqual(e.draws[0], pal); });
  const n = boot('rogue', false), pal = n.g('hero_paladin.png'); n.Ctx2D.prototype.drawImage.call(n.c2, pal, 1, 2); assert.strictEqual(n.draws[0], pal);
});
test('brigand : une carte « Brigand » s\'ajoute au choix du heros et a l\'Arsenal ; un clic le selectionne et reaffiche l\'ecran', () => {
  const e = boot('paladin'); e.go('themePick()'); assert.strictEqual(e.row.children.length, 3); const c = e.row.children[2];
  assert.ok(/Brigand/.test(c.innerHTML) && /rgb/.test(c.className) && !/ sel/.test(c.className) && c.style.gridColumn === '1/-1' && /dim/.test(c.innerHTML));
  c.fn(); assert.strictEqual(e.go('S.hero'), 'rogue'); assert.deepStrictEqual(e.log, ['theme', 'save', 'theme']);
  assert.ok(/ sel/.test(e.row.children[2].className), 'carte selectionnee');
  const a = boot('mage'); a.go('arsenal()'); assert.strictEqual(a.row.children.length, 3); assert.ok(!/dim/.test(a.row.children[2].innerHTML)); a.row.children[2].fn(); assert.strictEqual(a.go('S.hero'), 'rogue'); assert.deepStrictEqual(a.log, ['arsenal', 'save', 'arsenal']);
});
test('brigand : jamais deux cartes sur le meme ecran, et rogue.js est charge avant hdpatch.js', () => {
  const e = boot('paladin'); e.go('themePick()'); e.go('arsenal()'); assert.strictEqual(e.row.children.length, 3);
  const h = read('index.html'); assert.ok(h.indexOf('rogue.js') > h.indexOf('version.js') && h.indexOf('rogue.js') < h.indexOf('hdpatch.js'));
  assert.ok(read('sw.js').includes("'rogue.js'"));
});
