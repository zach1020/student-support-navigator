import {nodes, scenarios} from './content.js';
export class Navigator {
 constructor(catalog = nodes) { this.catalog = catalog; this.home(); }
 home() { this.scenario = null; this.current = null; this.history = []; this.selected = null; }
 start(scenario = 'canvas') {
  if (!Object.hasOwn(scenarios, scenario)) return false;
  this.scenario = scenario; this.current = scenarios[scenario].start; this.history = []; this.selected = null; return true;
 }
 choose(index) {
  const choice = this.catalog[this.current]?.choices?.[index];
  if (!choice) return false;
  this.history.push({node:this.current, selected:index});
  this.current = this.catalog[choice.target] ? choice.target : 'fallback';
  this.selected = null;
  return true;
 }
 back() {
  const frame = this.history.pop();
  if (frame) { this.current = frame.node; this.selected = frame.selected; }
 }
 restart() { if (this.scenario) this.start(this.scenario); }
}
export function validate(catalog) {
 const errors = [], reached = new Set();
 function visit(id, path) {
  if (!catalog[id]) {errors.push(`Missing destination: ${id}`); return;}
  if (path.has(id)) {errors.push(`Cycle: ${id}`); return;}
  reached.add(id);
  const node = catalog[id];
  if (node.choices) {
   if (!node.choices.some(c => c.target === 'fallback')) errors.push(`Missing fallback: ${id}`);
   for (const c of node.choices) visit(c.target, new Set([...path,id]));
  } else if (!node.action || !node.refs?.length) errors.push(`Incomplete result: ${id}`);
 }
 for (const scenario of Object.values(scenarios)) visit(scenario.start,new Set());
 for (const id of Object.keys(catalog)) if (!reached.has(id)) errors.push(`Unreachable: ${id}`);
 return errors;
}
