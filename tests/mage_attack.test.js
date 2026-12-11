/* Attaque classique du mage : il reste sur place et lance une boule d'energie (au lieu de foncer et de frapper) */
'use strict';
const { createEnv, read } = require('./harness');

const GAME = `
var ENM={wolf:{w:20,h:18},dragon:{w:40,h:40}},atk=0,spT=0,PXEL={};
function lunge(a){return 40}
var drawn=[];function R(){} function disc(c,x,y,r,col){drawn.push([x,y,r,col])}
`;
function boot(hero) {
  const e = createEnv();
  e.run(GAME, 'game_stub');
  e.ctx.Image = class { set src(v) { this._s = v; if (this.onload) this.onload(); } };
  e.run('S.hero="' + hero + '";kind="wolf";mode="quiz"');
  e.load('hero_frames.js');
  return e;
}
/* contexte de dessin enregistreur : on lit les appels translate (position du heros) */
const rec = () => { const calls = []; const c = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (...a) => { calls.push([k, ...a]); }), set: (t, k, v) => { t[k] = v; return true; } }); c.__calls = calls; return c; };
const heroX = (e, st, atk) => { const c = rec(); e.ctx.rc = c; e.run('atk=' + atk); e.run('drawHero(rc,76,42,2,' + JSON.stringify(st) + ')'); return c.__calls.find(a => a[0] === 'translate')[1]; };
const BALLS = e => Array.from(e.run('drawn')).filter(d => d[2] === 2 && d[3] === '#ffffff').length;
/* faux canvas : fill(x,y,w,h) dessine un rectangle opaque que getImageData sait relire */
function fakeCanvas() {
  const cv = { rects: [], getContext() { return { fill(x, y, w, h) { cv.rects.push([x, y, w, h]); }, getImageData(x, y, w, h) { const d = new Uint8ClampedArray(w * h * 4); cv.rects.forEach(([rx, ry, rw, rh]) => { for (let j = ry; j < ry + rh; j++) for (let i = rx; i < rx + rw; i++) d[(j * w + i) * 4 + 3] = 255; }); return { data: d }; } }; } };
  return cv;
}

test('mage : attaque classique => il reste sur place (le bond de 40 px est annule)', () => {
  const e = boot('mage'); assert.strictEqual(heroX(e, { pose: 'attack', p: .5, t: 0 }, 11), 36);
});
test('mage : sans attaque en cours, position inchangee', () => {
  const e = boot('mage'); assert.strictEqual(heroX(e, { pose: 'ready', t: 0 }, 0), 76);
});
test('mage : le sort elementaire (special) garde son propre mouvement', () => {
  const e = boot('mage'); assert.strictEqual(heroX(e, { pose: 'attack', p: .5, t: 0, special: 1 }, 11), 76);
});
test('paladin : continue de foncer sur l\'ennemi (position inchangee)', () => {
  const e = boot('paladin'); assert.strictEqual(heroX(e, { pose: 'attack', p: .5, t: 0 }, 11), 76);
});
test('mage : la boule d\'energie n\'existe pas avant le lancer ni apres l\'impact', () => {
  const e = boot('mage');
  assert.strictEqual(e.run('mageBallPos(.1,36,42,2)'), null); assert.strictEqual(e.run('mageBallPos(.9,36,42,2)'), null);
});
test('mage : la boule part du sceptre et file vers l\'ennemi sans reculer', () => {
  const e = boot('mage'); let prev = -1;
  const start = e.run('mageBallPos(.2,36,42,2)');
  [.25, .35, .5, .65, .8].forEach(p => { const b = e.run('mageBallPos(' + p + ',36,42,2)'); assert.ok(b.x > prev, 'recule a p=' + p); prev = b.x; });
  /* depart = x + (ORB[6][0] + 3) * 2, avec ORB[6][0] = 49 depuis la nouvelle planche de la mage (v1.50.28) */
  assert.ok(Math.abs(start.x - (36 + 52 * 2)) < 1, 'depart hors du sceptre : ' + start.x);
});
test('mage : sans mesure possible, la boule vise le centre theorique de l\'ennemi', () => {
  const e = boot('mage'); const b = e.run('mageBallPos(.8,36,42,2)');
  assert.ok(Math.abs(b.x - (312 - 20 * 2 + 20)) < 1 && Math.abs(b.y - (134 - 18)) < 1 && b.u >= 1, 'x=' + b.x + ' y=' + b.y);
});
test('mage : la boule vise le milieu REEL du dessin de l\'ennemi (mesure des pixels)', () => {
  const e = boot('mage');
  e.ctx.document.createElement = () => fakeCanvas();
  e.ctx.fakeF = (c, x, y) => c.fill(x + 10, y + 4, 20, 12);
  e.run('ENM.wolf.f=fakeF');
  const b = e.run('mageBallPos(.8,36,42,2)');
  assert.ok(Math.abs(b.x - (272 + 20)) < 1, 'x=' + b.x);
  assert.ok(Math.abs(b.y - (98 + 10)) < 1, 'y=' + b.y);
});
test('mage : le dragon (boss) est aussi vise', () => {
  const e = boot('mage'); e.run('kind="dragon"'); const b = e.run('mageBallPos(.8,36,42,2)');
  assert.ok(Math.abs(b.x - (132 + 40)) < 1, 'x=' + b.x);
});
test('mage : la boule est dessinee pendant le lancer, pas pour le paladin', () => {
  const m = boot('mage'); heroX(m, { pose: 'attack', p: .5, t: 0 }, 11); assert.ok(BALLS(m) >= 1);
  const p = boot('paladin'); heroX(p, { pose: 'attack', p: .5, t: 0 }, 11); assert.strictEqual(BALLS(p), 0);
});
test('mage : la traine est une comete (14 cercles de plus en plus gros vers la boule)', () => {
  const e = boot('mage'); heroX(e, { pose: 'attack', p: .5, t: 0 }, 11);
  const r = Array.from(e.run('drawn')).filter(d => d[3] === '#7ad8ff' && d[2] <= 5).map(d => d[2]);
  assert.strictEqual(r.length, 15, 'cercles : ' + r.length);
  assert.ok(r.every((v, i) => i === 0 || v >= r[i - 1]), 'rayons : ' + r.join(','));
  assert.strictEqual(r[0], 1);
});
test('mage : plus de coup de sceptre (l\'arc de frappe ne concerne que le paladin)', () => {
  const h = read('hero_frames.js'); assert.ok(h.includes('if(!mage&&p>.3&&p<.9)slash=1'));
});
