/* v1.50.12 : theme Francais (CM1 - CM2) : 100 questions bien formees, chargees a la demande par une tuile du menu */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const loadBank = () => { const ctx = { QUESTIONS: [] }; vm.createContext(ctx); vm.runInContext(read('qbanks.js'), ctx); vm.runInContext(read('q_fr.js'), ctx); return vm.runInContext('QB.fr', ctx); };
test('francais : 100 questions, 4 reponses distinctes, une explication, sans doublon', () => {
  const b = loadBank(); assert.strictEqual(b.length, 100);
  b.forEach(q => { assert.ok(q.q.length > 15, q.q); assert.strictEqual(q.a.length, 4); assert.strictEqual(new Set(q.a).size, 4, q.q); q.a.forEach(a => assert.ok(a.trim().length > 0 && !a.includes('|'))); assert.ok(q.e.trim().length > 15, 'explication : ' + q.q); });
  assert.strictEqual(new Set(b.map(q => q.q)).size, 100, 'questions en double');
});
test('francais : chargement unique (un second chargement ne duplique rien) et les themes existants sont intacts', () => {
  const ctx = { QUESTIONS: [] }; vm.createContext(ctx); vm.runInContext(read('qbanks.js'), ctx); vm.runInContext(read('q_fr.js'), ctx); vm.runInContext(read('q_fr.js'), ctx);
  assert.strictEqual(vm.runInContext('QB.fr.length', ctx), 100); assert.strictEqual(vm.runInContext('QB.civic', ctx), undefined);
});
test('francais : q_fr.js n\'est pas charge au demarrage (absent de index.html), la tuile le charge a la demande', () => {
  assert.ok(!read('index.html').includes('q_fr.js')); assert.ok(read('quizmenu.js').includes("'q_fr.js?v='"));
});
const boot = (withQB) => {
  const loads = [], heads = [], picks = [];
  const node = (t) => ({ tagName: t.toUpperCase(), className: '', textContent: '', innerHTML: '', id: '', style: { setProperty() {} }, children: [], parentNode: null, appendChild(c) { this.children.push(c); c.parentNode = this; return c; }, click() { if (this.fn) this.fn(this); } });
  const scr = node('div'); scr.replaceChild = function (n, o) { this.children[this.children.indexOf(o)] = n; }; scr.insertBefore = function (n, r) { this.children.splice(Math.max(0, this.children.indexOf(r)), 0, n); }; scr.querySelector = () => null;
  const win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '9' }, scr, setTimeout: f => f(), document: { getElementById: () => null, createElement: t => node(t), head: { appendChild: c => heads.push(c) } } });
  vm.createContext(ctx);
  vm.runInContext((withQB ? "var QB={fr:[]};" : "") + "function pickBank(k){picks.push(k)} var picks=[];function btn(l,fn,c){var b=document.createElement('button');b.innerHTML=l;b.className='win '+(c||'');b.fn=fn;return b}function box(h){var d=document.createElement('div');d.innerHTML=h;return d}function set(){scr.children=[].slice.call(arguments)}" +
    "function themePick(){set(box('<h2>Choisis</h2>'),btn(\"🎮 Jeux vidéo <span class='dim'>(312 questions)</span>\",function(){pickBank('video')},'menu'),btn('◀ Menu principal',title,'menu'))}" +
    "function title(){set(box('t'),btn('⚔ Commencer la partie',themePick,'cta'))}", ctx);
  vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f()); return { ctx, scr, heads, picks: () => Array.from(vm.runInContext('picks', ctx)) };
};
test('francais : la tuile « Français » apparait apres les autres themes quand le registre des themes existe', () => {
  const e = boot(true); e.ctx.title(); const grid = e.scr.children.find(c => c.className === 'qzw').children[2];
  assert.strictEqual(grid.children.length, 2); assert.strictEqual(grid.children[1].children[1].textContent, 'Français'); assert.strictEqual(grid.children[1].children[2].textContent, 'CM1 · CM2 · 100 questions');
});
test('francais : sans registre des themes (QB), aucune tuile ajoutee ; le joueur « test » ne la voit pas', () => {
  const e = boot(false); e.ctx.title(); assert.strictEqual(e.scr.children.find(c => c.className === 'qzw').children[2].children.length, 1);
  const t = boot(true); t.ctx.QPROF = { current: () => ({ name: 'test' }) }; t.ctx.title(); const g = t.scr.children.find(c => c.className === 'qzw').children[2];
  assert.strictEqual(g.children.length, 1); assert.strictEqual(g.children[0].children[1].textContent, 'Test civique');
});
test('francais : cliquer sur la tuile charge q_fr.js puis lance le theme « fr » ; hors connexion, message clair', () => {
  const e = boot(true); e.ctx.title(); const tile = e.scr.children.find(c => c.className === 'qzw').children[2].children[1]; tile.click();
  const s = e.heads.filter(h => h.src); assert.strictEqual(s.length, 1); assert.strictEqual(s[0].src, 'q_fr.js?v=9'); assert.deepStrictEqual(e.picks(), []);
  s[0].onload(); assert.deepStrictEqual(e.picks(), ['fr']);
  const f = boot(true); const alerts = []; f.ctx.alert = m => alerts.push(m); f.ctx.title(); f.scr.children.find(c => c.className === 'qzw').children[2].children[1].click(); f.heads.filter(h => h.src)[0].onerror();
  assert.ok(/Internet/.test(alerts[0])); assert.deepStrictEqual(f.picks(), []);
  const g = boot(true); g.ctx.QB.fr = new Array(100).fill(1); g.ctx.title(); g.scr.children.find(c => c.className === 'qzw').children[2].children[1].click(); assert.deepStrictEqual(g.picks(), ['fr']); assert.strictEqual(g.heads.filter(h => h.src).length, 0, 'deja charge : pas de rechargement');
});
