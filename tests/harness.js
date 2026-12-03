/* Environnement de test : charge les VRAIS fichiers du jeu dans un contexte Node (module vm),
   avec un faux navigateur minimal et un faux "noyau de jeu" (game.js est remplace par de simples doublures). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

function ctx2d() { return new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => undefined), set: (t, k, v) => { t[k] = v; return true; } }); }
function el() {
  const classes = new Set();
  return {
    style: { setProperty() {}, cssText: '' }, dataset: {}, children: [], listeners: {}, innerHTML: '', textContent: '',
    parentNode: null, firstElementChild: null, disabled: false,
    classList: { add(c) { classes.add(c); }, remove(c) { classes.delete(c); }, contains(c) { return classes.has(c); } },
    addEventListener(t, f, c) { (this.listeners[t] = this.listeners[t] || []).push({ f, c }); },
    appendChild(n) { this.children.push(n); return n; }, insertBefore(n) { this.children.push(n); return n; },
    insertAdjacentElement() {}, removeChild() {}, setAttribute() {},
    querySelector() { return null; }, querySelectorAll() { return []; }, getContext() { return ctx2d(); }
  };
}

/* Doublures du noyau de jeu (memes noms et memes signatures que game.js / music.js) */
const CORE = `
var S={music:true,hero:'paladin',owned:[],eq:{}},T=0,mode='quiz',kind='slime',run=null,calls=[];
var QUESTIONS=new Array(45).fill({});
function cycOrder(n,len){var o=[],i;for(i=0;i<len;i++)o.push(i%n);return o}
function next(){calls.push('next:reg='+run.reg)}
function end(){calls.push('end');scr.firstElementChild={innerHTML:'<h2>Victoire</h2>Score : '+run.ok+' bonnes réponses<br>Or'}}
function spawn(){run.en=run.fakeSpawn||{kind:'wolf',hp:3,max:3}}
function music(){calls.push('music')} function gallery(){calls.push('gallery')} function arsenal(){calls.push('arsenal')}
function drawHero(){calls.push('hero')} function webShape(){calls.push('web')}
function mkNode(){return{cut:false,connect(){},disconnect(){this.cut=true},gain:{value:1},buffer:{}}}
`;
const MUSIC_STUB = `
var TRK={victory:{},defeat:{},title:{},home:{},shop:{}};
let cur=null;
function stop(){calls.push('stop');cur=null}
function play(n){calls.push('play:'+n);cur=n}
let AC={createGain(){return mkNode()},createConvolver(){return mkNode()}},master=mkNode(),dry=mkNode(),rev=mkNode();
`;
const ITEMS_STUB = `
var WPN=[],ARM=[],SCP=[],TUN=[],TXH=null;
function ownd(){return false} function ACT(){} function save(){} function lastOwned(){return ''}
function redeemCode(){} function abandonRun(){} function hud(){}
function ask(){}
function mkc(w,h){return{width:w,height:h}} function pixText(t,px){return{width:t.length*px/2,height:px+8,text:t}}
`;

function createEnv(opts) {
  opts = opts || {};
  const timers = [], winL = {}, texts = [];
  const ctx = { console, Math, Date, JSON, Object, Array, String, Number, RegExp, Error, Set, Map, Proxy, parseInt, parseFloat, isNaN, Float32Array, Uint32Array };
  ctx.window = ctx; ctx.self = ctx; ctx.APP_VERSION = 'test';
  ctx.setTimeout = (f, ms) => { timers.push({ f, ms: ms || 0 }); return timers.length; };
  ctx.clearTimeout = () => {}; ctx.setInterval = () => 1; ctx.clearInterval = () => {};
  ctx.addEventListener = (t, f) => { (winL[t] = winL[t] || []).push(f); };
  ctx.requestAnimationFrame = () => 0;
  ctx.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  ctx.__mo = [];
  ctx.MutationObserver = class { constructor(cb) { this.cb = cb; ctx.__mo.push(this); } observe() {} disconnect() {} };
  const scr = el();
  ctx.scr = scr; ctx.cv = el();
  ctx.cx = ctx2d(); ctx.cx.fillText = function (t) { texts.push(t); }; ctx.cx.font = '';
  ctx.c2 = ctx2d();
  ctx.document = { head: el(), body: el(), documentElement: el(), createElement: () => el(), getElementById: () => null, querySelector: () => null };
  vm.createContext(ctx);
  const env = {
    ctx, scr, texts, timers,
    run(code, name) { return vm.runInContext(code, ctx, { filename: name || 'inline' }); },
    load(f) { return env.run(read(f), f); },
    fire(t) { (winL[t] || []).forEach(f => f({})); },
    flush() { let n = 0; while (timers.length && n++ < 200) timers.shift().f(); },
    calls() { return Array.from(env.run('calls')); },
    click(target) { (scr.listeners.click || []).forEach(l => l.f({ target })); }
  };
  env.run(CORE, 'core');
  if (opts.music !== false) env.run(MUSIC_STUB, 'music_stub');
  if (opts.items) env.run(ITEMS_STUB, 'items_stub');
  return env;
}
module.exports = { createEnv, read, ROOT, ctx2d };
