/* v1.49.23 : bonus du code INFINITY (+2 coeurs, charge maximale a 1) et baisse de vie des ennemis seulement a l'impact */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const block = (mark, next) => { const s = read('items13.js'), i = s.indexOf(mark); assert.ok(i >= 0, 'bloc absent : ' + mark); const j = next ? s.indexOf(next, i + 1) : s.length; return s.slice(i, j < 0 ? s.length : j); };
const boot = (extra) => {
  const ctx = { Date: { now: () => ctx.__t }, __t: 1000 }; vm.createContext(ctx);
  vm.runInContext('this.window=this;var S={infB:null},calls=[];function chMax(){return 4}function hud(){calls.push("hud")}function prog(){return"p"}function hearts(){return "h"}' +
    'let ehp=1,eflash=0,edead=false,mode="quiz",kind="wolf";var run={hp:4,en:{hp:3,max:3},boss:false};function ask(){calls.push("ask")}function scene(){calls.push("scene:"+ehp)}' + (extra || ''), ctx);
  vm.runInContext(block('/* v1.49.23 : code INFINITY'), ctx); return ctx;
};
const ev = (c, s) => vm.runInContext(s, c);

test('infinity : charge maximale a 1 seule barre pendant la quete, normale sinon', () => {
  const c = boot(); assert.strictEqual(ev(c, 'chMax()'), 4); ev(c, 'S.infB={}'); assert.strictEqual(ev(c, 'chMax()'), 1);
});
test('infinity : +2 coeurs une seule fois par partie (premiere question)', () => {
  const c = boot(); ev(c, 'S.infB={};ask();ask();'); assert.strictEqual(ev(c, 'run.hp'), 6); assert.strictEqual(ev(c, 'run.maxhp'), 6);
  ev(c, 'run={hp:5,en:{hp:3,max:3}};ask();'); assert.strictEqual(ev(c, 'run.hp'), 7);
});
test('sans infinity : aucun coeur de plus', () => { const c = boot(); ev(c, 'ask()'); assert.strictEqual(ev(c, 'run.hp'), 4); });
test('infinity : la fonction des coeurs ne plante pas avec plus de 4 coeurs', () => {
  const c = boot('hearts=function(){return "♥".repeat(Math.max(run.hp,0))+"♡".repeat(4-run.hp)}'); ev(c, 'run.hp=6;run.maxhp=6'); assert.strictEqual(ev(c, 'hearts()'), '♥♥♥♥♥♥');
});
test('impact : la barre de vie ne baisse pas a la reponse, elle baisse quand le coup touche', () => {
  const c = boot(); ev(c, 'scene()'); ev(c, 'ehp=2/3;scene()'); assert.strictEqual(ev(c, 'ehp'), 1, 'la barre ne doit pas baisser avant l\'impact');
  ev(c, 'scene()'); assert.strictEqual(ev(c, 'ehp'), 1);
  ev(c, 'eflash=12;scene()'); assert.ok(Math.abs(ev(c, 'ehp') - 2 / 3) < 1e-9, 'la barre doit baisser a l\'impact');
});
test('impact : coup mortel (ennemi qui tombe) et securite apres 0,9 s', () => {
  const c = boot(); ev(c, 'scene();ehp=0;scene()'); assert.strictEqual(ev(c, 'ehp'), 1); ev(c, 'edead=true;scene()'); assert.strictEqual(ev(c, 'ehp'), 0);
  const d = boot(); ev(d, 'scene();ehp=.5;scene()'); assert.strictEqual(ev(d, 'ehp'), 1); d.__t += 1000; ev(d, 'scene()'); assert.strictEqual(ev(d, 'ehp'), .5);
});
test('impact : un nouvel ennemi ou une nouvelle question n\'est pas retenu', () => {
  const c = boot(); ev(c, 'scene();ehp=.5;scene()'); ev(c, 'run.en={hp:2,max:2};ehp=1;scene()'); assert.strictEqual(ev(c, 'ehp'), 1);
  const d = boot(); ev(d, 'scene();ehp=.5;scene();ask();ehp=.5;scene()'); assert.strictEqual(ev(d, 'ehp'), .5);
});
