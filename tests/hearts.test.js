/* v1.50.9 : joueur « test » : 8 coeurs pleins, imposes a chaque image tant qu'aucune reponse n'a ete donnee (+ debut de partie et 1re question) */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const boot = (name, extra) => {
  const loads = [], win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const ctx = Object.assign(win, { window: win, self: { APP_VERSION: '1' }, setTimeout, document: { getElementById: () => null, createElement: () => ({ style: {} }), head: { appendChild() {} } } });
  if (name !== null) ctx.QPROF = { current: () => ({ name }) };
  vm.createContext(ctx);
  vm.runInContext('var run=null;function startQuiz(){run={hp:4,over:false};ask()}function ask(){}function scene(){}function redeemCode(r){return{ok:true}}' + (extra || ''), ctx);
  vm.runInContext(read('quizmenu.js'), ctx); loads.forEach(f => f()); return { ctx, go: s => vm.runInContext(s, ctx) };
};
test('joueur « test » : 8 coeurs des le debut de partie (vie et maximum)', () => {
  const e = boot('test'); e.go('startQuiz()'); assert.strictEqual(e.go('run.hp'), 8); assert.strictEqual(e.go('run.maxhp'), 8);
});
test('joueur « test » : meme si la vie est remise a 4 apres le debut de partie, la 1re question rend les 8 coeurs, une seule fois', () => {
  const e = boot('Test'); e.go('var _s=startQuiz;startQuiz=function(){_s();run.hp=4;delete run.maxhp;delete run.hp8}');
  e.go('startQuiz()'); assert.strictEqual(e.go('run.hp'), 4); e.go('ask()'); assert.strictEqual(e.go('run.hp'), 8); assert.strictEqual(e.go('run.maxhp'), 8);
  e.go('run.hp=3;run.asked=1;ask();ask()'); assert.strictEqual(e.go('run.hp'), 3, 'les degats ne sont pas annules');
});
test('joueur « test » : la vie est remise a 4 par un autre script (8 coeurs affiches, 4 pleins) => chaque image avant la 1re reponse la remet a 8', () => {
  const e = boot('test'); e.go('var _s=startQuiz;startQuiz=function(){_s();run.hp=4}');
  e.go('startQuiz()'); assert.strictEqual(e.go('run.hp'), 4); assert.strictEqual(e.go('run.maxhp'), 8, 'le piege : 8 coeurs mais 4 pleins');
  e.go('scene()'); assert.strictEqual(e.go('run.hp'), 8); assert.strictEqual(e.go('run.maxhp'), 8);
  e.go('run.hp=4;scene()'); assert.strictEqual(e.go('run.hp'), 8, 'meme si l\'ecrasement a lieu plus tard, avant la 1re reponse');
  e.go('run=Object.assign({},run,{hp:4});scene()'); assert.strictEqual(e.go('run.hp'), 8, 'meme si la partie est recopiee');
});
test('joueur « test » : apres la 1re reponse, les degats restent (plus aucun remplissage) ; chaque nouvelle partie recommence a 8', () => {
  const e = boot('test'); e.go('startQuiz()'); e.go('scene()'); e.go('run.asked=1;run.hp=7;scene();scene()'); assert.strictEqual(e.go('run.hp'), 7);
  e.go('startQuiz()'); e.go('scene()'); assert.strictEqual(e.go('run.hp'), 8);
});
test('joueur « test » : pas de remplissage sur une partie terminee ni hors partie', () => {
  const e = boot('test'); e.go('run={hp:2,over:true};scene()'); assert.strictEqual(e.go('run.hp'), 2); e.go('run=null;scene()'); assert.strictEqual(e.go('run'), null);
});
test('autres joueurs ou sans profil : 4 coeurs, rien de change', () => {
  for (const n of ['Tom', null]) { const e = boot(n); e.go('startQuiz()'); e.go('ask()'); e.go('scene()'); assert.strictEqual(e.go('run.hp'), 4); assert.strictEqual(e.go('run.maxhp'), undefined); }
});
test('joueur « test » : une partie deja en cours avec plus de 8 coeurs (bonus INFINITY) n\'est pas diminuee', () => {
  const e = boot('test'); e.go('run={hp:10,maxhp:10};ask();scene()'); assert.strictEqual(e.go('run.hp'), 10);
});
