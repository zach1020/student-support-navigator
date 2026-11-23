import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Navigator,validate} from '../src/controller.js';
import {nodes,resources} from '../src/content.js';

test('non-integer and inherited array choices cannot mutate a session', () => {
 const n = new Navigator(); n.start();
 for (const value of ['map', '0', '__proto__', -1, 0.5, NaN, null, undefined]) {
  const before = JSON.stringify(n);
  assert.equal(n.choose(value), false);
  assert.equal(JSON.stringify(n), before);
 }
});
for (const [name, mutate, diagnostic] of [
 ['cross-scenario route', c => c.C1.choices[0].target = 'A1', 'Cross-scenario destination'],
 ['missing resource', c => c['R-C1'].refs = ['RES-MISSING'], 'Missing resource'],
 ['unreachable result', c => c['R-C99'] = structuredClone(c['R-C1']), 'Unreachable'],
 ['missing fallback', c => c.C1.choices.pop(), 'Missing fallback'],
 ['empty action', c => c['R-C1'].action = ' ', 'Incomplete result'],
 ['empty title', c => c.C1.title = '', 'Missing title'],
 ['malformed choices', c => c.C1.choices = {}, 'Invalid choices'],
 ['null choice', c => c.C1.choices[0] = null, 'Invalid choice'],
 ['empty choices', c => c.C1.choices = [], 'Invalid choices'],
 ['inherited destination', c => c.C1.choices[0].target = 'toString', 'Missing destination']
]) test(`validator rejects ${name}`, () => {
 const catalog = structuredClone(nodes); mutate(catalog);
 assert.ok(validate(catalog).some(e => e.includes(diagnostic)));
});
for (const url of ['http://itac.txst.edu/', 'https://txst.edu.example.org/', 'not a URL', 'https://user:pass@itac.txst.edu/']) {
 test(`validator rejects unsafe resource URL ${url}`, () => {
  const refs = structuredClone(resources); refs['RES-01'][1] = url;
  assert.ok(validate(nodes, refs).some(e => e.includes('Invalid resource URL')));
 });
}
test('valid catalog including shared fallback passes', () => assert.deepEqual(validate(nodes), []));
test('inherited destination routes to fallback and remains reversible', () => {
 const c = structuredClone(nodes); c.C1.choices[0].target = 'toString';
 const n = new Navigator(c); n.start(); n.choose(0);
 assert.equal(n.current, 'fallback'); n.back();
 assert.equal(n.current, 'C1'); assert.equal(n.selected, 0);
});
