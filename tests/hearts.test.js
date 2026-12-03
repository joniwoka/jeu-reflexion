/* v1.50.7 : joueur « test » : 8 coeurs, appliques au debut de partie ET a la 1re question (meme methode que le code INFINITY) */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const boot = (name, extra) => {
  const loads = [], win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '1' }, setTimeout, document: { getElementById: () => null, createElement: () => ({ style: {} }), head: { appendChild() {} } } });
  if (name !== null) ctx.QPROF = { current: () => ({ name }) };
  vm.createContext(ctx);
  vm.runInContext('var run=null;function startQuiz(){run={hp:4,over:false};ask()}function ask(){}function redeemCode(r){return{ok:true}}' + (extra || ''), ctx);
  vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f()); return { ctx, go: s => vm.runInContext(s, ctx) };
};
test('joueur « test » : 8 coeurs des le debut de partie (vie et maximum)', () => {
  const e = boot('test'); e.go('startQuiz()'); assert.strictEqual(e.go('run.hp'), 8); assert.strictEqual(e.go('run.maxhp'), 8);
});
test('joueur « test » : meme si la vie est remise a 4 apres le debut de partie, la 1re question rend les 8 coeurs, une seule fois', () => {
  const e = boot('Test'); e.go('var _s=startQuiz;startQuiz=function(){_s();run.hp=4;delete run.maxhp;delete run.hp8}');
  e.go('startQuiz()'); assert.strictEqual(e.go('run.hp'), 4); e.go('ask()'); assert.strictEqual(e.go('run.hp'), 8); assert.strictEqual(e.go('run.maxhp'), 8);
  e.go('run.hp=3;ask();ask()'); assert.strictEqual(e.go('run.hp'), 3, 'les degats ne sont pas annules');
});
test('autres joueurs ou sans profil : 4 coeurs, rien de change', () => {
  for (const n of ['Tom', null]) { const e = boot(n); e.go('startQuiz()'); e.go('ask()'); assert.strictEqual(e.go('run.hp'), 4); assert.strictEqual(e.go('run.maxhp'), undefined); }
});
test('joueur « test » : une partie deja en cours avec plus de 8 coeurs (bonus INFINITY) n\'est pas diminuee', () => {
  const e = boot('test'); e.go('run={hp:10,maxhp:10};ask()'); assert.strictEqual(e.go('run.hp'), 10);
});
