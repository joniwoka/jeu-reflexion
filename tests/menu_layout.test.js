/* v1.50.6 : menu principal : les themes en tuiles bien visibles, le choix du heros au-dessus des themes, joueur « test » = test civique seul (200 questions, series de 40), sans saisie de code, avec 8 coeurs ; liste des joueurs : la selection passe avant « Nouveau joueur » */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const noop = () => {};
const mkNode = (tag, extra) => Object.assign({ tagName: tag.toUpperCase(), className: '', textContent: '', innerHTML: '', id: '', style: { setProperty(k, v) { this[k] = v; } }, children: [], parentNode: null,
  appendChild(c) { this.children.push(c); c.parentNode = this; return c; }, click() { if (this.fn) this.fn(this); } }, extra || {});
const find = (n, pred) => { for (const c of n.children) { if (pred(c)) return c; const r = find(c, pred); if (r) return r; } return null; };
const findAll = (n, pred, out = []) => { n.children.forEach(c => { if (pred(c)) out.push(c); findAll(c, pred, out); }); return out; };
const hasCls = (n, k) => String(n.className || '').split(' ').includes(k);
const boot = (files, store, sess) => {
  class Storage { constructor() { this.m = new Map(); } getItem(k) { return this.m.has(k) ? this.m.get(k) : null; } setItem(k, v) { this.m.set(k, String(v)); } removeItem(k) { this.m.delete(k); } }
  const ls = new Storage(), ss = new Storage(); Object.entries(store || {}).forEach(([k, v]) => ls.setItem(k, v)); Object.entries(sess || {}).forEach(([k, v]) => ss.setItem(k, v));
  const loads = [], calls = [], styles = [], heads = [];
  const scr = mkNode('div', {
    replaceChild(n, old) { const i = this.children.indexOf(old); this.children[i] = n; n.parentNode = this; },
    insertBefore(n, ref) { const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, n); n.parentNode = this; },
    querySelector(sel) { const t = sel[0] === '#' ? (c => c.id === sel.slice(1)) : (c => hasCls(c, sel.slice(1))); return find(this, t); } });
  const win = { Storage, localStorage: ls, sessionStorage: ss, location: { reload: noop }, confirm: () => true, addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '9.9.9' }, scr, calls, document: { createElement: t => mkNode(t), getElementById: () => null, head: { appendChild: c => { styles.push(c.textContent); heads.push(c); } } }, Promise, Date, Math, JSON, setTimeout, console });
  vm.createContext(ctx);
  vm.runInContext(`
function esc(s){return String(s)}
function box(html){var d=scr_mk('div');d.innerHTML=html;return d}
function btn(label,fn,cls){var b=scr_mk('button');b.innerHTML=label;b.className='win '+(cls||'');b.fn=fn;return b}
function set(){scr.children=[].slice.call(arguments);scr.children.forEach(function(c){c.parentNode=scr})}
function hud(){} function play(){}
var S={hero:'paladin'};
var run=null;
function startQuiz(){run={hp:4,over:false}}
function redeemCode(raw){return{ok:true,m:'origine:'+raw}}
function save(){}
function pickBank(k){calls.push('bank:'+k)}
function levelPick(t){calls.push('level:'+t)}
function codeBox(){var d=box('<b>🔑 Code bonus</b>');var i=scr_mk('input');i.id='codeIn';d.appendChild(i);return d}
function heroBox(){var d=box('<b>🧙 Ton héros</b>');var row=scr_mk('div');row.className='hrow';[['paladin','Paladin'],['mage','Mage']].forEach(function(h){row.appendChild(btn('<b>'+h[1]+'</b>',function(){S.hero=h[0];save();themePick()},'hsel'+(S.hero===h[0]?' sel':'')))});d.appendChild(row);return d}
function themePick(){calls.push('themePick-original');set(box('<h2>Choisis ta quête</h2>'),
btn("🎮 Jeux vidéo <span class='dim'>(312 questions)</span>",function(){pickBank('video')},'menu'),
btn("🌍 Géographie <span class='dim'>(4e · 3e · Seconde)</span>",function(){levelPick('geo')},'menu'),
btn("📜 Histoire <span class='dim'>(4e · 3e · Seconde)</span>",function(){levelPick('his')},'menu'),
btn("🇬🇧 Anglais · 3e <span class='dim'>(120 questions)</span>",function(){pickBank('eng3')},'menu'),
codeBox(),btn('◀ Menu principal',title,'menu'));scr.children.splice(1,0,heroBox());scr.children[1].parentNode=scr}
function title(){calls.push('title-original');var tiles=scr_mk('div');tiles.className='tiles';['Arsenal','Musique','Galerie','Options','Accueil'].forEach(function(n){tiles.appendChild(btn('<b>x</b>'+n,function(){calls.push('util:'+n)},'tile'))});
set(box('<h2>Quête du Savoir</h2>'),btn('⚔ Commencer la partie',themePick,'cta'),tiles)}
function home(){set(box('Accueil'),btn('Commencer',title,'menu'))}`.replace(/scr_mk/g, '__mk'), Object.assign(ctx, { __mk: t => mkNode(t) }));
  files.forEach(f => vm.runInContext(read(f), ctx));
  return { ctx, ls, ss, scr, calls, styles, heads, fire: () => loads.forEach(f => f()) };
};
const txt = (n) => String(n.innerHTML || '') + n.children.map(txt).join(' ');
const wait = (ms) => new Promise(r => setTimeout(r, ms));

