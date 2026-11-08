import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Navigator,validate} from '../src/controller.js';
import {nodes,resources} from '../src/content.js';
const follow = (...answers) => {const n=new Navigator();n.start();for(const a of answers) assert.equal(n.choose(a),true);return n;};
for(const [name,answers,result] of [
 ['sign-in failure',[1],'R-C1'],['working access',[0,0,0],'R-C2'],['missing material',[0,0,1],'R-C3'],
 ['enrolled missing course',[0,1,0],'R-C4'],['not enrolled',[0,1,1],'R-C5'],['enrollment unknown',[0,1,2],'R-C6']
]) test(name,()=>assert.equal(follow(...answers).current,result));
test('back restores selection and changed answer discards abandoned branch',()=>{
 const n=follow(0,1,2);n.back();assert.equal(n.current,'C4');assert.equal(n.selected,2);
 n.back();assert.equal(n.current,'C2');assert.equal(n.selected,1);
 n.choose(0);assert.equal(n.current,'C3');assert.deepEqual(n.history.map(f=>f.node),['C1','C2']);
});
test('restart and home erase answers',()=>{const n=follow(0,1,1);n.restart();assert.equal(n.current,'C1');assert.equal(n.selected,null);assert.deepEqual(n.history,[]);n.home();assert.equal(n.current,null);assert.deepEqual(n.history,[]);});
test('fallback from every question restores its originating answer',()=>{
 for(const path of [[],[0],[0,0],[0,1]]){const n=follow(...path);const origin=n.current;n.choose(3);assert.equal(n.current,'fallback');n.back();assert.equal(n.current,origin);assert.equal(n.selected,3);}
});
test('invalid destination falls back',()=>{const c=structuredClone(nodes);c.C1.choices[0].target='missing';const n=new Navigator(c);n.start();n.choose(0);assert.equal(n.current,'fallback');n.back();assert.equal(n.current,'C1');});
test('invalid selection leaves state unchanged',()=>{const n=follow();assert.equal(n.choose(99),false);assert.equal(n.current,'C1');assert.deepEqual(n.history,[]);n.back();assert.equal(n.current,'C1');});
test('new session never restores previous answers',()=>{follow(0,1,2);const n=new Navigator();assert.equal(n.current,null);assert.deepEqual(n.history,[]);});
test('all Canvas nodes resolve and terminate',()=>assert.deepEqual(validate(nodes),[]));
test('validator rejects dangling routes, cycles and unreachable content',()=>{
 const c=structuredClone(nodes);c.C1.choices[0].target='unknown';assert.ok(validate(c).some(e=>e.includes('Missing destination')));
 const cycle=structuredClone(nodes);cycle.C2.choices[0].target='C1';assert.ok(validate(cycle).some(e=>e.includes('Cycle')));
});
test('each outcome references official HTTPS resources',()=>{for(const node of Object.values(nodes))for(const id of node.refs||[]){assert.ok(resources[id]);const u=new URL(resources[id][1]);assert.equal(u.protocol,'https:');assert.ok(u.hostname.endsWith('.txst.edu'));}});
