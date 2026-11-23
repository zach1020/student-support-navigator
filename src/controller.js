import {nodes, resources, scenarios} from './content.js';
export class Navigator {
 constructor(catalog = nodes) { this.catalog = catalog; this.home(); }
 home() { this.scenario = null; this.current = null; this.history = []; this.selected = null; }
 start(scenario = 'canvas') {
  if (!Object.hasOwn(scenarios, scenario)) return false;
  this.scenario = scenario; this.current = scenarios[scenario].start; this.history = []; this.selected = null; return true;
 }
 choose(index) {
  if (!Number.isInteger(index) || index < 0) return false;
  const choice = this.catalog[this.current]?.choices?.[index];
  if (!choice) return false;
  this.history.push({node:this.current, selected:index});
  this.current = Object.hasOwn(this.catalog, choice.target) && this.catalog[choice.target] ? choice.target : 'fallback';
  this.selected = null;
  return true;
 }
 back() {
  const frame = this.history.pop();
  if (frame) { this.current = frame.node; this.selected = frame.selected; }
 }
 restart() { if (this.scenario) this.start(this.scenario); }
}
export function validate(catalog, resourceCatalog = resources) {
 const errors = [], reached = new Set();
 const nonempty = value => typeof value === 'string' && value.trim().length > 0;
 function visit(id, path, prefix, source = 'scenario root') {
  if (!Object.hasOwn(catalog, id) || !catalog[id]) {errors.push(`Missing destination: ${id} from ${source}`); return;}
  // SRS IDs reserve C, G and A for the three scenarios; fallback is shared.
  if (id !== 'fallback' && !id.startsWith(prefix) && !id.startsWith(`R-${prefix}`)) {
   errors.push(`Cross-scenario destination: ${source} -> ${id}`); return;
  }
  if (path.has(id)) {errors.push(`Cycle: ${id}`); return;}
  reached.add(id);
  const node = catalog[id];
  if (!nonempty(node.title)) errors.push(`Missing title: ${id}`);
  if (Object.hasOwn(node, 'choices')) {
   if (!Array.isArray(node.choices) || node.choices.length === 0) {errors.push(`Invalid choices: ${id}`); return;}
   if (node.choices.some(c => !c || !nonempty(c.label) || !nonempty(c.target))) {errors.push(`Invalid choice: ${id}`); return;}
   if (!node.choices.some(c => c.target === 'fallback' && c.label === 'My issue is not covered')) errors.push(`Missing fallback: ${id}`);
   for (const c of node.choices) visit(c.target, new Set([...path,id]), prefix, id);
  } else {
   if (!nonempty(node.action) || !Array.isArray(node.refs) || !node.refs.length) errors.push(`Incomplete result: ${id}`);
   for (const ref of Array.isArray(node.refs) ? node.refs : []) {
    const resource = Object.hasOwn(resourceCatalog, ref) && resourceCatalog[ref];
    if (!Array.isArray(resource) || !nonempty(resource[0])) {errors.push(`Missing resource: ${id} -> ${ref}`); continue;}
    try {
     const url = new URL(resource[1]);
     if (url.protocol !== 'https:' || !(url.hostname === 'txst.edu' || url.hostname.endsWith('.txst.edu')) || url.username || url.password) throw new Error('not an official URL');
    } catch {errors.push(`Invalid resource URL: ${id} -> ${ref}`);}
   }
  }
 }
 for (const scenario of Object.values(scenarios)) visit(scenario.start,new Set(),scenario.start[0]);
 for (const id of Object.keys(catalog)) if (!reached.has(id)) errors.push(`Unreachable: ${id}`);
 return errors;
}
