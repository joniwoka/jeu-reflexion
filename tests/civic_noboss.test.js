/* v1.50.10 : epreuve civique : jamais de boss (dragon), pour tous les joueurs ; les autres themes gardent leur boss */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const boot = (bank, extra) => {
  const loads = [], win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '1' }, setTimeout, document: { getElementById: () => null, createElement: () => ({ style: {} }), head: { appendChild() {} } } });
  vm.createContext(ctx);
  vm.runInContext("var curBank='" + bank + "';var run=null;var calls=[];function startQuiz(){run={hp:4,reg:0,bossAt:11,boss:false,over:false};next()}function ask(){}function next(){if(!run.boss&&run.bossAt>=0&&run.reg>=run.bossAt)calls.push('boss');else calls.push('question')}function scene(){}function redeemCode(r){return{ok:true}}" + (extra || ''), ctx);
  vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f()); return { ctx, go: s => vm.runInContext(s, ctx) };
};
test('epreuve civique : le boss est desactive des le depart de la partie (run.bossAt = -1)', () => {
  const e = boot('civic'); e.go('startQuiz()'); assert.strictEqual(e.go('run.bossAt'), -1);
});
test('epreuve civique : meme apres 20 questions, aucun boss ne se declenche', () => {
  const e = boot('civic'); e.go('startQuiz()'); e.go('calls.length=0'); for (let i = 0; i < 20; i++) { e.go('run.reg=' + i + ';next()'); }
  assert.strictEqual(e.go('calls.filter(function(c){return c==="boss"}).length'), 0);
});
test('epreuve civique : meme si un autre script remet un declencheur de boss, la 1re image ou la question suivante le neutralise', () => {
  const e = boot('civic'); e.go('startQuiz()'); e.go('run.bossAt=11;scene()'); assert.strictEqual(e.go('run.bossAt'), -1);
  e.go('run.bossAt=12;run.reg=12;calls.length=0;next()'); assert.strictEqual(e.go('calls[0]'), 'question');
});
test('autres themes : le boss est conserve (declencheur inchange)', () => {
  for (const b of ['video', 'geo4', 'his3', 'eng3']) { const e = boot(b); e.go('startQuiz()'); e.go('scene()'); e.go('ask()'); assert.strictEqual(e.go('run.bossAt'), 11, b); e.go('run.reg=11;calls.length=0;next()'); assert.strictEqual(e.go('calls[0]'), 'boss', b); }
});
test('epreuve civique : un boss deja en cours n\'est pas supprime brutalement (pas de run.bossAt modifie)', () => {
  const e = boot('civic'); e.go('startQuiz()'); e.go('run.boss=true;run.bossAt=11;scene()'); assert.strictEqual(e.go('run.bossAt'), 11);
});