test('menu principal : les themes sont de grandes tuiles avec icone, nom et nombre de questions', () => {
  const e = boot(['quizmenu.js']); e.fire(); e.ctx.title();
  const grid = find(e.scr, n => hasCls(n, 'qz')); assert.ok(grid, 'grille des themes absente'); assert.strictEqual(grid.children.length, 4);
  const t = grid.children.map(b => ({ i: b.children[0].textContent, n: b.children[1].textContent, s: b.children[2] && b.children[2].textContent }));
  assert.deepStrictEqual(t[0], { i: '🎮', n: 'Jeux vidéo', s: '312 questions' }); assert.deepStrictEqual(t[1], { i: '🌍', n: 'Géographie', s: '4e · 3e · Seconde' });
  assert.deepStrictEqual(t[3], { i: '🇬🇧', n: 'Anglais · 3e', s: '120 questions' });
  grid.children.forEach(b => { assert.ok(hasCls(b, 'qzt')); assert.ok(b.style['--qc'], 'couleur de tuile absente'); });
  assert.ok(!e.scr.children.some(c => c.tagName === 'BUTTON' && /Commencer/.test(c.innerHTML)), 'le gros bouton « Commencer » doit etre remplace par les themes');
  assert.ok(find(e.scr, n => hasCls(n, 'tiles')), 'les petites tuiles Arsenal/Musique... restent');
});
test('menu principal : les themes sont places avant les petites tuiles utilitaires', () => {
  const e = boot(['quizmenu.js']); e.fire(); e.ctx.title(); const k = e.scr.children;
  const iq = k.findIndex(c => hasCls(c, 'qzw')), iu = k.findIndex(c => hasCls(c, 'tiles')); assert.ok(iq >= 0 && iu > iq);
});
test('menu principal : chaque tuile lance le meme theme qu\'avant (boutons d\'origine reutilises)', () => {
  const e = boot(['quizmenu.js']); e.fire(); e.ctx.title(); const g = find(e.scr, n => hasCls(n, 'qz'));
  g.children[0].click(); g.children[1].click(); g.children[2].click(); g.children[3].click();
  assert.deepStrictEqual(Array.from(e.calls).filter(c => /^(bank|level):/.test(c)), ['bank:video', 'level:geo', 'level:his', 'bank:eng3']);
});
test('menu principal : le code bonus reste accessible et il n\'y a pas de bouton « Retour » parmi les themes', () => {
  const e = boot(['quizmenu.js']); e.fire(); e.ctx.title();
  assert.ok(e.scr.querySelector('#codeIn'), 'saisie du code bonus perdue (code STATS...)'); assert.ok(!/Menu principal/.test(txt(find(e.scr, n => hasCls(n, 'qz')))));
  assert.strictEqual(findAll(e.scr, n => n.id === 'codeIn').length, 1);
});
test('menu principal : le choix du heros (Paladin / Mage) est AU-DESSUS des themes et fonctionne', () => {
  const e = boot(['quizmenu.js']); e.fire(); e.ctx.title(); const k = e.scr.children;
  const ih = k.findIndex(c => String(c.innerHTML).includes('Ton héros')), iq = k.findIndex(c => hasCls(c, 'qzw')); assert.ok(ih >= 0, 'le choix du heros a disparu'); assert.ok(ih < iq, 'le heros doit etre au-dessus des themes');
  const hb = k[ih], mage = findAll(hb, n => n.tagName === 'BUTTON').find(b => /Mage/.test(b.innerHTML)); assert.ok(mage); mage.click();
  assert.strictEqual(vm.runInContext('S.hero', e.ctx), 'mage');
  const k2 = e.scr.children, ih2 = k2.findIndex(c => String(c.innerHTML).includes('Ton héros')), iq2 = k2.findIndex(c => hasCls(c, 'qzw')); assert.ok(ih2 >= 0 && ih2 < iq2, 'toujours au-dessus apres le clic');
  assert.ok(findAll(k2[ih2], n => n.tagName === 'BUTTON').find(b => /Mage/.test(b.innerHTML) && hasCls(b, 'sel')), 'le mage apparait selectionne');
  assert.strictEqual(findAll(e.scr, n => String(n.innerHTML).includes('Ton héros')).length, 1);
});
test('menu principal : joueur « test » (casse ignoree) : seul le test civique est propose, sans code', async () => {
  for (const name of ['test', 'Test', ' TEST ']) {
    const e = boot(['quizmenu.js']); e.ctx.QPROF = { current: () => ({ name }) }; e.fire(); e.ctx.title();
    const grid = find(e.scr, n => hasCls(n, 'qz')); assert.strictEqual(grid.children.length, 1, 'un seul theme');
    const b = grid.children[0]; assert.deepStrictEqual([b.children[0].textContent, b.children[1].textContent, b.children[2].textContent], ['🇫🇷', 'Test civique', '200 questions · séries de 40']);
    assert.ok(!findAll(e.scr, n => /Jeux vidéo|Géographie|Histoire|Anglais/.test(String(n.innerHTML) + String(n.textContent))).length, 'aucun autre theme');
    assert.ok(findAll(e.scr, n => String(n.innerHTML).includes('Ton héros')).length === 1, 'le choix du heros reste disponible');
    b.click(); const sc = () => e.heads.filter(h => h.src); assert.ok(sc().length === 1 && /^civic\.js\?v=/.test(sc()[0].src), 'civic.js charge d\'abord');
    sc()[0].onload(); assert.ok(sc().length === 2 && /^civic2\.js\?v=/.test(sc()[1].src), 'puis civic2.js'); sc()[1].onload(); await wait(350);
    assert.deepStrictEqual(Array.from(e.calls).filter(c => /^bank:/.test(c)), ['bank:civic']);
  }
});
test('joueur « test » : plus de zone de saisie de code, et tout code est refuse ; les autres joueurs gardent le code bonus', () => {
  const e = boot(['quizmenu.js']); e.ctx.QPROF = { current: () => ({ name: 'test' }) }; e.fire(); e.ctx.title();
  assert.strictEqual(findAll(e.scr, n => n.id === 'codeIn').length, 0, 'la zone de code doit etre absente'); assert.ok(!/Code bonus/.test(txt(e.scr)));
  for (const c of ['STATS', 'civic', 'INFINITY', 'xyz']) { const r = e.ctx.redeemCode(c); assert.strictEqual(r.ok, false, c); assert.ok(/désactivés/.test(r.m)); }
  const t = boot(['quizmenu.js']); t.ctx.QPROF = { current: () => ({ name: 'Tom' }) }; t.fire(); t.ctx.title();
  assert.strictEqual(findAll(t.scr, n => n.id === 'codeIn').length, 1); assert.strictEqual(t.ctx.redeemCode('xyz').m, 'origine:xyz');
});
test('joueur « test » : 8 coeurs au debut de partie (vie et maximum) ; les autres joueurs gardent 4 coeurs', () => {
  const e = boot(['quizmenu.js']); e.ctx.QPROF = { current: () => ({ name: 'Test' }) }; e.fire(); e.ctx.startQuiz();
  assert.strictEqual(vm.runInContext('run.hp', e.ctx), 8); assert.strictEqual(vm.runInContext('run.maxhp', e.ctx), 8);
  for (const q of [undefined, { current: () => ({ name: 'Tom' }) }, { current: () => null }]) {
    const t = boot(['quizmenu.js']); if (q) t.ctx.QPROF = q; t.fire(); t.ctx.startQuiz(); assert.strictEqual(vm.runInContext('run.hp', t.ctx), 4); assert.strictEqual(vm.runInContext('run.maxhp', t.ctx), undefined);
  }
});
test('menu principal : les autres joueurs gardent tous les themes (pas de test civique en vue)', () => {
  for (const q of [undefined, { current: () => ({ name: 'Tom' }) }, { current: () => null }]) {
    const e = boot(['quizmenu.js']); if (q) e.ctx.QPROF = q; e.fire(); e.ctx.title();
    const grid = find(e.scr, n => hasCls(n, 'qz')); assert.strictEqual(grid.children.length, 4); assert.ok(!/civique/i.test(txt(grid)));
  }
});
test('menu principal : la page « Choisis ta quete » renvoie au menu principal (plus de doublon)', () => {
  const e = boot(['quizmenu.js']); e.fire(); e.calls.length = 0; e.ctx.themePick();
  assert.ok(find(e.scr, n => hasCls(n, 'qz')), 'les tuiles doivent s\'afficher'); assert.ok(e.calls.includes('title-original'));
});
test('menu principal : le bouton du joueur reste en bas, apres les themes (profil + themes ensemble)', async () => {
  const e0 = boot(['profiles.js']), p = await e0.ctx.QPROF.create('Tom', '');
  const e = boot(['profiles.js', 'quizmenu.js'], Object.fromEntries(e0.ls.m), { qsv_session: p.id }); e.fire(); e.ctx.title(); const k = e.scr.children;
  const iq = k.findIndex(c => hasCls(c, 'qzw')), ip = k.findIndex(c => hasCls(c, 'qprof')), ic = k.findIndex(c => find(c, n => n.id === 'codeIn') || c.id === 'codeIn');
  assert.ok(iq >= 0 && ip > iq, 'bouton joueur apres les themes'); assert.ok(ic > iq && ic < ip, 'code bonus entre les petites tuiles et le bouton joueur');
});
test('menu principal : sans themes reconnus, le menu d\'origine est conserve', () => {
  const e = boot(['quizmenu.js']); e.fire(); e.ctx.themePick = undefined;
  vm.runInContext('themePick=function(){set(box("vide"),btn("◀ Menu principal",title,"menu"))}', e.ctx); e.fire(); e.ctx.title();
  assert.ok(e.scr.children.some(c => c.tagName === 'BUTTON' && /Commencer/.test(c.innerHTML)));
});
test('liste des joueurs : la selection du joueur passe avant « Nouveau joueur »', async () => {
  const e0 = boot(['profiles.js']); await e0.ctx.QPROF.create('Zoé', ''); await e0.ctx.QPROF.create('Max', 'abc12345');
  const e = boot(['profiles.js'], Object.fromEntries(e0.ls.m)); e.fire();
  const rows = e.scr.children.filter(c => hasCls(c, 'qprow')); assert.strictEqual(rows.length, 2);
  rows.forEach(r => assert.ok(hasCls(r.children[0], 'cta'), 'le nom du joueur doit etre le bouton principal'));
  const nw = e.scr.children.find(c => c.tagName === 'BUTTON' && /Nouveau joueur/.test(c.innerHTML));
  assert.ok(nw && hasCls(nw, 'qpnew') && !hasCls(nw, 'cta'), '« Nouveau joueur » doit etre discret');
});
test('liste des joueurs : sans joueur, « Nouveau joueur » reste le bouton principal', () => {
  const e = boot(['profiles.js']); e.fire(); const nw = e.scr.children.find(c => c.tagName === 'BUTTON' && /Nouveau joueur/.test(c.innerHTML));
  assert.ok(nw && hasCls(nw, 'cta') && !hasCls(nw, 'qpnew'));
});
test('menu principal : quizmenu.js charge avant items13.js (dernier) et mis en cache hors ligne', () => {
  const h = read('index.html'), s = (h.match(/<script src="([^"]+)"/g) || []).map(x => /"([^"]+)"/.exec(x)[1]);
  assert.ok(s.indexOf('quizmenu.js') > s.indexOf('ui.js') && s.indexOf('quizmenu.js') < s.indexOf('items13.js')); assert.strictEqual(s[s.length - 1], 'items13.js'); assert.ok(read('sw.js').includes("'quizmenu.js'"));
});
