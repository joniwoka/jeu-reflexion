/* v1.49.25 : statistiques locales : collecte des evenements (quiz, questions, reponses, ennemis, fins de partie), agregats et mode admin */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const boot = () => {
  const calls = { set: null, err: [] }, ctx2d = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (() => {})), set: (t, k, v) => { t[k] = v; return true } });
  const ctx = { setTimeout, clearTimeout, performance: { now: () => Date.now() }, Date, Math, JSON, Blob: function () {}, URL: {},
    document: { addEventListener() {}, getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ style: {}, getContext: () => ctx2d, appendChild() {} }), body: { appendChild() {} } },
    self: { APP_VERSION: '9.9.9' } };
  vm.createContext(ctx);
  vm.runInContext(`this.window=this;this.addEventListener=function(){};var S={hero:'mage',infB:null},mode='quiz',kind='wolf',run=null,calls=[],hearts=0;
var QUESTIONS=[{q:'Capitale de la France ?',a:['Paris','Rome']},{q:'2+2 ?',a:['4','5']}];
function pickBank(k){}function title(){}function hud(){}function box(h){return{html:h,appendChild(){}}}function btn(l){return{label:l}}function set(){window.__set=[].slice.call(arguments)}
function spawn(){run.en={kind:'wolf',hp:2,max:2}}function bossIntro(){run.boss=true}
function ask(){if(!run.en||run.en.hp<=0)spawn()}function answer(o){}function castSpell(){}function flee(){}function end(){}function abandonRun(){}
function redeemCode(r){return{ok:false,m:'inconnu'}}function startRun(){run={order:[0,1],i:0,hp:4,ok:0,en:null,boss:false}}`, ctx);
  vm.runInContext(read('stats.js'), ctx); return ctx;
};
const ev = (c, s) => vm.runInContext(s, c);
const getAll = (c) => new Promise(r => c.QSTATS.all((e, q) => r({ e, q })));

test('stats : une partie complete est enregistree (partie, question, reponses, ennemi, fin)', async () => {
  const c = boot(); ev(c, "pickBank('geo');startRun();ask();answer({c:true},[],{},{q:'Capitale de la France ?'});run.i=1;ask();answer({c:false},[],{},{q:'2+2 ?'});run.ok=1;run.hp=0;end()");
  const { e, q } = await getAll(c), k = e.map(x => x.k);
  assert.strictEqual(k.join(','), 'run,en,q,a,q,a,end');
  assert.strictEqual(e[0].th, 'geo'); assert.strictEqual(e[0].hero, 'mage'); assert.strictEqual(e[3].ok, 1); assert.strictEqual(e[5].ok, 0);
  assert.strictEqual(e[6].win, 0); assert.strictEqual(e[6].q, 2); assert.strictEqual(e[6].en, 1);
  assert.strictEqual(q[c.QSTATS.hash('2+2 ?')], '2+2 ?');
});
test('stats : un seul evenement de fin, meme si end() est appele deux fois ; les fonctions du jeu continuent de marcher', async () => {
  const c = boot(); ev(c, "startRun();ask();end();end();"); const { e } = await getAll(c);
  assert.strictEqual(e.filter(x => x.k === 'end').length, 1);
  assert.strictEqual(ev(c, "redeemCode('autre').m"), 'inconnu');
});
test('stats : sorts, fuite et abandon sont comptes', async () => {
  const c = boot(); ev(c, "startRun();ask();castSpell();flee();abandonRun()"); const { e } = await getAll(c), A = c.QSTATS.agg(e, Date.now());
  assert.strictEqual(A.spells, 1); assert.strictEqual(A.flees, 1); assert.strictEqual(A.ab, 1);
});
test('stats : agregats (reussite, questions par ennemi, par theme, 14 jours)', () => {
  const c = boot(), t = Date.now(), E = [{ k: 'run', th: 'geo', t }, { k: 'run', th: 'hist', t }, { k: 'en', en: 'wolf', t }, { k: 'en', en: 'slime', t },
    { k: 'a', th: 'geo', en: 'wolf', qid: 'x', ok: 1, ms: 2000, t }, { k: 'a', th: 'geo', en: 'wolf', qid: 'x', ok: 0, ms: 4000, t }, { k: 'a', th: 'hist', en: 'slime', qid: 'y', ok: 1, ms: 3000, t },
    { k: 'end', win: 1, t }, { k: 'end', win: 0, t }];
  const A = c.QSTATS.agg(E, t);
  assert.strictEqual(A.runs, 2); assert.strictEqual(A.ok, 2); assert.strictEqual(A.ko, 1); assert.ok(Math.abs(A.rate - 2 / 3) < 1e-9);
  assert.strictEqual(A.enemies, 2); assert.strictEqual(A.perEnemy, 1.5); assert.strictEqual(A.avgMs, 3000); assert.strictEqual(A.wins, 1); assert.strictEqual(A.ends, 2);
  assert.strictEqual(A.th.geo.ok, 1); assert.strictEqual(A.th.geo.ko, 1); assert.strictEqual(A.en.wolf.q, 2); assert.strictEqual(A.q.x.n, 2);
  assert.strictEqual(A.last.length, 14); assert.strictEqual(A.last[13].n, 2); assert.strictEqual(A.distinct, 2);
});
test('stats : le mode admin (code STATS) affiche les graphiques sans erreur', async () => {
  const c = boot(); ev(c, "startRun();ask();answer({c:true},[],{},{q:'2+2 ?'});run.i=0;");
  assert.strictEqual(ev(c, "redeemCode(' stats ').ok"), true);
  c.QSTATS.open(); await new Promise(r => setTimeout(r, 50));
  const els = ev(c, 'window.__set'); assert.ok(els && els.length >= 8, 'ecran admin non construit');
});
test('stats : fichier charge entre counter.js et items13.js, mis en cache hors ligne', () => {
  const h = read('index.html'), s = (h.match(/<script src="([^"]+)"/g) || []).map(x => /"([^"]+)"/.exec(x)[1]);
  assert.ok(s.indexOf('gallery_img.js') < s.indexOf('stats.js') && s.indexOf('stats.js') < s.indexOf('items13.js')); assert.strictEqual(s[s.length - 1], 'items13.js');
  assert.ok(read('sw.js').includes("'stats.js'"));
});
