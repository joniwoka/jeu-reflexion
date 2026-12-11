/* v1.50.16 : brigand : halos par couteau, vol par attaque, Couteau de feu. Mis a jour pour v1.50.17 a v1.50.20 : Dague de feu, deux coups puis saut, impact a l'image 56, fin a l'image 100. */
'use strict';
const vm = require('vm');
const { read } = require('./harness');
const mk = (t, cls, html) => { const n = { tagName: t.toUpperCase(), className: cls || '', innerHTML: html || '', children: [], parentNode: null, style: {}, disabled: false,
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
  insertBefore(c, ref) { c.parentNode = this; const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; },
  remove() { if (this.parentNode) { const a = this.parentNode.children, i = a.indexOf(this); if (i >= 0) a.splice(i, 1); this.parentNode = null; } },
  querySelector(s) { return this.querySelectorAll(s)[0] || null; },
  querySelectorAll(s) { const k = s.slice(1); return this.children.filter(c => (' ' + c.className + ' ').includes(' ' + k + ' ')); } }; return n; };
const boot = (hero, opts) => {
  opts = opts || {}; const loads = [], log = [], win = { addEventListener: (n, f) => { if (n === 'load') loads.push(f); } };
  const scr = mk('div'); const ctx = Object.assign(win, { window: win, scr, log, mk, setTimeout: f => { ctx.timers.push(f); return 1; }, timers: [] });
  vm.createContext(ctx);
  vm.runInContext(`var S={hero:'${hero}',gold:0,owned:${JSON.stringify(opts.owned || [])},eq:{}},mode='quiz',T=100,kind='slime',ehp=1,eflash=0,shk=0,spT=0,spEl=null,fl=[],cx={globalAlpha:1},CAT={};
var ENM={slime:{name:'Slime',w:21,h:13},dragon:{name:'Dragon',w:60,h:44}};var SPELLS={fire:{n:'Feu',i:'🔥'}};
var run={hp:3,maxhp:4,charge:${opts.charge === undefined ? 4 : opts.charge},specials:0,earned:0,boss:false,bossHP:10,bossHits:0,bossDmg:3,potions:0,i:0,reg:0,en:{kind:'slime',hp:1,max:1}};
function ownd(id){return S.owned.indexOf(id)>=0}function ACT(){log.push('ACT')}function save(){log.push('save')}function hud(x){log.push('hud')}function prog(){return'p'}function hearts(){return'h'}
function sfx(k){log.push('sfx:'+k)}function sfxx(k){log.push('sfxx:'+k)}function bossKill(){run.boss=false;return '<b>boss</b>'}function killFx(b){log.push('kill:'+b)}function next(){log.push('next')}
function btn(l,fn,c){var b=mk('button','win '+(c||''),l);b.fn=fn;return b}function box(h,c){return mk('div','win '+(c||''),h)}
var halo=[],dc=[],insd=0;function R(c,x,y,w,h,col){if(!insd)halo.push([x,y,w,h,col])}function disc(c,x,y,r,col){dc.push([x,y,r,c.globalAlpha]);insd++;for(var j=-r;j<=r;j++){var w=Math.floor(Math.sqrt(r*r-j*j));R(c,x-w,y+j,2*w+1,1,col)}insd--}
var inner=[];function drawHero(c,x,y,sc,st){inner.push([x,y,st.pose,st.p]);c.globalAlpha=.2;disc(c,BLDX,BLDY,6,'#a0e0ff');c.globalAlpha=1;for(var i=0;i<3;i++)R(c,BLDX+i,BLDY,1,1,'#fff')}
var BLDX=0,BLDY=0;function castSpell(bs,info,sp,fb){log.push('ORIG-SPELL')}
function ask(){scr.children.length=0;var info=box('Q?');scr.appendChild(info);if(run.charge>=4){var sp=btn('✨ <b>SORT ÉLÉMENTAIRE</b> (feu...)',function(){castSpell(window.bs,info,sp,null)},'sel');scr.appendChild(sp)}
window.bs=[btn('A',0,'ans'),btn('B',0,'ans')];window.bs.forEach(function(b){scr.appendChild(b)})}
function answer(){log.push('ANSWER')}function flee(){log.push('FLEE')}function scene(){log.push('scene')}function arsenal(){scr.children.length=0;scr.appendChild(box('Arsenal'));scr.appendChild(btn('◀ Menu principal',0,'menu'))}`, ctx);
  vm.runInContext(read('rogue2.js'), ctx); loads.forEach(f => f());
  return { ctx, scr, log, go: s => vm.runInContext(s, ctx) };
};
const sheetHalo = (e, st, bx, by) => { e.go('halo.length=0;dc.length=0;BLDX=' + bx + ';BLDY=' + by); e.go('drawHero(cx,36,42,2,' + JSON.stringify(st) + ')'); return JSON.parse(e.go('JSON.stringify({sparks:halo,discs:dc})')); };
test('halos : un halo par couteau, aux positions des couteaux du brigand (pose de garde : 2 couteaux), avec 3 etincelles chacun', () => {
  const e = boot('rogue'); const h = sheetHalo(e, { pose: 'idle', t: 10, glow: true }, 20, 8);
  assert.strictEqual(h.discs.length, 2); assert.deepStrictEqual(h.discs.map(d => [d[0], d[1], d[2]]), [[12, 5, 6], [38, 34, 6]]);
  assert.ok(h.discs.every(d => d[3] < .3), 'meme transparence que le halo d\'origine'); assert.strictEqual(h.sparks.length, 6, '2 couteaux x 3 etincelles (celles du paladin supprimees)');
  assert.ok(h.sparks.every(s => s[2] === 1 && s[3] === 1));
});
test('halos : marche = un seul couteau visible ; le halo de l\'epee du paladin (autre position) n\'est jamais dessine', () => {
  const e = boot('rogue'); const h = sheetHalo(e, { pose: 'walk', t: 0, glow: true }, 25, 28);
  assert.deepStrictEqual(h.discs.map(d => [d[0], d[1]]), [[23, 34]]); assert.strictEqual(h.sparks.length, 3);
  const a = sheetHalo(e, { pose: 'attack', p: .42, t: 3 }, 42, 29); assert.deepStrictEqual(a.discs.map(d => [d[0], d[1]]), [[49, 23], [16, 31]]);
  const d = sheetHalo(e, { pose: 'tired', t: 3, glow: true }, 0, 0); assert.strictEqual(d.discs.length, 1, 'inchange hors du cas rot=0 : le jeu n\'appelle pas le halo');
});
test('halos : paladin et mage inchanges (halo d\'origine conserve)', () => {
  ['paladin', 'mage'].forEach(hero => { const e = boot(hero); const h = sheetHalo(e, { pose: 'idle', t: 10, glow: true }, 20, 8); assert.deepStrictEqual(h.discs.map(d => [d[0], d[1]]), [[20, 8]]); assert.strictEqual(h.sparks.length, 3); });
});
const frames = (e, n) => { for (let i = 0; i < n; i++) e.go('scene()'); };
const kill = (e, rnd) => { e.go('Math.random=function(){return ' + rnd + '}'); const info = e.go('scr.children[0]'); const sp = e.go('scr.children[1]'); sp.fn(); return info; };
test('vol par attaque : remplace le sort ; la charge retombe, le coup tue l\'ennemi apres l\'animation (image 56), bouton Suivant a la fin seulement (image 100)', () => {
  const e = boot('rogue'); e.go('ask()'); const sp = e.scr.children[1]; assert.ok(/VOL PAR ATTAQUE/.test(sp.innerHTML) && !/SORT/.test(sp.innerHTML));
  const info = kill(e, 0.5); assert.strictEqual(e.go('run.charge'), 0); assert.strictEqual(e.go('run.specials'), 1); assert.strictEqual(e.go('S.gold'), 10);
  assert.ok(!e.log.includes('ORIG-SPELL')); assert.ok(e.scr.children.every(c => c.disabled || c.className.includes('ans') === false));
  frames(e, 55); assert.strictEqual(e.go('run.en.hp'), 1, 'pas encore tue'); frames(e, 2); assert.strictEqual(e.go('run.en.hp'), 0); assert.ok(e.log.includes('kill:false'));
  assert.ok(!e.scr.children.some(c => /Suivant/.test(c.innerHTML)), 'pas de Suivant avant la fin'); frames(e, 44);
  assert.ok(e.scr.children.some(c => /Suivant/.test(c.innerHTML))); assert.strictEqual(e.go('S.gold'), 110); assert.ok(/bourse/.test(info.innerHTML));
});
test('vol par attaque : butin 1/5 potion, 3/5 cent pieces d\'or, 1/5 couteau de feu', () => {
  const run1 = (r, pre) => { const e = boot('rogue', pre); e.go('ask()'); kill(e, r); frames(e, 100); return e; };
  let e = run1(0.05); assert.strictEqual(e.go('run.hp'), 4); assert.strictEqual(e.go('run.potions'), 1); assert.strictEqual(e.go('S.gold'), 10);
  e = run1(0.19); assert.strictEqual(e.go('run.hp'), 4);
  for (const r of [0.2, 0.5, 0.79]) { e = run1(r); assert.strictEqual(e.go('S.gold'), 110, 'or pour ' + r); assert.strictEqual(e.go('run.hp'), 3); assert.ok(!e.go('S.owned').includes('kf')); }
  for (const r of [0.8, 0.95]) { e = run1(r); assert.ok(e.go('S.owned').includes('kf')); assert.strictEqual(e.go('S.gold'), 10); assert.ok(e.log.includes('ACT')); }
  e = run1(0.9, { owned: ['kf'] }); assert.strictEqual(e.go('S.gold'), 110, 'deja possede : 100 or a la place'); assert.strictEqual(e.go('S.owned.filter(x=>x===\'kf\').length'), 1);
  e = boot('rogue'); e.go('run.hp=4;ask()'); kill(e, 0.1); frames(e, 100); assert.strictEqual(e.go('run.hp'), 4); assert.strictEqual(e.go('run.potions'), 0, 'coeurs deja pleins : pas de soin');
});
test('vol par attaque : sur le boss, retire 5 PV (la moitie) sans le tuer ; le butin est aussi donne', () => {
  const e = boot('rogue'); e.go("run.boss=true;kind='dragon';ask()"); kill(e, 0.5); frames(e, 100);
  assert.strictEqual(e.go('run.bossHP'), 5); assert.strictEqual(e.go('run.bossHits'), 2); assert.ok(!e.log.includes('kill:true')); assert.strictEqual(e.go('S.gold'), 130);
  const f = boot('rogue'); f.go("run.boss=true;run.bossHP=5;kind='dragon';ask()"); kill(f, 0.5); frames(f, 100); assert.ok(f.log.includes('kill:true'));
});
test('vol par attaque : le heros approche, frappe 2 fois (un coup par dague), bondit, frappe des deux dagues, puis revient', () => {
  const e = boot('rogue'); e.go('ask()'); kill(e, 0.5); const seen = [];
  for (let i = 0; i < 100; i++) { e.go('inner.length=0;drawHero(cx,36,42,2,{pose:"ready",t:5})'); const r = e.go('inner[0]'); seen.push(r); e.go('scene()'); }
  const ys = seen.map(r => r[1]), xs = seen.map(r => r[0]);
  assert.ok(Math.min(...ys) < 42 - 25, 'saut'); assert.ok(Math.max(...xs) > 36 + 100, 'approche de l\'ennemi'); assert.strictEqual(xs[0], 36); assert.ok(xs[99] < 60, 'retour');
  const pose = (f) => seen[f][3]; assert.ok(pose(20) >= .3 && pose(20) < .55, 'coup 1 : couteau avant'); assert.ok(pose(34) < .3, 'coup 2 : autre couteau'); assert.ok(pose(60) >= .55 && pose(60) < .82, 'apres le saut : les deux');
});
test('couteau de feu : boutons seulement si possede, brigand et pas encore utilise ; la charge n\'est pas touchee', () => {
  let e = boot('rogue'); e.go('ask()'); assert.strictEqual(e.scr.querySelectorAll('.kfb').length, 0);
  e = boot('paladin', { owned: ['kf'] }); e.go('ask()'); assert.strictEqual(e.scr.querySelectorAll('.kfb').length, 0);
  e = boot('rogue', { owned: ['kf'], charge: 2 }); e.go('ask()'); const k = e.scr.querySelectorAll('.kfb'); assert.strictEqual(k.length, 2);
  assert.ok(/vol par attaque/.test(k[0].innerHTML) && /sort de feu/.test(k[1].innerHTML)); assert.strictEqual(e.scr.children.indexOf(k[0]), 1);
  k[1].fn(); assert.strictEqual(e.go('run.charge'), 2); assert.strictEqual(e.go('run.kfUsed'), true); assert.strictEqual(e.go('spEl'), 'fire'); assert.strictEqual(e.go('spT'), 70);
  assert.strictEqual(e.scr.querySelectorAll('.kfb').length, 0); assert.strictEqual(e.go('run.en.hp'), 0); assert.ok(e.scr.children.some(c => /Suivant/.test(c.innerHTML)));
  e.go('ask()'); assert.strictEqual(e.scr.querySelectorAll('.kfb').length, 0, 'une seule fois par quete');
  e = boot('rogue', { owned: ['kf'], charge: 1 }); e.go('ask()'); e.scr.querySelectorAll('.kfb')[0].fn(); assert.strictEqual(e.go('run.charge'), 1); assert.ok(e.go('run.kfUsed'));
});
test('couteau de feu : les boutons disparaissent des qu\'on repond ou qu\'on fuit ; sort normal des autres heros intact', () => {
  let e = boot('rogue', { owned: ['kf'] }); e.go('ask()'); e.go('answer()'); assert.strictEqual(e.scr.querySelectorAll('.kfb').length, 0);
  e = boot('rogue', { owned: ['kf'] }); e.go('ask()'); e.go('flee()'); assert.strictEqual(e.scr.querySelectorAll('.kfb').length, 0);
  e = boot('paladin'); e.go('ask()'); assert.ok(/SORT/.test(e.scr.children[1].innerHTML)); e.scr.children[1].fn(); assert.ok(e.log.includes('ORIG-SPELL'));
});
test('dague de feu : visible dans l\'Arsenal quand elle est possedee (une seule fois)', () => {
  let e = boot('rogue'); e.go('arsenal()'); assert.ok(!e.scr.querySelector('.kfbox'));
  e = boot('rogue', { owned: ['kf'] }); e.go('arsenal()'); e.go('arsenal()'); assert.strictEqual(e.scr.querySelectorAll('.kfbox').length, 1); assert.ok(/Dague de feu/.test(e.scr.querySelector('.kfbox').innerHTML)); assert.ok(/Menu principal/.test(e.scr.children[e.scr.children.length - 1].innerHTML));
  assert.ok(e.go('CAT.kf.t') === 'Dague de feu');
});
