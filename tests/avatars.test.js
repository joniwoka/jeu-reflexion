/* v1.50.13 : choix du joueur : cadres pixel art (coins crantes, ombre dure, aucun arrondi) et tete avatar pixel art par joueur, calculee a partir du pseudo */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const node = (t, cls, html) => ({ tagName: t.toUpperCase(), className: cls || '', innerHTML: html || '', textContent: '', id: '', style: { setProperty() {} }, children: [], parentNode: null, appendChild(c) { this.children.push(c); c.parentNode = this; return c; } });
const boot = (players, cur, noProf) => {
  const loads = [], styles = [];
  const win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const scr = node('div'); scr.querySelector = () => null; scr.replaceChild = () => {}; scr.insertBefore = () => {};
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '1' }, scr, setTimeout, document: { getElementById: () => null, createElement: t => node(t), head: { appendChild: c => styles.push(c.textContent) } } });
  if (!noProf) ctx.QPROF = { list: () => players, current: () => cur || null };
  vm.createContext(ctx); vm.runInContext('function btn(){} function themePick(){} function title(){}', ctx); vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f());
  return { ctx, scr, styles };
};
const svgOf = (html) => { const m = /src="data:image\/svg\+xml,([^"]+)"/.exec(html); assert.ok(m, 'avatar absent : ' + html.slice(0, 60)); return decodeURIComponent(m[1]); };
const addRows = (e, labels) => labels.map(l => { const r = node('div', 'qprow'); r.children.push(node('button', 'win cta', l)); r.children.push(node('button', 'win', '⚙')); e.scr.children.push(r); return r; });
test('avatars : chaque ligne de joueur recoit une tete pixel art, une seule fois, et le texte est conserve', () => {
  const e = boot([{ name: 'Tom' }, { name: 'Zoé' }, { name: 'Max' }]); const rows = addRows(e, ['Tom', 'Zoé ☁', '🔒 Max <span class="dim">· dernier</span>']);
  e.ctx.title(); e.ctx.title();
  rows.forEach((r, i) => { const h = r.children[0].innerHTML; assert.strictEqual(h.split('<img').length - 1, 1, 'une seule tete'); assert.ok(/class="qtx"/.test(h)); svgOf(h); assert.ok(/qavd/.test(r.children[0].className)); assert.strictEqual(r.children[1].innerHTML, '⚙'); });
  assert.ok(rows[1].children[0].innerHTML.includes('Zoé ☁') && rows[2].children[0].innerHTML.includes('· dernier'));
});
test('avatars : la tete est un SVG 14x14 en pixels (rectangles de 1 pixel de haut, bords nets, couleurs en hexadecimal)', () => {
  const e = boot([{ name: 'Tom' }]); addRows(e, ['Tom']); e.ctx.title(); const s = svgOf(e.scr.children[0].children[0].innerHTML);
  assert.ok(s.includes("viewBox='0 0 14 14'") && s.includes('crispEdges'));
  const rects = s.match(/<rect [^>]*>/g); assert.ok(rects.length > 10);
  rects.forEach(r => { assert.ok(/fill='#[0-9a-f]{6}'/.test(r), r); const w = +(/width='(\d+)'/.exec(r)[1]), x = +((/ x='(\d+)'/.exec(r) || [0, 0])[1]), y = +((/ y='(\d+)'/.exec(r) || [0, 0])[1]); assert.ok(x + w <= 14 && y < 14, r); });
  assert.ok(s.includes('#0c0c24'), 'contour sombre absent');
});
test('avatars : le meme pseudo a toujours la meme tete (casse et espaces ignores), des pseudos differents ont des tetes differentes', () => {
  const heads = (name) => { const e = boot([{ name }]); addRows(e, [name]); e.ctx.title(); return svgOf(e.scr.children[0].children[0].innerHTML); };
  assert.strictEqual(heads('Tom'), heads('Tom')); assert.strictEqual(heads('Tom'), heads(' tom '));
  const names = ['Tom', 'Zoé', 'Max', 'Léa', 'Hugo', 'Emma', 'Lina', 'Noé', 'Jade', 'Adam', 'Sara', 'Yanis', 'Mia', 'Enzo', 'Inès', 'Lucas', 'Chloé', 'Nolan', 'Anna', 'Théo'];
  assert.ok(new Set(names.map(heads)).size >= 18, 'trop de tetes identiques');
});
test('avatars : le bouton « Joueur · changer » du menu recoit la tete du joueur courant, sans l\'emoji', () => {
  const e = boot([{ name: 'Tom' }], { name: 'Tom' }); e.scr.children.push(node('button', 'win menu qprof', '👤 Joueur : Tom ☁ · changer'));
  e.ctx.title(); e.ctx.title(); const b = e.scr.children[0]; svgOf(b.innerHTML); assert.strictEqual(b.innerHTML.split('<img').length - 1, 1);
  assert.ok(b.innerHTML.includes('Joueur : Tom ☁ · changer') && !b.innerHTML.includes('👤'));
});
test('avatars : sans module de profils, rien ne casse et rien n\'est modifie', () => {
  const e = boot([], null, true); addRows(e, ['Tom']); e.ctx.title(); assert.strictEqual(e.scr.children[0].children[0].innerHTML, 'Tom');
});
test('pixel art : cadres carres sans arrondi, coins crantes (ombres pleines sur 4 cotes), ombre dure, tete avatar pixelisee', () => {
  const e = boot([]); const css = e.styles.join('\n');
  ['.qprow>button.win:first-child{', 'button.win.qpnew{', 'button.win.qprof{'].forEach(sel => { const i = css.indexOf(sel); assert.ok(i >= 0, sel); const rule = css.slice(i, css.indexOf('}', i)); assert.ok(rule.includes('border-radius:0'), 'coins carres : ' + sel); assert.ok(!/border-radius:[1-9]/.test(rule)); assert.ok(/0 -3px 0 #[0-9a-f]{6},0 3px 0 #[0-9a-f]{6},-3px 0 0 #[0-9a-f]{6},3px 0 0 #[0-9a-f]{6}/.test(rule), 'cadre a coins crantes : ' + sel); });
  assert.ok(/\.qav\{[^}]*image-rendering:pixelated/.test(css)); assert.ok(!/border-style:dashed/.test(css.slice(css.indexOf('.qprow{'))));
});
