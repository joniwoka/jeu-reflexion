/* Controles sur les fichiers du depot : version, manifest, icone, page d'accueil (fondu), ordre de chargement, contrats de code */
'use strict';
const fs = require('fs'), path = require('path');
const { read, ROOT } = require('./harness');

/* ---- version / manifest ---- */
test('version.js : format X.Y.Z (la premiere ligne definit la version ; la suite charge les scripts complementaires)', () => { assert.ok(/^self\.APP_VERSION='\d+\.\d+\.\d+';/.test(read('version.js'))); });
test('manifest.json : JSON valide, icone SVG declaree et presente', () => {
  const m = JSON.parse(read('manifest.json'));
  assert.ok(m.name && m.start_url && m.icons.length > 0);
  m.icons.forEach(i => assert.ok(fs.existsSync(path.join(ROOT, i.src)), 'icone absente : ' + i.src));
});

/* ---- icone ---- */
test('icone : SVG pixel art 48x48 bien forme, chaque case peinte une seule fois', () => {
  const svg = read('icon.svg');
  const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg); assert.ok(vb, 'viewBox absente');
  const W = +vb[1], H = +vb[2]; assert.deepStrictEqual([W, H], [48, 48]);
  assert.ok(/<svg[^>]*>[\s\S]*<\/svg>\s*$/.test(svg));
  const grid = new Uint8Array(W * H); let m;
  const paths = svg.match(/<path [^>]*>/g) || []; assert.ok(paths.length > 10);
  paths.forEach(p => { assert.ok(/fill="#[0-9a-fA-F]{6}"/.test(p), 'fill manquant : ' + p.slice(0, 40)); });
  const re = /M(\d+) (\d+)h(\d+)v1h-(\d+)z/g;
  while ((m = re.exec(svg))) {
    const x = +m[1], y = +m[2], w = +m[3]; assert.strictEqual(w, +m[4], 'segment incoherent');
    assert.ok(x + w <= W && y < H, 'hors du cadre : ' + m[0]);
    for (let i = 0; i < w; i++) grid[y * W + x + i]++;
  }
  const trous = grid.reduce((n, v) => n + (v === 0), 0), doubles = grid.reduce((n, v) => n + (v > 1), 0);
  assert.strictEqual(doubles, 0, doubles + ' case(s) peintes plusieurs fois');
  assert.strictEqual(trous, 0, trous + ' case(s) non peintes');
});

/* ---- page d'accueil : fondu d'ouverture et ordre de chargement ---- */
const html = () => read('index.html');
const scripts = () => (html().match(/<script src="([^"]+)"/g) || []).map(s => /src="([^"]+)"/.exec(s)[1]);
test('index.html : tous les scripts references existent', () => { scripts().forEach(f => assert.ok(fs.existsSync(path.join(ROOT, f)), 'script absent : ' + f)); });
test('index.html : version.js charge en premier, items13.js en dernier', () => { const s = scripts(); assert.strictEqual(s[0], 'version.js'); assert.strictEqual(s[s.length - 1], 'items13.js'); });
test('index.html : ordre des scripts qui se surchargent (music, scenes/game, hero_frames, ux, dark, counter)', () => {
  const s = scripts(), idx = f => { const i = s.indexOf(f); assert.ok(i >= 0, f + ' absent'); return i; };
  [['music.js', 'music2.js'], ['music2.js', 'game.js'], ['scenes.js', 'game.js'], ['game.js', 'menu.js'], ['menu.js', 'mage.js'], ['hero_frames.js', 'sounds.js'],
   ['hero_frames.js', 'ux.js'], ['sounds.js', 'ux.js'], ['hud.js', 'ux.js'], ['ux.js', 'dark.js'], ['ux.js', 'counter.js'], ['counter.js', 'items13.js']]
    .forEach(([a, b]) => assert.ok(idx(a) < idx(b), a + ' doit etre charge avant ' + b));
});
test('fondu d\'ouverture : ecran de titre, ne bloque pas les clics, secours automatique, mouvement reduit', () => {
  const h = html();
  assert.ok(h.includes('id="intro"') && h.includes('QUÊTE DU SAVOIR'));
  assert.ok(/#intro\{[^}]*pointer-events:none/.test(h), 'l\'ecran ne doit pas bloquer les clics');
  assert.ok(/#intro\{[^}]*animation:itFail/.test(h), 'secours CSS absent');
  assert.ok(h.includes('prefers-reduced-motion'));
  assert.ok(h.includes('introgo') && h.includes('setTimeout(go,4200)'), 'declenchement de securite absent');
});
test('fondu d\'ouverture : le script se declenche apres l\'ouverture du jeu et retire l\'ecran', () => {
  const h = html(), s = /<script>\(function\(\)\{var t0=Date\.now\(\)[\s\S]*?<\/script>/.exec(h); assert.ok(s, 'script du fondu introuvable');
  assert.ok(s[0].includes('window.__heroOpen') && s[0].includes('removeChild'));
  assert.ok(h.indexOf('id="intro"') < h.indexOf(s[0]), 'l\'ecran doit exister avant le script');
});
test('fondu d\'ouverture : execution simulee (declenchement a 4,2 s au plus tard, ecran retire ensuite)', () => {
  const s = /<script>(\(function\(\)\{var t0=Date\.now\(\)[\s\S]*?)<\/script>/.exec(html())[1], vm = require('vm');
  const timers = [], removed = [], classes = new Set(), intro = { parentNode: { removeChild(x) { removed.push(x); } } };
  const ctx = { Date, Math, setTimeout: (f, ms) => { timers.push([ms, f]); }, window: {}, document: { getElementById: () => intro, documentElement: { classList: { add: c => classes.add(c) } } } };
  vm.createContext(ctx); vm.runInContext(s, ctx);
  const safety = timers.find(t => t[0] === 4200); assert.ok(safety, 'minuteur de securite absent');
  safety[1](); assert.ok(classes.has('introgo'));
  const rm = timers.filter(t => t[0] === 2000).pop(); assert.ok(rm); rm[1](); assert.strictEqual(removed.length, 1);
  safety[1](); assert.strictEqual(removed.length, 1, 'ne doit se declencher qu\'une fois');
});

/* ---- contrats de code (garde-fous sur des correctifs deja valides) ---- */
test('hud.js : la progression compte les bonnes reponses sur 15 (plus « COMBATS »)', () => {
  const h = read('hud.js'); assert.ok(h.includes("Math.min(run.ok||0,15)/15") && h.includes("'RÉPONSES'")); assert.ok(!h.includes("'COMBATS'"));
});
test('hud.js : etat « Paralyse » et ligne « Toile » dans l\'interface', () => {
  const h = read('hud.js'); assert.ok(h.includes("run.web>0?['Paralysé'") && h.includes('Toile ×'));
});
test('pluie d\'etoiles : tombe de la gauche vers la droite (etoiles, traînees, comete)', () => {
  const h = read('hero_frames.js');
  assert.ok(/x=gx-\(1-u\)\*120/.test(h) && /x=tx-\(1-u\)\*140/.test(h) && /rd\(gx-\(1-uu\)\*120\)/.test(h));
  assert.ok(!/gx\+\(1-u\)\*120/.test(h) && !/tx\+\(1-u\)\*140/.test(h));
});
