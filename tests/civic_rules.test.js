/* v1.50.11 : epreuve civique : pas de mage noir, potion de guerison (1 chance sur 10 quand un monstre est battu) ; les autres themes ne changent pas */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const boot = (bank, extra) => {
  const loads = [], win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '1' }, setTimeout, document: { getElementById: () => null, createElement: () => ({ style: {} }), head: { appendChild() {} } } });
  vm.createContext(ctx);
  vm.runInContext("var curBank='" + bank + "';var run={hp:4,potions:0,over:false,boss:false};var calls=[],fl=[];var scr={firstChild:{innerHTML:'x'}};function hud(){}function prog(){return''}function sfxx(k){calls.push('sfx:'+k)}function killFx(b){calls.push('kill')}function spawn(){var mg=!run.lastDark;run.lastDark=mg;run.en={kind:mg?'darkmage':'wolf',hp:3,max:3}}function redeemCode(r){return{ok:true}}" + (extra || ''), ctx);
  vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f()); return { ctx, go: s => vm.runInContext(s, ctx) };
};
test('epreuve civique : jamais de mage noir, meme apres 100 apparitions de monstres', () => {
  const e = boot('civic'); e.go('var n=0;for(var i=0;i<100;i++){spawn();if(run.en.kind==="darkmage")n++}'); assert.strictEqual(e.go('n'), 0);
});
test('autres themes : le mage noir de dark.js n\'est pas touche', () => {
  const e = boot('video'); e.go('spawn()'); assert.strictEqual(e.go('run.en.kind'), 'darkmage');
});
test('epreuve civique : si un mage noir apparait quand meme, il est remplace par un loup', () => {
  const e = boot('civic', ';var _s=spawn;spawn=function(){_s();run.en={kind:"darkmage",hp:4,max:4}}'); e.go('spawn()'); assert.strictEqual(e.go('run.en.kind'), 'wolf');
});
test('epreuve civique : potion = +1 coeur, bue aussitot, quand le tirage reussit (1 chance sur 10)', () => {
  const e = boot('civic'); e.go('run.hp=3;Math.random=function(){return 0.05}'); e.go('killFx(false)');
  assert.strictEqual(e.go('run.hp'), 4); assert.strictEqual(e.go('run.potions'), 1); assert.ok(e.go('calls.indexOf("sfx:heal")') >= 0); assert.ok(/potion de gu/.test(e.go('scr.firstChild.innerHTML')));
  e.go('run.hp=2;Math.random=function(){return 0.5}'); e.go('killFx(false)'); assert.strictEqual(e.go('run.hp'), 2, 'pas de potion si le tirage echoue');
});
test('epreuve civique : environ 1 monstre battu sur 10 laisse une potion (statistique)', () => {
  const e = boot('civic'); const r = e.go('var got=0;for(var i=0;i<20000;i++){run.hp=2;run.maxhp=8;run.potions=0;run.potKill=0;killFx(false);if(run.hp===3)got++}got');
  assert.ok(r > 1700 && r < 2300, 'taux observe : ' + r / 200 + ' %');
});
test('epreuve civique : pas de potion si tous les coeurs sont pleins, ni sur un boss, ni hors partie', () => {
  const e = boot('civic'); e.go('Math.random=function(){return 0}');
  e.go('run.hp=4;killFx(false)'); assert.strictEqual(e.go('run.hp'), 4, 'coeurs pleins (4 par defaut)');
  e.go('run.hp=8;run.maxhp=8;killFx(false)'); assert.strictEqual(e.go('run.hp'), 8);
  e.go('run.hp=2;killFx(true)'); assert.strictEqual(e.go('run.hp'), 2, 'pas sur un boss');
  e.go('run.hp=2;run.over=true;killFx(false)'); assert.strictEqual(e.go('run.hp'), 2, 'partie terminee');
});
test('epreuve civique : la potion monte jusqu\'au maximum du heros (8 pour le joueur test) mais pas au dela', () => {
  const e = boot('civic'); e.go('Math.random=function(){return 0}'); e.go('run.hp=7;run.maxhp=8;killFx(false)'); assert.strictEqual(e.go('run.hp'), 8);
  e.go('killFx(false)'); assert.strictEqual(e.go('run.hp'), 8);
});
test('epreuve civique : pas de double potion avec celle de game.js (deja bue pour ce monstre)', () => {
  const e = boot('civic'); e.go('Math.random=function(){return 0}'); e.go('run.hp=3;run.potions=1;run.potKill=0;killFx(false)'); assert.strictEqual(e.go('run.hp'), 3);
  e.go('killFx(false)'); assert.strictEqual(e.go('run.hp'), 4, 'le monstre suivant peut en donner une');
});
test('autres themes : aucune potion ajoutee', () => {
  const e = boot('video'); e.go('Math.random=function(){return 0}'); e.go('run.hp=2;killFx(false)'); assert.strictEqual(e.go('run.hp'), 2);
});
