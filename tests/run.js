/* Lanceur de tests minimal, sans dependance : npm test  (ou : node tests/run.js) */
'use strict';
const fs = require('fs');
const assert = require('assert');
const tests = [];
global.test = (name, fn) => tests.push([name, fn]);
global.assert = assert;
fs.readdirSync(__dirname).filter(f => /\.test\.js$/.test(f)).sort().forEach(f => require('./' + f));
let ok = 0, ko = 0;
for (const [name, fn] of tests) {
  try { fn(); ok++; console.log('  ✔ ' + name); }
  catch (e) { ko++; console.log('  ✘ ' + name + '\n      ' + String(e.message).split('\n')[0]); }
}
console.log('\n' + ok + ' reussis, ' + ko + ' echoue' + (ko > 1 ? 's' : ''));
process.exit(ko ? 1 : 0);
